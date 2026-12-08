// Meta-tool logic for the consolidated MCP surface: search, the execute-* tools and the
// multi-execute-* tools over a catalog of API operations. Pure functions only; the
// runtime supplies the catalog and the function that performs a call.
// Keep in sync with catalog.ts and with api-remote-mcp's PHP implementation.
// Both servers honour `hidden`: search skips the entry, the execute tools still run
// it. They also honour `internal` (always hidden too): the execute tools refuse the entry,
// naming its `replacedBy`, while the tool that replaced it still calls it. Each server has its own
// lists (generators.mcp.hiddenFile and generators.remote-mcp.hiddenFile).

export const DEFAULT_SEARCH_LIMIT = 5;
export const MAX_SEARCH_LIMIT = 20;
export const MAX_STEPS = 20;

const STEP_REF = /^\$steps\.(\d+)((?:\.[^.]+)*)$/;

/** Bad input from the model: reported as an isError result, never a protocol error. */
export class ToolInputError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ToolInputError';
    }
}

const meta = (name, title, description, inputSchema, readOnly, destructive) => ({
    name,
    title,
    description,
    inputSchema,
    annotations: { title, readOnlyHint: readOnly, destructiveHint: destructive },
});

/** Risk tiers, least to most risky. A tool runs operations at or below its own tier. */
export const TIERS = ['read', 'write', 'destructive'];

const exceeds = (tier, ceiling) => TIERS.indexOf(tier) > TIERS.indexOf(ceiling);

/** An operation's tier from its hints: read-only first, then write only when destructiveHint is explicitly false (the MCP default is destructive), else destructive. */
export function operationTier(op) {
    if (op.annotations?.readOnlyHint === true) return 'read';
    return op.annotations?.destructiveHint === false ? 'write' : 'destructive';
}

const EXECUTE_SCHEMA = {
    type: 'object',
    properties: {
        operation: { type: 'string', description: 'Operation name returned by search.' },
        params: { type: 'object', description: 'Parameters matching the operation inputSchema.' },
    },
    required: ['operation'],
};

const STEPS_SCHEMA = {
    type: 'object',
    properties: {
        steps: {
            type: 'array',
            minItems: 1,
            maxItems: MAX_STEPS,
            items: {
                type: 'object',
                properties: {
                    operation: { type: 'string', description: 'Operation name returned by search.' },
                    params: { type: 'object', description: 'Parameters; may contain "$steps.<i>.<path>" references.' },
                },
                required: ['operation'],
            },
        },
    },
    required: ['steps'],
};

const PARAMS_TEXT = "params is a flat object holding the operation's path, query and body parameters as described by its inputSchema.";
const STEPS_TEXT = 'Runs up to 20 operations in order, stopping at the first failure. A params value that is exactly "$steps.<i>.<path>" is replaced by that value from the result of earlier step <i> (dot-separated keys; numbers index arrays), e.g. "$steps.0.0.id".';

export const META_TOOLS = [
    meta('search', 'Search API operations',
        "Find API operations by keyword. Returns the best matches, each with its operation name, hints, inputSchema and tool: the execute tool that runs it (execute-read, execute-write or execute-destructive). Pass a result's operation and params matching its inputSchema to that tool, or chain several with the matching multi-execute-read, multi-execute-write or multi-execute-destructive.",
        {
            type: 'object',
            properties: {
                query: { type: 'string', description: 'Keywords, e.g. "list vps" or "dns records".' },
                limit: { type: 'integer', minimum: 1, maximum: MAX_SEARCH_LIMIT, default: DEFAULT_SEARCH_LIMIT, description: 'Maximum number of results.' },
            },
            required: ['query'],
        },
        true, false),
    meta('execute-read', 'Run a read-only API operation',
        `Run one read-only API operation found with search: one whose tool is execute-read. ${PARAMS_TEXT} Operations that change anything are refused; run them with the tool search names.`,
        EXECUTE_SCHEMA, true, false),
    meta('execute-write', 'Run an API operation that changes something',
        `Run one API operation found with search whose tool is execute-read or execute-write: reads and changes that are not destructive. ${PARAMS_TEXT} Destructive operations are refused; run them with execute-destructive.`,
        EXECUTE_SCHEMA, false, false),
    meta('execute-destructive', 'Run a destructive API operation',
        `Run one API operation found with search, including those whose tool is execute-destructive (deletes, stops, overwrites). ${PARAMS_TEXT} Prefer execute-read or execute-write when search names one of them.`,
        EXECUTE_SCHEMA, false, true),
    meta('multi-execute-read', 'Run read-only API operations in sequence',
        `Run a batch of read-only API operations: every step's tool in search is execute-read. ${STEPS_TEXT} A batch with any other operation is refused before any step runs.`,
        STEPS_SCHEMA, true, false),
    meta('multi-execute-write', 'Run API operations that change something in sequence',
        `Run a batch of API operations whose tool in search is execute-read or execute-write: reads and changes that are not destructive. ${STEPS_TEXT} A batch with a destructive operation is refused before any step runs; run it with multi-execute-destructive.`,
        STEPS_SCHEMA, false, false),
    meta('multi-execute-destructive', 'Run destructive API operations in sequence',
        `Run a batch of any API operations, including those whose tool in search is execute-destructive. ${STEPS_TEXT} Prefer multi-execute-read or multi-execute-write when no step is destructive.`,
        STEPS_SCHEMA, false, true),
];

