// Auto-generated tool list for group: ai-router
import type { Tool } from "@modelcontextprotocol/sdk/types.js";

export interface OpenApiTool extends Tool {
  method: string;
  path: string;
  security: unknown[];
  custom?: boolean;
  hidden?: boolean;
  internal?: boolean;
  replacedBy?: string;
  replacesHidden?: boolean;
  group?: string;
  everyServer?: boolean;
  topic?: string;
  handlerMethod?: string;
  templateFile?: string;
  templateFileTS?: string;
  bodyParameters?: string[];
}

const tools: OpenApiTool[] = [
  {
    "name": "changelog_list-entries",
    "title": "List changelog and roadmap entries (what's new, what's coming)",
    "annotations": {
      "title": "List changelog and roadmap entries (what's new, what's coming)",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "topic": "common",
    "description": "What's new and what's coming at Hostinger: list entries of the public Hostinger changelog (release notes, product updates, recent changes, new features and improvements) and of the public roadmap (upcoming features not released yet). Released entries come newest first; upcoming items come soonest expected release first. Reads released changelog entries by default; pick upcoming for the roadmap or all for both. Filter by product or date. Each entry has its title, summary, product, URL, status (released or upcoming), and plan when the entry states one; released entries have their date, upcoming items their expected release date when set. Needs no API token.",
    "method": "",
    "path": "",
    "inputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string",
          "description": "Which entries to list: released (default) reads the changelog, for what's new; upcoming reads the roadmap's unreleased items, for what's coming; all reads both.",
          "enum": [
            "released",
            "upcoming",
            "all"
          ],
          "default": "released"
        },
        "product": {
          "type": "string",
          "description": "Only entries for this product, matched case-insensitively. Products include AI Builder, Web Hosting, VPS, Domains, Hostinger Mail, Reach, Ecommerce, WordPress, Hostinger Agent, AI Automation Apps, Web Pro, Billing, Growth and Payments."
        },
        "since": {
          "type": "string",
          "format": "date",
          "description": "Only released entries dated on or after this date, as YYYY-MM-DD. Upcoming items are not filtered by date."
        },
        "limit": {
          "type": "integer",
          "description": "Most entries to return",
          "minimum": 1,
          "maximum": 100,
          "default": 20
        }
      },
      "required": []
    },
    "security": [],
    "custom": true,
    "templateFile": "list-changelog-entries.template.js",
    "templateFileTS": "list-changelog-entries.template.ts",
    "handlerMethod": "handleChangelogListEntries",
    "everyServer": true
  },
  {
    "name": "ai-router_budget_get",
    "title": "Get AI Router account budget",
    "annotations": {
      "title": "Get AI Router account budget",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the account-wide daily and monthly spend caps in credits (1 credit = $0.01). They apply to all\nAPI keys together, on top of each key's own caps.\n\nReturns 404 until the account has created its first API key.\n\nUse this endpoint to check how much the account can spend through the AI Router.",
    "method": "GET",
    "path": "/api/ai-router/v1/budget",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router"
  },
  {
    "name": "ai-router_budget_set",
    "title": "Set AI Router account budget",
    "annotations": {
      "title": "Set AI Router account budget",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Set the account-wide daily and monthly spend caps in credits (1 credit = $0.01). They apply to all API\nkeys together, on top of each key's own caps.\n\nSend both fields every time: this replaces both caps. Send `0` or `null` to make a cap unlimited.\nThe daily cap must not exceed the monthly cap.\n\nReturns 404 until the account has created its first API key.\n\nUse this endpoint to cap what the whole account can spend through the AI Router.",
    "method": "PUT",
    "path": "/api/ai-router/v1/budget",
    "inputSchema": {
      "type": "object",
      "properties": {
        "budget_daily": {
          "type": "number",
          "description": "Account-wide daily spend cap in credits (1 credit = $0.01), at most 10 decimal places. `0` or `null` means unlimited, otherwise at least 1"
        },
        "budget_monthly": {
          "type": "number",
          "description": "Account-wide monthly spend cap in credits (1 credit = $0.01), at most 10 decimal places. `0` or `null` means unlimited, otherwise at least 1. Must not be below `budget_daily`"
        }
      },
      "required": [
        "budget_daily",
        "budget_monthly"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router",
    "bodyParameters": [
      "budget_daily",
      "budget_monthly"
    ]
  },
  {
    "name": "ai-router_api-keys_delete",
    "title": "Delete AI Router API key",
    "annotations": {
      "title": "Delete AI Router API key",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a specified AI Router API key.\n\nThe key stops working immediately: every request made with it is rejected from then on. This cannot\nbe undone, and a deleted key cannot be restored. Create a new key if you need access again.\n\nUse this endpoint to revoke a key that is no longer needed or may have leaked.",
    "method": "DELETE",
    "path": "/api/ai-router/v1/keys/{keyId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "keyId": {
          "type": "integer",
          "description": "AI Router API key ID"
        }
      },
      "required": [
        "keyId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router"
  },
  {
    "name": "ai-router_api-keys_set-limits",
    "title": "Set AI Router API key limits",
    "annotations": {
      "title": "Set AI Router API key limits",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Set the limits of a specified AI Router API key: its daily and monthly spend caps in credits\n(1 credit = $0.01), blocked models, expiry date, whether it is the default key and whether unsupported\nrequest parameters are stripped.\n\nOnly the fields you send are changed. Send `null` to clear a cap, the blocked models or the expiry.\nA key's name cannot be changed.\n\nUse this endpoint to cap spending or restrict models on an existing key.",
    "method": "PATCH",
    "path": "/api/ai-router/v1/keys/{keyId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "keyId": {
          "type": "integer",
          "description": "AI Router API key ID"
        },
        "budget_daily": {
          "type": "number",
          "description": "Daily spend cap in credits (1 credit = $0.01), at most 10 decimal places. `0` or `null` means unlimited, otherwise at least 1"
        },
        "budget_monthly": {
          "type": "number",
          "description": "Monthly spend cap in credits (1 credit = $0.01), at most 10 decimal places. `0` or `null` means unlimited, otherwise at least 1. Must not be below `budget_daily`"
        },
        "blocked_models": {
          "type": "array",
          "description": "Model codes this key cannot call, from the AI Router model catalog. Replaces the current list; `null` clears it",
          "maxItems": 256,
          "items": {
            "type": "string",
            "description": "blocked_models parameter"
          }
        },
        "expires_at": {
          "type": "string",
          "description": "When the key stops working, in the future and no later than 2038-01-19T03:14:07Z. `null` means it never expires",
          "format": "date-time"
        },
        "is_default": {
          "type": "boolean",
          "description": "`true` makes this the account's default key and unsets the previous one; `false` on the current default key leaves the account without one"
        },
        "is_strict_parameter_mode": {
          "type": "boolean",
          "description": "Strip request parameters the model does not support before it is called"
        }
      },
      "required": [
        "keyId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router",
    "bodyParameters": [
      "budget_daily",
      "budget_monthly",
      "blocked_models",
      "expires_at",
      "is_default",
      "is_strict_parameter_mode"
    ]
  },
  {
    "name": "ai-router_api-keys_list",
    "title": "Get AI Router API keys",
    "annotations": {
      "title": "Get AI Router API keys",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve all AI Router API keys of your account, newest first, with their spend caps, blocked models\nand expiry. Plaintext keys are never included; each key shows a masked version for display.\n\nUse this endpoint to review the keys that can call the AI Router and the limits set on each.",
    "method": "GET",
    "path": "/api/ai-router/v1/keys",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router"
  },
  {
    "name": "ai-router_api-keys_create",
    "title": "Create AI Router API key",
    "annotations": {
      "title": "Create AI Router API key",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a new AI Router API key, optionally with daily and monthly spend caps in credits\n(1 credit = $0.01), blocked models and an expiry date.\n\nThe response contains the plaintext key in `api_key`. Store it securely: pass it as a Bearer token in\nthe `Authorization` header of your AI Router requests. The first key of an account becomes its\ndefault key. An account can have up to 256 keys.\n\nUse this endpoint to give an application or teammate its own key to the AI Router.",
    "method": "POST",
    "path": "/api/ai-router/v1/keys",
    "inputSchema": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string",
          "description": "API key name",
          "maxLength": 255
        },
        "budget_daily": {
          "type": "number",
          "description": "Daily spend cap in credits (1 credit = $0.01), at most 10 decimal places. `0` or `null` means unlimited, otherwise at least 1"
        },
        "budget_monthly": {
          "type": "number",
          "description": "Monthly spend cap in credits (1 credit = $0.01), at most 10 decimal places. `0` or `null` means unlimited, otherwise at least 1"
        },
        "blocked_models": {
          "type": "array",
          "description": "Model codes this key cannot call, from the AI Router model catalog",
          "maxItems": 256,
          "items": {
            "type": "string",
            "description": "blocked_models parameter"
          }
        },
        "expires_at": {
          "type": "string",
          "description": "When the key stops working, in the future and no later than 2038-01-19T03:14:07Z. `null` means it never expires",
          "format": "date-time"
        },
        "is_strict_parameter_mode": {
          "type": "boolean",
          "description": "Strip request parameters the model does not support before it is called"
        }
      },
      "required": [
        "name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router",
    "bodyParameters": [
      "name",
      "budget_daily",
      "budget_monthly",
      "blocked_models",
      "expires_at",
      "is_strict_parameter_mode"
    ]
  },
  {
    "name": "ai-router_api-keys_reveal",
    "title": "Reveal AI Router API key",
    "annotations": {
      "title": "Reveal AI Router API key",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the plaintext value of a specified AI Router API key in `api_key`.\n\nReturns 404 when the key does not exist or its plaintext value is not stored. A key without a stored\nplaintext value has `masked_api_key` set to `null` in the key list; rotate it to get a new plaintext value.\n\nUse this endpoint to copy an existing key into another application or integration.",
    "method": "GET",
    "path": "/api/ai-router/v1/keys/{keyId}/reveal",
    "inputSchema": {
      "type": "object",
      "properties": {
        "keyId": {
          "type": "integer",
          "description": "AI Router API key ID"
        }
      },
      "required": [
        "keyId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router"
  },
  {
    "name": "ai-router_api-keys_rotate",
    "title": "Rotate AI Router API key",
    "annotations": {
      "title": "Rotate AI Router API key",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Generate a new plaintext value for a specified AI Router API key, keeping its name, limits and ID.\n\nThe current key stops working immediately: every request made with it is rejected from then on. This\ncannot be undone, and the old key cannot be restored. The response contains the new plaintext key in\n`api_key`; update every application that used the old key.\n\nUse this endpoint to replace a key that may have leaked.",
    "method": "POST",
    "path": "/api/ai-router/v1/keys/{keyId}/rotate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "keyId": {
          "type": "integer",
          "description": "AI Router API key ID"
        }
      },
      "required": [
        "keyId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router"
  },
  {
    "name": "ai-router_models_list",
    "title": "Get AI Router models",
    "annotations": {
      "title": "Get AI Router models",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the models available through the AI Router, with their context size, token limits, supported\nendpoints and parameters, and per-token prices in credits (1 credit = $0.01).\n\nUse this endpoint to pick a model code to call, or to list in an API key's `blocked_models`.",
    "method": "GET",
    "path": "/api/ai-router/v1/models",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router"
  },
  {
    "name": "ai-router_usage_api-key",
    "title": "Get AI Router API key usage",
    "annotations": {
      "title": "Get AI Router API key usage",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve AI Router usage of a specified API key over a trailing period: requests, errors, token counts,\naverage latency and credits charged (1 credit = $0.01). The response holds totals for the period and\nhourly or daily buckets, each broken down per model.\n\nUse this endpoint to see what a single application or teammate spends through its key.",
    "method": "GET",
    "path": "/api/ai-router/v1/usage/keys/{keyId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "keyId": {
          "type": "integer",
          "description": "AI Router API key ID"
        },
        "period": {
          "type": "string",
          "description": "Trailing time range ending now: `1h` or `24h` (hourly buckets), `7d` or `30d` (daily buckets)",
          "enum": [
            "1h",
            "24h",
            "7d",
            "30d"
          ]
        }
      },
      "required": [
        "keyId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router"
  },
  {
    "name": "ai-router_usage_get",
    "title": "Get AI Router account usage",
    "annotations": {
      "title": "Get AI Router account usage",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve AI Router usage of your whole account over a trailing period: requests, errors, token counts,\naverage latency and credits charged (1 credit = $0.01). The response holds totals for the period and\nhourly or daily buckets, each broken down per model.\n\nUse this endpoint to track spending and traffic across all of your API keys.",
    "method": "GET",
    "path": "/api/ai-router/v1/usage",
    "inputSchema": {
      "type": "object",
      "properties": {
        "period": {
          "type": "string",
          "description": "Trailing time range ending now: `1h` or `24h` (hourly buckets), `7d` or `30d` (daily buckets)",
          "enum": [
            "1h",
            "24h",
            "7d",
            "30d"
          ]
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ai-router"
  }
];
export default tools;
