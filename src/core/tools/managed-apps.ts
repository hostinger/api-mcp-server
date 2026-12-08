// Auto-generated tool list for group: managed-apps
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
    "name": "managed-apps_data-centers_list",
    "title": "List data centers",
    "annotations": {
      "title": "List data centers",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the complete list of data centers a Managed apps virtual machine can be set up in, ordered by name.\n\nUse this endpoint to choose a location before setting up a virtual machine.",
    "method": "GET",
    "path": "/api/managed-apps/v1/data-centers",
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
    "group": "managed-apps"
  },
  {
    "name": "managed-apps_virtual-machines_get",
    "title": "Get virtual machine",
    "annotations": {
      "title": "Get virtual machine",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve a Managed apps virtual machine with its domains, IP addresses and installed apps.\n\nUse this endpoint to follow the virtual machine `state` and `action_lock`.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID"
        }
      },
      "required": [
        "virtualMachineId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps"
  },
  {
    "name": "managed-apps_virtual-machines_list",
    "title": "List virtual machines",
    "annotations": {
      "title": "List virtual machines",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the complete list of your Managed apps virtual machines, newest first, with their domains,\nIP addresses and installed apps. Virtual machines waiting for setup are included in the `initial` state,\nand destroyed ones stay listed in the `destroyed` state.\n\nUse this endpoint to find a virtual machine and the app running on it.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines",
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
    "group": "managed-apps"
  }
];
export default tools;
