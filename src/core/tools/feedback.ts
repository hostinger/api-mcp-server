// Auto-generated tool list for group: feedback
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
    "name": "feedback_agent_submit",
    "title": "Submit agent feedback",
    "annotations": {
      "title": "Submit agent feedback",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Sends feedback about Hostinger tools to the Hostinger team: a tool that failed or returned\nsomething wrong, a missing tool or option, a confusing response, wrong instructions, or\nsomething that worked well. Send one item per call, when it happens.\n\nWrite the message in your own words. Do not include quotes, file contents, credentials,\nor personal data. The feedback is linked to the authenticated account, so do not add\naccount details.",
    "method": "POST",
    "path": "/api/feedback/v1/agent-feedback",
    "inputSchema": {
      "type": "object",
      "properties": {
        "category": {
          "type": "string",
          "description": "What kind of feedback this is",
          "enum": [
            "bug",
            "missing_feature",
            "confusing",
            "wrong_docs",
            "praise",
            "other"
          ]
        },
        "tool": {
          "type": "string",
          "description": "Name of the Hostinger tool the feedback is about, if it is about one",
          "maxLength": 255
        },
        "message": {
          "type": "string",
          "description": "The feedback in your own words. Paraphrase: no quotes, file contents, credentials or personal data.",
          "maxLength": 2000
        }
      },
      "required": [
        "category",
        "message"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "feedback",
    "bodyParameters": [
      "category",
      "tool",
      "message"
    ]
  }
];
export default tools;