const byteOrder = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function toSummary(op) {
    return {
        operation: op.name,
        title: op.title ?? op.name,
        description: op.description ?? '',
        group: op.group ?? null,
        readOnly: op.annotations?.readOnlyHint === true,
        destructive: op.annotations?.destructiveHint === true,
        tool: `execute-${operationTier(op)}`,
        inputSchema: op.inputSchema,
    };
}

export function searchOperations(operations, query, limit = DEFAULT_SEARCH_LIMIT) {
    if (typeof query !== 'string') throw new ToolInputError('query must be a string');
    const tokens = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    if (tokens.length === 0) throw new ToolInputError('query must contain at least one letter or digit');
    if (!Number.isInteger(limit) || limit < 1 || limit > MAX_SEARCH_LIMIT) {
        throw new ToolInputError(`limit must be an integer from 1 to ${MAX_SEARCH_LIMIT}`);
    }

    // Hidden operations stay executable (findOperation does not look at the flag) but are
    // never offered, so the model is steered to their replacement.
    return operations
        .filter(op => !op.hidden)
        .map(op => {
            const name = op.name.toLowerCase();
            const group = (op.group ?? '').toLowerCase();
            const title = (op.title ?? '').toLowerCase();
            const description = (op.description ?? '').toLowerCase();
            let score = 0;
            for (const t of tokens) {
                if (name.includes(t)) score += 3;
                if (group.includes(t)) score += 2;
                if (title.includes(t)) score += 2;
                if (description.includes(t)) score += 1;
            }
            return { op, score };
        })
        .filter(s => s.score > 0)
        .sort((a, b) => b.score - a.score || byteOrder(a.op.name, b.op.name))
        .slice(0, limit)
        .map(s => toSummary(s.op));
}

export function renderSearch(query, results) {
    return results.length > 0
        ? JSON.stringify(results)
        : `No operations matched "${query}". Try broader or different terms.`;
}

/**
 * Look an operation up for a tool of tier `ceiling`: unknown and internal operations, and
 * operations above the tool's tier, are refused before params are checked.
 */
export function findOperation(operations, name, params, ceiling = 'destructive') {
    if (typeof name !== 'string' || !operations.has(name)) {
        throw new ToolInputError(`Unknown operation "${name}". Use search to find operations.`);
    }
    const replaced = operations.get(name);
    if (replaced.internal === true) {
        throw new ToolInputError(replaced.replacedBy
            ? `Operation ${name} was replaced by ${replaced.replacedBy} and can no longer be run directly. Use ${replaced.replacedBy} instead.`
            : `Operation ${name} can no longer be run directly. Use search to find its replacement.`);
    }
    const tier = operationTier(replaced);
    if (exceeds(tier, ceiling)) {
        throw new ToolInputError(`Operation ${name} is ${tier}; run it with execute-${tier}.`);
    }
    if (params === null || typeof params !== 'object' || Array.isArray(params)) {
        throw new ToolInputError('params must be an object');
    }
    const op = operations.get(name);
    const missing = (op.inputSchema?.required ?? []).filter(k => params[k] === undefined || params[k] === null);
    if (missing.length > 0) {
        throw new ToolInputError(`Missing required parameter(s) for ${name}: ${missing.join(', ')}`);
    }
    return op;
}

/**
 * Refuse a whole batch before any step runs when a step's operation is above the calling
 * tool's tier: returns the refused batch result, or undefined to run it. Only known, runnable
 * operations are checked: unknown and internal ones, malformed steps and a malformed steps
 * list keep their errors from runSteps.
 */
export function checkSteps(operations, steps, ceiling) {
    if (!Array.isArray(steps) || steps.length === 0 || steps.length > MAX_STEPS) return undefined;
    for (const [i, step] of steps.entries()) {
        const op = typeof step?.operation === 'string' ? operations.get(step.operation) : undefined;
        if (!op || op.internal === true) continue;
        const tier = operationTier(op);
        if (exceeds(tier, ceiling)) {
            return { results: [], error: { step: i, message: `step ${i}: operation ${op.name} is ${tier}; run this batch with multi-execute-${tier}.` } };
        }
    }
    return undefined;
}

export function resolveRefs(value, results, stepIndex) {
    if (typeof value === 'string') {
        const m = STEP_REF.exec(value);
        if (!m) return value;
        const i = Number(m[1]);
        if (i >= stepIndex) {
            throw new ToolInputError(`${value}: references must point to an earlier step`);
        }
        let current = results[i];
        for (const segment of m[2].split('.').slice(1)) {
            if (current === null || typeof current !== 'object' || !Object.hasOwn(current, segment)) {
                throw new ToolInputError(`${value}: path not found in the result of step ${i}`);
            }
            current = current[segment];
        }
        return current;
    }
    if (Array.isArray(value)) return value.map(v => resolveRefs(v, results, stepIndex));
    if (value !== null && typeof value === 'object') {
        return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveRefs(v, results, stepIndex)]));
    }
    return value;
}

export async function runSteps(steps, runOne, formatError) {
    if (!Array.isArray(steps) || steps.length === 0 || steps.length > MAX_STEPS) {
        throw new ToolInputError(`steps must be an array of 1 to ${MAX_STEPS} items`);
    }
    const raw = [];
    const results = [];
    for (const [i, step] of steps.entries()) {
        try {
            if (step === null || typeof step !== 'object' || typeof step.operation !== 'string') {
                throw new ToolInputError(`step ${i}: operation must be a string`);
            }
            const params = resolveRefs(step.params ?? {}, raw, i);
            const result = await runOne(step.operation, params);
            raw.push(result);
            results.push({ step: i, operation: step.operation, result });
        } catch (error) {
            return { results, error: { step: i, message: formatError(error) } };
        }
    }
    return { results };
}
