// Auto-generated tool list for group: horizons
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
    "name": "horizons_websites_clone",
    "title": "Clone website",
    "annotations": {
      "title": "Clone website",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Clone a Hostinger AI Builder website into a new website.\\n\nUse this tool when the user wants a copy of an existing website, for example to try out\nchanges without touching the original.\\n\nThis tool returns the ID and URL of the newly created copy.\nThe original website is left untouched.\\n\nTo edit the copy, use the `Edit website` tool with the returned website ID, or the user can\nopen the provided website URL in Hostinger AI Builder interface.",
    "method": "POST",
    "path": "/api/horizons/v1/websites/{websiteId}/clone",
    "inputSchema": {
      "type": "object",
      "properties": {
        "websiteId": {
          "type": "string",
          "description": "The website ID"
        }
      },
      "required": [
        "websiteId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "horizons"
  },
  {
    "name": "horizons_websites_list",
    "title": "Get website list",
    "annotations": {
      "title": "Get website list",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List the Hostinger AI Builder websites the user owns.\\n\nUse this tool when the user asks which websites they have, or when you need a website ID\nbefore editing, publishing or cloning a website.\\n\nEach website is returned with its ID, status, domain and the URL to open it\nin Hostinger AI Builder interface.\\n\nThe complete list of websites is returned in a single response - it is not paginated.",
    "method": "GET",
    "path": "/api/horizons/v1/websites",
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
    "group": "horizons"
  },
  {
    "name": "horizons_websites_create",
    "title": "Create website",
    "annotations": {
      "title": "Create website",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create new Hostinger AI Builder website from the given message.\\n\nUse this tool when user asks you to create a website, landing page, blog\nor any other type of application.\\n\nThis tool initiates the website creation process and returns a website URL, ID and build `task`.\nThe generation happens asynchronously. To learn whether it succeeded, poll the\n`Get website build task` tool with `task.id`; `is_generating` turning false on `Get website`\nhappens whether the build completed or failed.\\n\nAfter invoking this tool, your chat reply must be EXACTLY 1 sentence summarizing\nthat Hostinger AI Builder is now creating their website and it will be ready in a few minutes\nand you should provide the website URL to the user immediately\nDo not write code.\\n\\nTo edit afterwards, use the `Edit website` tool with the returned\nwebsite ID, or the user can go to Hostinger AI Builder interface in the provided website URL.\nIf the tool call fails with an error, you should provide a clear explanation of the error\nand do not generate code yourself in the chat.\n\\n\nTECHNOLOGY STACK CONSTRAINTS (STRICTLY ENFORCED):\\n\nThe environment is limited to the following technologies.\nYou MUST NOT use, suggest, or implement any technology outside this list:\\n\n\\n\n- Language: JavaScript ONLY.\n- Languages like TypeScript, Rust, Python, Java, PHP, etc., are STRICTLY PROHIBITED.\\n\n- Framework: React.\\n\n- Navigation: React Router.\\n\n- Styling: TailwindCSS.\\n\n- Components: shadcn/ui (built with @radix-ui primitives).\\n\n- Icons: Lucide React.\\n\n- Animations: Framer Motion.\\n\n\\n\nBACKEND & DATA STORAGE:\\n\n- Hostinger AI Builder integrated backend is the EXCLUSIVE solution for persistent data storage,\nauthentication, and database needs.\\n\n- Local databases (SQLite, MySQL, etc.) are STRICTLY PROHIBITED.\\n\n- Third-party services (Firebase, AWS Amplify) are allowed ONLY if explicitly requested by the user.\\n\n\\n\nMAPS:\\n\n- OpenStreetMap is the default provider.\\n\n- Alternative providers (Google Maps, Mapbox) are allowed ONLY if explicitly requested by the user.\\n",
    "method": "POST",
    "path": "/api/horizons/v1/websites",
    "inputSchema": {
      "type": "object",
      "properties": {
        "message": {
          "type": "array",
          "description": "message parameter",
          "items": {
            "type": "object",
            "description": "message parameter",
            "properties": {
              "type": {
                "type": "string",
                "description": "type parameter",
                "enum": [
                  "text"
                ]
              },
              "text": {
                "type": "string",
                "description": "Detailed project specification.\nInclude purpose, key features, user flows, data models, and design preferences.\nThe specification should be detailed and comprehensive, covering all aspects of the project.",
                "maxLength": 20000
              }
            },
            "required": [
              "type",
              "text"
            ]
          }
        }
      },
      "required": [
        "message"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "horizons",
    "bodyParameters": [
      "message"
    ]
  },
  {
    "name": "horizons_websites_edit",
    "title": "Edit website",
    "annotations": {
      "title": "Edit website",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Edit an existing Hostinger AI Builder website with a follow-up message.\\n\nUse this tool when the user wants to change, extend or fix a website that already exists.\\n\nThis tool queues the requested changes and returns the website URL, ID and build `task`.\nThe changes are applied asynchronously. To learn whether they were applied, poll the\n`Get website build task` tool with `task.id`; `is_generating` turning false on `Get website`\nhappens whether the build completed or failed.\\n\nAfter invoking this tool, your chat reply must be EXACTLY 1 sentence summarizing\nthat Hostinger AI Builder is now applying the requested changes and they will be ready\nin a few minutes, and you should provide the website URL to the user immediately.\nDo not write code.\\n\nIf the tool call fails with an error, you should provide a clear explanation of the error\nand do not generate code yourself in the chat.",
    "method": "POST",
    "path": "/api/horizons/v1/websites/{websiteId}/messages",
    "inputSchema": {
      "type": "object",
      "properties": {
        "websiteId": {
          "type": "string",
          "description": "The website ID"
        },
        "message": {
          "type": "array",
          "description": "message parameter",
          "items": {
            "type": "object",
            "description": "message parameter",
            "properties": {
              "type": {
                "type": "string",
                "description": "type parameter",
                "enum": [
                  "text"
                ]
              },
              "text": {
                "type": "string",
                "description": "Detailed description of the changes to apply to the website.\nInclude which sections, features, content or design should change and how.\nThe specification should be detailed and comprehensive, covering all requested changes.",
                "maxLength": 20000
              }
            },
            "required": [
              "type",
              "text"
            ]
          }
        }
      },
      "required": [
        "websiteId",
        "message"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "horizons",
    "bodyParameters": [
      "message"
    ]
  },
  {
    "name": "horizons_websites_list-backups",
    "title": "List website backups",
    "annotations": {
      "title": "List website backups",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List the daily backups of a published Hostinger AI Builder website, newest first.\\n\nUse this tool when the user asks to download an earlier version of their website's project, such as\nyesterday's. Pass the chosen backup's `id` as `backup_id`, with `version` `live`, to the\n`Start website download` tool.\\n\nOnly the website owner can list them. An error message carries a code, as in `[Horizons:backup_busy] ...`:\n`live_download_unavailable` means the website was never published or uses Supabase, so it has no backups to\ndownload; `backup_busy` means retry in a few minutes.",
    "method": "GET",
    "path": "/api/horizons/v1/websites/{websiteId}/backups",
    "inputSchema": {
      "type": "object",
      "properties": {
        "websiteId": {
          "type": "string",
          "description": "The website ID"
        }
      },
      "required": [
        "websiteId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "horizons"
  },
  {
    "name": "horizons_websites_publish",
    "title": "Publish website",
    "annotations": {
      "title": "Publish website",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Publish a Hostinger AI Builder website so its latest changes go live.\\n\nUse this tool when the user asks to publish, deploy or make their website live.\\n\nIf you created or edited the website in this conversation, first check its build with the\n`Get website build task` tool and publish only when its `state` is `TASK_STATE_COMPLETED`.\nAfter a failed build, tell the user instead of publishing.\\n\nThis tool starts the publish process and returns the URL the website will be live on.\nPublishing happens asynchronously and takes a few minutes.\\n\nSet `is_template` only when the user explicitly asks to share the website as a template:\ntrue adds a \"Use template\" banner to its published pages that copies the website into the\nvisitor's own account, and false removes it. Leave it out to keep the current setting.\\n\nAfter invoking this tool, your chat reply must be EXACTLY 1 sentence summarizing\nthat the website is being published and you should provide the published URL to the user immediately.",
    "method": "POST",
    "path": "/api/horizons/v1/websites/{websiteId}/publish",
    "inputSchema": {
      "type": "object",
      "properties": {
        "websiteId": {
          "type": "string",
          "description": "The website ID"
        },
        "is_template": {
          "type": "boolean",
          "description": "Set to true to publish the website as a template: its published pages show a \"Use template\" banner\nthat copies the website into the visitor's own account. Set to false to remove the banner.\nLeave it out to keep the current setting."
        }
      },
      "required": [
        "websiteId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "horizons",
    "bodyParameters": [
      "is_template"
    ]
  },
  {
    "name": "horizons_websites_get",
    "title": "Get website",
    "annotations": {
      "title": "Get website",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the link for the user to open their website in Hostinger AI Builder interface.\\n\nUse this tool when the user wants the link to an existing website, or when you need its\nwebsite URL before or after editing it.\\n\n`is_in_progress` is true while changes are being generated or the website is being published;\nwait until it is false before publishing. `is_generating` is true while changes are being generated,\nand `actions_in_progress` has `website_publish` while the website is being published.\n`is_generating` turns false whether the build completed or failed: use the `Get website build task`\ntool to learn its outcome.\n`published_at` is when the website was last published,\n`is_template` is whether its published pages show the \"Use template\" banner, and\n`has_ecommerce_store` is whether it has an online store.\\n\nWebsites can be edited with the `Edit website` tool, or by the user in Hostinger AI Builder\ninterface in the provided website URL.",
    "method": "GET",
    "path": "/api/horizons/v1/websites/{websiteId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "websiteId": {
          "type": "string",
          "description": "The website ID"
        }
      },
      "required": [
        "websiteId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "horizons"
  },
  {
    "name": "horizons_websites_download",
    "title": "Get website download",
    "annotations": {
      "title": "Get website download",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the latest project download of a Hostinger AI Builder website started in the last 7 days, whether with the\n`Start website download` tool or from the Hostinger AI Builder editor. `download` is null when there is none.\nCheck its `version` and `backup_id` before giving its link to the user.\\n\nPoll it every 30 seconds or so while `status` is `preparing`.\nWhen `status` is `ready`, give the user the `url` and tell them it needs no login, holds the website's code,\nsecrets and data, and stops working at `expires_at`. Never post the link anywhere public or share it with\nanyone but the user. A coding agent may also download the archive itself to run the project locally.\nWhen `status` is `failed`, tell the user; with `error_code` `backup_busy`, starting the download again in a\nfew minutes may work.\\n\n`next_live_download_at` says when a new Live download can be started, or is null when it can start now.",
    "method": "GET",
    "path": "/api/horizons/v1/websites/{websiteId}/downloads/current",
    "inputSchema": {
      "type": "object",
      "properties": {
        "websiteId": {
          "type": "string",
          "description": "The website ID"
        }
      },
      "required": [
        "websiteId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "horizons"
  },
  {
    "name": "horizons_websites_build-task",
    "title": "Get website build task",
    "annotations": {
      "title": "Get website build task",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the state and outcome of a website build started by the `Create website` or `Edit website` tool.\\n\nUse this tool with the `task.id` those tools return to find out whether the build completed or failed.\nPoll it every 30 seconds or so while `state` is `TASK_STATE_SUBMITTED` or `TASK_STATE_WORKING`.\\n\nWhen `state` is `TASK_STATE_FAILED` or `TASK_STATE_REJECTED`, the website does not contain the requested\nchanges: tell the user, using `message` and `reason_code`, and do not publish it.\nWhen `state` is `TASK_STATE_CANCELED`, the user stopped the build and changes made before that may be kept:\npublish only if the user asks to.\n`reason_code` `insufficient_credits` means the user must get more credits before building again.\\n\nWhen `state` is `TASK_STATE_COMPLETED`, the website can be published. A `reason_code` of\n`iteration_limit` on a completed build means it stopped early and kept the work done so far.",
    "method": "GET",
    "path": "/api/horizons/v1/websites/{websiteId}/tasks/{taskId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "websiteId": {
          "type": "string",
          "description": "The website ID"
        },
        "taskId": {
          "type": "string",
          "description": "The build task ID, returned as `task.id` by the `Create website` and `Edit website` tools",
          "maxLength": 64
        }
      },
      "required": [
        "websiteId",
        "taskId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "horizons"
  },
  {
    "name": "horizons_websites_start-download",
    "title": "Start website download",
    "annotations": {
      "title": "Start website download",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Start preparing a download of a Hostinger AI Builder website's project: its source code, its `.env` secrets\nand its database data, in one `.tar.gz` archive.\\n\nUse this tool when the user asks to download or export their website's code or project, or to run it locally.\\n\nSet `version` to `live` for the published website, or to `test` for the preview in Hostinger AI Builder.\nDownloading `test` stops the preview for a few minutes while it is backed up: tell the user.\nTo download one of the website's daily backups instead, set `version` to `live` and `backup_id` to an `id`\nfrom the `List website backups` tool.\\n\nBefore starting one, check the `Get website download` tool: a `ready` download of the same version and backup\nwhose `expires_at` has not passed can be given to the user instead.\\n\nThis tool returns right away with `status` `preparing`. Poll the `Get website download` tool every 30 seconds\nor so until `status` is `ready` or `failed`.\\n\nOnly the website owner can download it. When the download cannot start, the error message carries a code, as\nin `[Horizons:backup_busy] ...`: `action_in_progress` means another download, build or publish of the website\nis running, so retry once it ends; `backup_busy` means retry in a few minutes; `live_download_unavailable`\nmeans the website was never published or uses Supabase, so it has no Live download;\n`project_download_snapshot_not_found` means the backup no longer exists, so list the backups again;\n`project_download_rate_limited` means a Live download of the website became ready in the last hour:\n`next_live_download_at` from the `Get website download` tool says when the next one can start, and daily\nbackups can still be downloaded.",
    "method": "POST",
    "path": "/api/horizons/v1/websites/{websiteId}/downloads",
    "inputSchema": {
      "type": "object",
      "properties": {
        "websiteId": {
          "type": "string",
          "description": "The website ID"
        },
        "version": {
          "type": "string",
          "description": "Which version of the website to download: `live` for the published website, `test` for the\npreview in Hostinger AI Builder. Downloading `test` stops the preview while it is backed up.",
          "enum": [
            "test",
            "live"
          ]
        },
        "backup_id": {
          "type": "string",
          "description": "Download this Live daily backup instead of the website as it is now: an `id` from the\n`List website backups` tool. Only with `version` `live`.",
          "pattern": "^[0-9a-f]{64}$"
        }
      },
      "required": [
        "websiteId",
        "version"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "horizons",
    "bodyParameters": [
      "version",
      "backup_id"
    ]
  }
];
export default tools;
