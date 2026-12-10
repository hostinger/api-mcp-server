// Auto-generated tool list for group: managed-apps
import type { Tool } from "@modelcontextprotocol/server";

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
    "name": "managed-apps_actions_get",
    "title": "Get action",
    "annotations": {
      "title": "Get action",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve one action run on a Managed apps virtual machine, with its state.\n\nUse this endpoint to follow an action you started until it reaches `success` or `error`.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/actions/{actionId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "actionId": {
          "type": "integer",
          "description": "Action ID"
        }
      },
      "required": [
        "virtualMachineId",
        "actionId"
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
    "name": "managed-apps_actions_list",
    "title": "List actions",
    "annotations": {
      "title": "List actions",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the actions run on a Managed apps virtual machine, such as setup, start, restart, app deploys and\nchanges, newest first, 50 per page, each with its state.\n\nUse this endpoint to see what happened to a virtual machine and whether its last change finished.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/actions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "page": {
          "type": "integer",
          "description": "Page number"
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
    "name": "managed-apps_applications_containers",
    "title": "Get application containers",
    "annotations": {
      "title": "Get application containers",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Read the state of every container of an installed app, such as `redis` restarting or the app `unhealthy`.\nThe main service decides whether the app is ready; other services never fail an app action.\nThe virtual machine must be running.\n\nUse this endpoint to find which service keeps an app from working.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/containers",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        }
      },
      "required": [
        "virtualMachineId",
        "projectName"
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
    "name": "managed-apps_applications_settings",
    "title": "Get application settings",
    "annotations": {
      "title": "Get application settings",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Read an installed app's docker-compose.yaml and current .env from its virtual machine.\nOnly non-empty .env values whose key name contains TOKEN, KEY, SECRET or PASSWORD (in any letter case)\ncome back hidden. All other .env values and the whole docker-compose.yaml are returned as stored.\nThe virtual machine must be running.\n\nUse this endpoint to review an app's configuration before changing it.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        }
      },
      "required": [
        "virtualMachineId",
        "projectName"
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
    "name": "managed-apps_applications_delete",
    "title": "Delete application",
    "annotations": {
      "title": "Delete application",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Remove an installed app from its virtual machine with its containers, data volumes and project files,\nthe .env included. The data cannot be restored.\nThe virtual machine must be running.\n\nFollow the returned action ID until it reaches `success` or `error`;\nthe app is then gone from the installed apps.",
    "method": "DELETE",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        }
      },
      "required": [
        "virtualMachineId",
        "projectName"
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
    "name": "managed-apps_applications_deploy",
    "title": "Deploy application",
    "annotations": {
      "title": "Deploy application",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Deploy a catalog app on a Managed apps virtual machine that has no app,\nor redeploy the installed app with a new .env.\nA virtual machine runs one app, so do not deploy a different app next to the installed one:\nto switch apps, change the virtual machine's app instead.\nA redeploy keeps the docker-compose.yaml on the virtual machine. Settings the catalog generates\nget a new value when left out, so send the full current .env on a redeploy. A hidden secret line sent\nback exactly as Get application settings returned it keeps its current value on a redeploy and is\nrefused on a new install.\n\nFollow the returned action ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/catalog/{catalogApplicationId}/deploy",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "catalogApplicationId": {
          "type": "integer",
          "description": "Catalog app ID"
        },
        "environment": {
          "type": "string",
          "description": ".env of the app, one KEY=value per line. A setting the catalog generates, such as an access key or the time zone, gets a value when it is left out; a required setting without a value is refused. For n8n, N8N_INSTANCE_OWNER_EMAIL and N8N_INSTANCE_OWNER_PASSWORD set the owner account: the password is stored only as a hash, and both settings are removed once the app runs",
          "maxLength": 8192
        }
      },
      "required": [
        "virtualMachineId",
        "catalogApplicationId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "environment"
    ]
  },
  {
    "name": "managed-apps_applications_list",
    "title": "List applications",
    "annotations": {
      "title": "List applications",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the complete list of apps installed on a Managed apps virtual machine, with their Docker Compose\nproject name, state and catalog app.\n\nUse this endpoint to find the `project_name` of an installed app.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_applications_logs",
    "title": "Get application logs",
    "annotations": {
      "title": "Get application logs",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Read the last 300 log lines of every container of an installed app, grouped by container and oldest first.\nWhen the logs are too large, a container keeps only its most recent lines behind a truncation notice;\nwhen Docker could not read them, an `[error]` item says why.\nThe virtual machine must be running.\n\nUse this endpoint to find out why an app does not start or misbehaves.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/logs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        }
      },
      "required": [
        "virtualMachineId",
        "projectName"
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
    "name": "managed-apps_applications_restart",
    "title": "Restart application",
    "annotations": {
      "title": "Restart application",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Restart an installed app's containers on its virtual machine. The containers are kept,\nso changes to the .env or images are not applied; save the settings or update the app for that.\nThe virtual machine must be running.\n\nThe action finishes once the app is ready to use, which can take a few minutes.\nFollow it with the returned action ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/restart",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        }
      },
      "required": [
        "virtualMachineId",
        "projectName"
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
    "name": "managed-apps_applications_run-action",
    "title": "Run application action",
    "annotations": {
      "title": "Run application action",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Run one action inside an installed app and get the app's answer, within about 45 seconds.\n\n- OpenClaw: `gateway.status`, `gateway.restart`, `channels.{telegram|whatsapp}.status`,\n  `channels.{telegram|whatsapp}.settings.get`, `channels.{telegram|whatsapp}.settings.update`,\n  `channels.{telegram|whatsapp}.disconnect`, `channels.telegram.pairing.list`,\n  `channels.telegram.pairing.approve` (`params.code`) and `channels.whatsapp.pairing.{start|poll|cancel}`.\n- Hermes: `gateway.status` and `channels.telegram.{status|settings.get|settings.update|disconnect}`.\n- OpenClaw and Hermes: `models.auth.openai.{start|status|cancel|logout}`, the ChatGPT sign-in.\n- n8n: `gateway.status` and `owner.reset` (`params.email`, `params.password`: the owner's new sign-in;\n  the app is redeployed with it).\n- Paperclip: `gateway.status`.\n\n`gateway.status` answers `offline` instead of an error when the virtual machine or the app is not running;\nother actions need a running virtual machine. A change waits up to 5 seconds for another change to the\nsame app to finish.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/actions/{applicationAction}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        },
        "applicationAction": {
          "type": "string",
          "description": "Name of the app action, such as `gateway.status` or `channels.telegram.pairing.approve`",
          "pattern": "^[a-z][a-z.]*$"
        },
        "params": {
          "type": "object",
          "description": "Action parameters, such as `code` for `channels.telegram.pairing.approve`; checked per action, unknown keys are dropped",
          "properties": {}
        }
      },
      "required": [
        "virtualMachineId",
        "projectName",
        "applicationAction"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "params"
    ]
  },
  {
    "name": "managed-apps_applications_save-settings",
    "title": "Save application settings",
    "annotations": {
      "title": "Save application settings",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Save an installed app's docker-compose.yaml, .env or both, and redeploy the app with them.\nRead both with Get application settings first and send each file whole, with hidden secret lines\nexactly as returned.\nThe virtual machine must be running.\n\nAll containers are recreated, so the app is down for a few seconds; data volumes keep their data.\nFollow the returned action ID until it reaches `success` or `error`: on `error` the files are\nsaved but the deploy failed, and the app's logs say why.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/deploy",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        },
        "content": {
          "type": "string",
          "description": "The whole docker-compose.yaml. It must parse as YAML, and the first published port must give its container port as a number (`\"8080:3000\"`); that service gets public port 80",
          "maxLength": 32768
        },
        "environment": {
          "type": "string",
          "description": "The whole .env, one KEY=value per line, written as sent: keys left out are removed. A hidden secret line sent back exactly as Get application settings returned it keeps its current value",
          "maxLength": 8192
        }
      },
      "required": [
        "virtualMachineId",
        "projectName"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "content",
      "environment"
    ]
  },
  {
    "name": "managed-apps_applications_start",
    "title": "Start application",
    "annotations": {
      "title": "Start application",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Start an installed app's stopped containers on its virtual machine.\nThe virtual machine must be running.\n\nThe action finishes once the app is ready to use, which can take a few minutes.\nFollow it with the returned action ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/start",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        }
      },
      "required": [
        "virtualMachineId",
        "projectName"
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
    "name": "managed-apps_applications_stop",
    "title": "Stop application",
    "annotations": {
      "title": "Stop application",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Stop an installed app's containers on its virtual machine. Files, the .env and data volumes are kept,\nand a stopped app stays stopped when the virtual machine restarts.\nThe virtual machine must be running.\n\nFollow the returned action ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/stop",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        }
      },
      "required": [
        "virtualMachineId",
        "projectName"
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
    "name": "managed-apps_applications_update",
    "title": "Update application",
    "annotations": {
      "title": "Update application",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Pull the latest images of an installed app and recreate its containers. Settings are not changed,\nand services pinned to an image tag keep that tag.\nThe virtual machine must be running.\n\nFollow the returned action ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/applications/{projectName}/update",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "projectName": {
          "type": "string",
          "description": "Docker Compose project name of the installed app",
          "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
          "maxLength": 63
        }
      },
      "required": [
        "virtualMachineId",
        "projectName"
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
    "name": "managed-apps_catalog_get",
    "title": "Get catalog app",
    "annotations": {
      "title": "Get catalog app",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve a catalog app with the variables its .env takes. Each variable's `default` is the value generated\nfor this virtual machine, such as a fresh access key, or the catalog default.\n\nUse this endpoint to see which variables an app needs before deploying it.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/catalog/{catalogApplicationId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "catalogApplicationId": {
          "type": "integer",
          "description": "Catalog app ID"
        }
      },
      "required": [
        "virtualMachineId",
        "catalogApplicationId"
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
    "name": "managed-apps_catalog_list",
    "title": "List catalog apps",
    "annotations": {
      "title": "List catalog apps",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the complete list of Managed apps catalog apps, ordered by name; the list is the same for every\nvirtual machine.\n\nUse this endpoint to choose an app and find its catalog app ID.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/catalog",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_firewalls_rename",
    "title": "Rename firewall",
    "annotations": {
      "title": "Rename firewall",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Rename a firewall of a Managed apps virtual machine.",
    "method": "PUT",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "firewallId": {
          "type": "integer",
          "description": "Firewall ID"
        },
        "name": {
          "type": "string",
          "description": "Name to recognise the firewall by: letters, digits, spaces and _ . @ -",
          "maxLength": 100
        }
      },
      "required": [
        "virtualMachineId",
        "firewallId",
        "name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "name"
    ]
  },
  {
    "name": "managed-apps_firewalls_remove",
    "title": "Remove firewall",
    "annotations": {
      "title": "Remove firewall",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a firewall of a Managed apps virtual machine with all its rules, and apply the rules of the firewalls\nleft. **The firewall and its rules cannot be restored.** With no enabled firewall left, all inbound traffic is\nallowed. The virtual machine must be running or stopped.\n\nReturns the action that applies the change. Follow it with its ID until it reaches `success` or `error`.",
    "method": "DELETE",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "firewallId": {
          "type": "integer",
          "description": "Firewall ID"
        }
      },
      "required": [
        "virtualMachineId",
        "firewallId"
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
    "name": "managed-apps_firewalls_deactivate-on-virtual-machine",
    "title": "Deactivate firewall on virtual machine",
    "annotations": {
      "title": "Deactivate firewall on virtual machine",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Deactivate a firewall of a Managed apps virtual machine, keeping its rules. With every firewall deactivated, all\ninbound traffic is allowed. The virtual machine must be running or stopped.\n\nReturns the action that applies the change. Follow it with its ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/disable",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "firewallId": {
          "type": "integer",
          "description": "Firewall ID"
        }
      },
      "required": [
        "virtualMachineId",
        "firewallId"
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
    "name": "managed-apps_firewalls_activate-on-virtual-machine",
    "title": "Activate firewall on virtual machine",
    "annotations": {
      "title": "Activate firewall on virtual machine",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Activate a firewall of a Managed apps virtual machine and apply its rules. From then on, inbound traffic that no\nrule allows is dropped; **a firewall without rules blocks all inbound traffic**, including the app's web\naddress. The virtual machine must be running or stopped.\n\nReturns the action that applies the rules. Follow it with its ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/enable",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "firewallId": {
          "type": "integer",
          "description": "Firewall ID"
        }
      },
      "required": [
        "virtualMachineId",
        "firewallId"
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
    "name": "managed-apps_firewalls_list",
    "title": "List firewalls",
    "annotations": {
      "title": "List firewalls",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the firewalls of a Managed apps virtual machine with their rules.\n\nWhile any firewall is enabled, inbound traffic that no rule of an enabled firewall allows is dropped: both\ndirect connections to the virtual machine and its web address.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_firewalls_create",
    "title": "Create firewall",
    "annotations": {
      "title": "Create firewall",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a firewall on a Managed apps virtual machine. The firewall starts disabled and without rules. A virtual\nmachine can have one firewall.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "name": {
          "type": "string",
          "description": "Name to recognise the firewall by: letters, digits, spaces and _ . @ -",
          "maxLength": 100
        }
      },
      "required": [
        "virtualMachineId",
        "name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "name"
    ]
  },
  {
    "name": "managed-apps_firewalls_edit-rule",
    "title": "Edit firewall rule",
    "annotations": {
      "title": "Edit firewall rule",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Replace a rule of a firewall of a Managed apps virtual machine. On an enabled firewall the change is not\napplied until you sync the firewalls.\n\nReturns the firewall with its rules.",
    "method": "PUT",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/rules/{ruleId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "firewallId": {
          "type": "integer",
          "description": "Firewall ID"
        },
        "ruleId": {
          "type": "integer",
          "description": "Firewall rule ID"
        },
        "protocol": {
          "type": "string",
          "description": "SSH, HTTP, HTTPS, MySQL and PostgreSQL are stored by name with their port and applied as TCP",
          "enum": [
            "TCP",
            "UDP",
            "ICMP",
            "ICMPv6",
            "GRE",
            "ESP",
            "AH",
            "any",
            "SSH",
            "HTTP",
            "HTTPS",
            "MySQL",
            "PostgreSQL"
          ]
        },
        "port": {
          "type": "string",
          "description": "`any`, a port (`22`) or a range (`1000:2000`). Required for TCP and UDP; for SSH, HTTP, HTTPS, MySQL and PostgreSQL leave it out or send their port; for other protocols leave it out or send `any`"
        },
        "source": {
          "type": "string",
          "description": "source parameter",
          "enum": [
            "any",
            "custom"
          ]
        },
        "source_detail": {
          "type": "string",
          "description": "IPv4 or IPv6 address or CIDR, required when `source` is `custom`; ICMP takes IPv4 only, ICMPv6 IPv6 only"
        }
      },
      "required": [
        "virtualMachineId",
        "firewallId",
        "ruleId",
        "protocol",
        "source"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "protocol",
      "port",
      "source",
      "source_detail"
    ]
  },
  {
    "name": "managed-apps_firewalls_remove-rule",
    "title": "Remove firewall rule",
    "annotations": {
      "title": "Remove firewall rule",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a rule of a firewall of a Managed apps virtual machine. **The rule cannot be restored.** On an enabled\nfirewall the change is not applied until you sync the firewalls.\n\nReturns the firewall with its rules.",
    "method": "DELETE",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/rules/{ruleId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "firewallId": {
          "type": "integer",
          "description": "Firewall ID"
        },
        "ruleId": {
          "type": "integer",
          "description": "Firewall rule ID"
        }
      },
      "required": [
        "virtualMachineId",
        "firewallId",
        "ruleId"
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
    "name": "managed-apps_firewalls_add-rule",
    "title": "Add firewall rule",
    "annotations": {
      "title": "Add firewall rule",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Add an allow rule to a firewall of a Managed apps virtual machine, up to 100 rules. On an enabled firewall the\nrule is not applied until you sync the firewalls.\n\nReturns the firewall with its rules.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/{firewallId}/rules",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "firewallId": {
          "type": "integer",
          "description": "Firewall ID"
        },
        "protocol": {
          "type": "string",
          "description": "SSH, HTTP, HTTPS, MySQL and PostgreSQL are stored by name with their port and applied as TCP",
          "enum": [
            "TCP",
            "UDP",
            "ICMP",
            "ICMPv6",
            "GRE",
            "ESP",
            "AH",
            "any",
            "SSH",
            "HTTP",
            "HTTPS",
            "MySQL",
            "PostgreSQL"
          ]
        },
        "port": {
          "type": "string",
          "description": "`any`, a port (`22`) or a range (`1000:2000`). Required for TCP and UDP; for SSH, HTTP, HTTPS, MySQL and PostgreSQL leave it out or send their port; for other protocols leave it out or send `any`"
        },
        "source": {
          "type": "string",
          "description": "source parameter",
          "enum": [
            "any",
            "custom"
          ]
        },
        "source_detail": {
          "type": "string",
          "description": "IPv4 or IPv6 address or CIDR, required when `source` is `custom`; ICMP takes IPv4 only, ICMPv6 IPv6 only"
        }
      },
      "required": [
        "virtualMachineId",
        "firewallId",
        "protocol",
        "source"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "protocol",
      "port",
      "source",
      "source_detail"
    ]
  },
  {
    "name": "managed-apps_firewalls_sync",
    "title": "Sync firewalls",
    "annotations": {
      "title": "Sync firewalls",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Apply the current rules of every enabled firewall of a Managed apps virtual machine, after rule changes left a\nfirewall not synced. The virtual machine must be running or stopped.\n\nReturns the sync action. Follow it with its ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/firewalls/sync",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_snapshots_virtual-machine",
    "title": "Get virtual machine snapshot",
    "annotations": {
      "title": "Get virtual machine snapshot",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the snapshot of a Managed apps virtual machine. A virtual machine keeps one snapshot at most, for one\nday after it is taken.\n\nReturns 404 when the virtual machine has no snapshot.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/snapshot",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_snapshots_take-virtual-machine",
    "title": "Take virtual machine snapshot",
    "annotations": {
      "title": "Take virtual machine snapshot",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Take a snapshot of the disk of a Managed apps virtual machine, to restore it to this point later. The\nsnapshot is kept for one day.\n\n**Taking a snapshot replaces the existing one**, which cannot be restored afterwards.\n\nReturns the snapshot action. Follow it with its ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/snapshot",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_snapshots_delete-virtual-machine",
    "title": "Delete virtual machine snapshot",
    "annotations": {
      "title": "Delete virtual machine snapshot",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete the snapshot of a Managed apps virtual machine. A deleted snapshot cannot be restored.\n\nReturns the delete action. Follow it with its ID until it reaches `success` or `error`.",
    "method": "DELETE",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/snapshot",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_snapshots_restore-virtual-machine",
    "title": "Restore virtual machine snapshot",
    "annotations": {
      "title": "Restore virtual machine snapshot",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Restore the disk of a Managed apps virtual machine to its snapshot. **Every change made on the virtual\nmachine since the snapshot was taken is lost** and cannot be recovered. The virtual machine restarts; the\nsnapshot is kept.\n\nReturns the restore action. Follow it with its ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/snapshot/restore",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_ssh-keys_list-on-virtual-machine",
    "title": "List SSH keys on virtual machine",
    "annotations": {
      "title": "List SSH keys on virtual machine",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the SSH public keys that can log in as `root` on a Managed apps virtual machine, read from the virtual\nmachine itself. Keys added by hand inside the virtual machine are listed too. The virtual machine must be\nrunning.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/ssh-keys",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_ssh-keys_add-to-virtual-machine",
    "title": "Add SSH keys to virtual machine",
    "annotations": {
      "title": "Add SSH keys to virtual machine",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Add SSH public keys to the `root` user of a Managed apps virtual machine, so their owners can log in with\n`ssh root@<IP address>`. Adding a key grants root access, right away. Adding a key that is already there\nreplaces its comment. If any key is invalid, nothing is added. RSA and DSA keys are refused. The virtual\nmachine must be running.\n\nReturns every SSH key on the virtual machine after the change.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/ssh-keys",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "keys": {
          "type": "array",
          "description": "SSH public key lines to add, each as in id_ed25519.pub: the type (ssh-ed25519, ecdsa-sha2-nistp256, ecdsa-sha2-nistp384 or ecdsa-sha2-nistp521), the base64 key and an optional comment. Never a private key",
          "minItems": 1,
          "items": {
            "type": "string",
            "description": "keys parameter",
            "maxLength": 1024
          }
        }
      },
      "required": [
        "virtualMachineId",
        "keys"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "keys"
    ]
  },
  {
    "name": "managed-apps_ssh-keys_remove-from-virtual-machine",
    "title": "Remove SSH keys from virtual machine",
    "annotations": {
      "title": "Remove SSH keys from virtual machine",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Remove SSH public keys from the `root` user of a Managed apps virtual machine, so they can no longer log in. The\nchange is immediate and cannot be undone; add the key again to restore access. Removing a key that is not there\nchanges nothing. The virtual machine must be running.\n\nReturns every SSH key left on the virtual machine.",
    "method": "DELETE",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/ssh-keys",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "keys": {
          "type": "array",
          "description": "The `key` of each SSH key to remove, as the SSH key list returns it. Every line of that key on the virtual machine is removed, whatever its comment",
          "minItems": 1,
          "items": {
            "type": "string",
            "description": "keys parameter",
            "maxLength": 1024
          }
        }
      },
      "required": [
        "virtualMachineId",
        "keys"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "keys"
    ]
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
          "description": "Virtual machine ID",
          "format": "uuid"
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
  },
  {
    "name": "managed-apps_virtual-machines_metrics",
    "title": "Get virtual machine metrics",
    "annotations": {
      "title": "Get virtual machine metrics",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve CPU, memory, disk and network usage of a Managed apps virtual machine over a trailing period.\nA value is `null` when no data was collected for that interval.\n\nUse this endpoint to check whether an app is short of CPU, memory or disk.",
    "method": "GET",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/metrics",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "period": {
          "type": "string",
          "description": "Trailing time range: `daily` (last 24 hours, 10-minute points), `weekly` (last 7 days, 1-hour points),\n`monthly` (last 30 days, 1-hour points) or `6months` (last 180 days, 1-day points)",
          "enum": [
            "daily",
            "weekly",
            "monthly",
            "6months"
          ]
        }
      },
      "required": [
        "virtualMachineId",
        "period"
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
    "name": "managed-apps_virtual-machines_recreate-with-application",
    "title": "Recreate virtual machine with application",
    "annotations": {
      "title": "Recreate virtual machine with application",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Change the app of a Managed apps virtual machine: the virtual machine is wiped, booted again for the\ncatalog app and the app is deployed. The IP addresses and the domain stay; every file, app and the\nsnapshot on the virtual machine are removed and cannot be restored. Also works for the app it already runs.\n\nReturns the recreate action. Follow it with its ID until it reaches `success` or `error`; the app deploy\nruns as a second action after it, listed in the virtual machine's actions.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/recreate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "catalog_application_id": {
          "type": "integer",
          "description": "Catalog app to deploy on the recreated virtual machine; may be the app it already runs"
        },
        "environment": {
          "type": "string",
          "description": ".env of the app, one KEY=value per line. A setting the catalog generates, such as an access key or the time zone, gets a value when it is left out; a required setting without a value, or a hidden secret copied from Get application settings, is refused. For n8n, N8N_INSTANCE_OWNER_EMAIL and N8N_INSTANCE_OWNER_PASSWORD create the owner account: the password is stored only as a hash, and both settings are removed once the app runs",
          "maxLength": 8192
        }
      },
      "required": [
        "virtualMachineId",
        "catalog_application_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "catalog_application_id",
      "environment"
    ]
  },
  {
    "name": "managed-apps_virtual-machines_restart-without-shutdown",
    "title": "Restart virtual machine without shutdown",
    "annotations": {
      "title": "Restart virtual machine without shutdown",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Restart a Managed apps virtual machine. This is a hard restart: the apps on it are not shut down first,\nso work they have not saved is lost. A stopped virtual machine is started.\n\nReturns the restart action. Follow it with its ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/restart",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
    "name": "managed-apps_virtual-machines_set-root-password",
    "title": "Set virtual machine root password",
    "annotations": {
      "title": "Set virtual machine root password",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Set the password of the `root` user on a Managed apps virtual machine. The virtual machine must be running.\nA password that does not meet the rules, or that appears in known data leaks, is refused before anything\nchanges.\n\nReturns the action that sets the password. Follow it with its ID until it reaches `success` or `error`.",
    "method": "PUT",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/root-password",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "password": {
          "type": "string",
          "description": "Root password for the virtual machine.\n12 to 50 latin letters, numbers and symbols, with an uppercase letter, a lowercase letter, a number and\nat least one of -().&@?'#;/,+ (no other symbols). Known compromised passwords are rejected.",
          "format": "password",
          "minLength": 12,
          "maxLength": 50
        }
      },
      "required": [
        "virtualMachineId",
        "password"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "password"
    ]
  },
  {
    "name": "managed-apps_virtual-machines_setup",
    "title": "Setup virtual machine",
    "annotations": {
      "title": "Setup virtual machine",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Set up a new Managed apps virtual machine, one that is waiting for setup, in a data center with a catalog app.\nThe virtual machine is created first and the app is deployed once it is running; settings the catalog\ngenerates are filled in, and the time zone comes from the data center.\n\nReturns the create action. Follow it with its ID until it reaches `success` or `error`; the app deploy\nruns as a second action after it, listed in the virtual machine's actions.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/setup",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
        },
        "data_center_id": {
          "type": "integer",
          "description": "Data center to create the virtual machine in"
        },
        "catalog_application_id": {
          "type": "integer",
          "description": "Catalog app to deploy once the virtual machine is running"
        },
        "environment": {
          "type": "string",
          "description": ".env of the app, one KEY=value per line. A setting the catalog generates, such as an access key or the time zone, gets a value when it is left out; a required setting without a value, or a hidden secret copied from Get application settings, is refused. For n8n, N8N_INSTANCE_OWNER_EMAIL and N8N_INSTANCE_OWNER_PASSWORD create the owner account: the password is stored only as a hash, and both settings are removed once the app runs",
          "maxLength": 8192
        }
      },
      "required": [
        "virtualMachineId",
        "data_center_id",
        "catalog_application_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "managed-apps",
    "bodyParameters": [
      "data_center_id",
      "catalog_application_id",
      "environment"
    ]
  },
  {
    "name": "managed-apps_virtual-machines_power-on",
    "title": "Power on virtual machine",
    "annotations": {
      "title": "Power on virtual machine",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Start a stopped Managed apps virtual machine. Its apps start with it.\n\nReturns the start action. Follow it with its ID until it reaches `success` or `error`.",
    "method": "POST",
    "path": "/api/managed-apps/v1/virtual-machines/{virtualMachineId}/start",
    "inputSchema": {
      "type": "object",
      "properties": {
        "virtualMachineId": {
          "type": "string",
          "description": "Virtual machine ID",
          "format": "uuid"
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
  }
];
export default tools;
