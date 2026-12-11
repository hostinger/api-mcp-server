// Auto-generated tool list for group: wordpress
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
    "name": "wordpress_ai-content_generate-images",
    "title": "Generate images",
    "annotations": {
      "title": "Generate images",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Start generating one or more images from a prompt and an image type for the specified\nWordPress installation. The generation runs asynchronously: the response is returned\nright away with `status: in-progress` and a `generation_id`. Poll\n`wordpress_ai-content_generation-result`\nevery few seconds until `status` is `completed` or `failed`.\n\nA completed generation returns temporary image URLs together with the time they expire;\ndownload the images before then. Images match the requested aspect ratio and are never\nsmaller than the requested size; logos are transparent images cropped to the mark.\n\nOnly one image generation can run per installation at a time: while one is still in\nprogress the endpoint returns 409 without the ID of the running generation, so a caller\nthat did not receive the `202` has to wait for it to finish (up to a few minutes) before\nstarting a new one. The endpoint is limited to 10 requests per minute.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/content/images/generate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "prompt": {
          "type": "string",
          "description": "What the image should show. For the logo type, the wordmark and mark to render.",
          "minLength": 3,
          "maxLength": 2500
        },
        "image_type": {
          "type": "string",
          "description": "Kind of image to generate. It sets the default size and cropping.",
          "enum": [
            "hero",
            "background",
            "inline",
            "gallery",
            "product",
            "logo"
          ]
        },
        "num_of_images": {
          "type": "integer",
          "description": "How many images to generate",
          "minimum": 1,
          "maximum": 10
        },
        "width": {
          "type": "integer",
          "description": "Output width in pixels. Defaults per image type and is ignored for the logo type.",
          "minimum": 128,
          "maximum": 2048
        },
        "height": {
          "type": "integer",
          "description": "Output height in pixels. Defaults per image type and is ignored for the logo type.",
          "minimum": 128,
          "maximum": 2048
        },
        "style": {
          "type": "string",
          "description": "Style tokens appended to photographic prompts. Ignored for the logo type.",
          "maxLength": 500
        },
        "color_guidance": {
          "type": "string",
          "description": "Colour direction for the logo type only. It is not rendered as text.",
          "maxLength": 500
        }
      },
      "required": [
        "username",
        "software",
        "prompt",
        "image_type"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "prompt",
      "image_type",
      "num_of_images",
      "width",
      "height",
      "style",
      "color_guidance"
    ]
  },
  {
    "name": "wordpress_ai-content_generation-result",
    "title": "Get generation result",
    "annotations": {
      "title": "Get generation result",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the result of an AI content generation started for the specified WordPress\ninstallation, such as an image generation started with\n`wordpress_ai-content_generate-images`.\n\nWhile the generation is still running only `status: in-progress` is returned; poll every\nfew seconds. Once `completed`, `result` holds the generated content shaped according to\n`type`: temporary image URLs together with the time they expire for `image-generation`,\nthe post title, HTML content and SEO metadata for `post-generation`, or the generated\nwebsite document for `website-generation`. Post and website generations are started\nfrom the Hostinger WordPress plugin. A `failed` generation has no `result`. Unknown or\nexpired generation IDs return 404.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/content/generations/{generation_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "generation_id": {
          "type": "string",
          "description": "Generation ID returned when the generation was started",
          "format": "uuid"
        },
        "type": {
          "type": "string",
          "description": "Generation type to look up. When omitted, every generation type is checked.",
          "enum": [
            "website-generation",
            "image-generation",
            "post-generation"
          ]
        }
      },
      "required": [
        "username",
        "software",
        "generation_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_ai-tools_show-option-status",
    "title": "Show AI option status",
    "annotations": {
      "title": "Show AI option status",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Show the current AI option status for the Hostinger Tools plugin on the\nspecified WordPress installation. Filter by `option` to return a single\noption, or omit it to return all options.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/hostinger-plugins/ai-option/status",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "option": {
          "type": "string",
          "description": "Filter the status by a single AI option.",
          "enum": [
            "llmstxt",
            "web2agent"
          ]
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_ai-tools_set-option-status",
    "title": "Set AI option status",
    "annotations": {
      "title": "Set AI option status",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Enable or disable an AI option for the Hostinger Tools plugin on the specified\nWordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "PATCH",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/hostinger-plugins/ai-option/status",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "option": {
          "type": "string",
          "description": "AI option name",
          "enum": [
            "llmstxt",
            "web2agent"
          ]
        },
        "enable": {
          "type": "boolean",
          "description": "Enable (true) or disable (false) the AI option."
        }
      },
      "required": [
        "username",
        "software",
        "option",
        "enable"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "option",
      "enable"
    ]
  },
  {
    "name": "wordpress_installations_check-if-are-valid",
    "title": "Check if WordPress installations are valid",
    "annotations": {
      "title": "Check if WordPress installations are valid",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Check whether one or more WordPress installations are valid. An installation\nis valid when WordPress core is intact: its files are present and WordPress\nloads with plugins and themes skipped.\n\nAn error in a plugin or theme does not make an installation invalid, so a\nwebsite that answers with an error can still be valid. To look for such an\nerror, read the website's error log with\n`hosting_websites_error-logs`.\n\nProvide the WordPress installation (software) identifiers in the body. They\ncan be obtained from `wordpress_installations_list` (the `id`\nfield).",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/installations/check-is-valid",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software_ids": {
          "type": "array",
          "description": "WordPress installation (software) identifiers to check.",
          "minItems": 1,
          "maxItems": 100,
          "items": {
            "type": "string",
            "description": "Software identifier"
          }
        },
        "force": {
          "type": "boolean",
          "description": "Run a fresh check of WordPress core instead of using the cached result. Set to true when\ntroubleshooting, because the cached result can be outdated."
        }
      },
      "required": [
        "username",
        "software_ids"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "software_ids",
      "force"
    ]
  },
  {
    "name": "wordpress_installations_detect",
    "title": "Detect WordPress installations",
    "annotations": {
      "title": "Detect WordPress installations",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Trigger a background scan to detect WordPress installations for the account.\n\nThis operation is asynchronous: a successful response only means the scan has\nbeen queued. Poll `wordpress_installations_list` to fetch the\ndetected installations once the scan completes.",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/installations/detect",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        }
      },
      "required": [
        "username"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_installations_import-website",
    "title": "Import WordPress website",
    "annotations": {
      "title": "Import WordPress website",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Import WordPress website to the specified domain.\n\nWARNING: this overwrites the website's existing contents and cannot be undone —\nverify this is intended before calling this endpoint.\n\nThis endpoint allows you to import a WordPress website from archive and\ndatabase files that have been uploaded to the website's directory.",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/websites/{domain}/wordpress/import",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "archive_path": {
          "type": "string",
          "description": "Path to the WordPress archive file (relative to website root)"
        },
        "sql_path": {
          "type": "string",
          "description": "Path to the database SQL file (relative to website root)"
        }
      },
      "required": [
        "username",
        "domain",
        "archive_path",
        "sql_path"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "archive_path",
      "sql_path"
    ]
  },
  {
    "name": "wordpress_installations_install",
    "title": "Install WordPress",
    "annotations": {
      "title": "Install WordPress",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Install WordPress on an existing website.\n\nThe website must already exist before calling this endpoint. To create a new\nwebsite first, use `hosting_websites_create` and poll `hosting_websites_list-setups` with the `domain` filter until its `status` is\n`completed`.\n\nSend `type: headless` to turn a headless website (for example one created by\n`hosting_websites_create` with `type: headless_empty`) into a headless WordPress\nwebsite: WordPress is installed into the `cms` directory with the Hostinger headless\nMU plugin and the website is marked as a headless WordPress website. `directory` is\nnot allowed with it. The target website must be an empty headless website\n(`headless_empty`): the headless install rewrites the root `.htaccess`, so any other\nwebsite, including a headless website that already has WordPress or a PocketBase\nbackend, is rejected with 422. To replace a PocketBase backend with WordPress, delete\nit first with `Delete PocketBase backend`.\n\nCall `wordpress_installations_list`\nfiltered by username and domain before proceeding to check whether WordPress is\nalready installed on the target domain/path. If WordPress already exists and\n`overwrite` is false (the default), the async job will fail.\n\nThis operation is asynchronous: a successful response only means the install\njob has been queued, not that WordPress is ready. Installation typically\ntakes 1-2 minutes. Poll `wordpress_installations_list` filtered by username and domain to track\nprogress. When the installation appears in that list, WordPress is ready.\n\nReturns 422 when the account already uses all the databases its plan allows,\nunless `database.name` is an existing database on the account.",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/installations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "domain": {
          "type": "string",
          "description": "Domain of the existing website where WordPress will be installed"
        },
        "site_title": {
          "type": "string",
          "description": "Title of the WordPress site"
        },
        "language": {
          "type": "string",
          "description": "WordPress locale. Defaults to en_US when omitted."
        },
        "type": {
          "type": "string",
          "description": "Installation kind; `default` when omitted. `headless` installs WordPress into the `cms` directory with the Hostinger headless MU plugin and marks the website as a headless WordPress website. Accepted only for an empty headless website, e.g. one created by `hosting_websites_create` with `type: headless_empty`; any other website, including a headless website that already has WordPress or a PocketBase backend, is rejected with 422.",
          "enum": [
            "default",
            "headless"
          ]
        },
        "directory": {
          "type": "string",
          "description": "Installation subdirectory relative to the document root; omit for the root. Not allowed with `type: headless`, which always installs into `cms`."
        },
        "overwrite": {
          "type": "boolean",
          "description": "When false (default), does not replace an existing installation. If WordPress is already installed on the domain/path, the async install job fails unless true."
        },
        "auto_updates": {
          "type": "string",
          "description": "WordPress core auto-update policy",
          "enum": [
            "all",
            "none",
            "minor"
          ]
        },
        "version": {
          "type": "string",
          "description": "WordPress core version to install. If omitted, the latest core version compatible with the account vhost PHP version is selected."
        },
        "credentials": {
          "type": "object",
          "description": "WordPress admin credentials",
          "properties": {
            "email": {
              "type": "string",
              "description": "email parameter"
            },
            "login": {
              "type": "string",
              "description": "WordPress admin username"
            },
            "password": {
              "type": "string",
              "description": "password parameter",
              "format": "password"
            }
          },
          "required": [
            "email",
            "login",
            "password"
          ]
        },
        "database": {
          "type": "object",
          "description": "Optional. If the named database already exists on the account, it is used for this WordPress install. Otherwise a new database is created with this name, or with a generated name when database is omitted or null. A new database gets a random database user and counts toward the plan's database limit.",
          "properties": {
            "name": {
              "type": "string",
              "description": "Database name (username prefix added if missing)"
            },
            "password": {
              "type": "string",
              "description": "Password for a new database. Random when omitted or null. Ignored when the named database already exists.",
              "format": "password"
            }
          }
        }
      },
      "required": [
        "username",
        "domain",
        "site_title",
        "credentials"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "domain",
      "site_title",
      "language",
      "type",
      "directory",
      "overwrite",
      "auto_updates",
      "version",
      "credentials",
      "database"
    ]
  },
  {
    "name": "wordpress_installations_list",
    "title": "List WordPress installations",
    "annotations": {
      "title": "List WordPress installations",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List WordPress installations on shared and cloud web hosting accounts (the\n`/api/hosting/v1` family, identified by `username`) accessible to the\nauthenticated client.\n\nAgency Plan websites are not included. To work with WordPress on an Agency Plan\nwebsite, list them with `agency-hosting_websites_list-plan` (`website_types=wordpress`)\nand read their details with\n`agency-hosting_wordpress_settings`. An account\nthat only has Agency Plan websites receives an empty list from this endpoint.\n\nUse this endpoint to discover existing WordPress installations and to poll\nfor installation status after calling the install endpoint. When a newly\nrequested installation appears in this list, WordPress is ready. Filter by\nusername and domain to narrow results to a specific website.\n\nEach installation includes a `valid` flag and, when invalid, a\n`validationError` describing why.",
    "method": "GET",
    "path": "/api/hosting/v1/wordpress/installations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Filter by hosting account username"
        },
        "domain": {
          "type": "string",
          "description": "Filter by domain name (case-insensitive substring match)"
        },
        "ownership": {
          "type": "string",
          "description": "Filter by ownership type. Defaults to \"owned\". Use \"all\" to include both owned and managed installations.",
          "enum": [
            "owned",
            "managed",
            "all"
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
    "group": "wordpress"
  },
  {
    "name": "wordpress_installations_list-core-updates",
    "title": "List available WordPress core updates",
    "annotations": {
      "title": "List available WordPress core updates",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List available WordPress core updates for the specified installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/updates",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_installations_reset-site-url",
    "title": "Reset WordPress site URL",
    "annotations": {
      "title": "Reset WordPress site URL",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Resets the site URL of the WordPress installation: `site_url` and `home` are set to the\ndomain and directory the installation is registered on. Use it when the site still links to\nanother domain, for example after a domain change or a migration. It cannot be undone, so do\nnot reset a site that is deliberately served from another domain. A disabled (suspended)\naccount is refused.\n\nWhen the old address is on another domain, it is also replaced across the database of the\nsite. When the old address is on the domain of the installation and only its directory\ndiffers, the database content is left as it is. Nothing changes when neither of the two\nvalues is a valid URL.\n\nThe request is accepted and the reset runs afterwards; no result is returned. Confirm it\nafter a minute or two with `wordpress_installations_show-site-url`:\n`site_url` and `home` then hold the domain and directory of the installation. If they have\nnot changed after a few minutes, the reset did not apply and can be run again. That\noperation confirms the two values only: the database content is replaced after them and the\noutcome of that replacement is not reported.\n\nProvide the WordPress installation (software) identifier in the path. It can be obtained\nfrom `wordpress_installations_list` (the `id` field).",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/site-url/reset",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_installations_jwt-token",
    "title": "Get installation JWT token",
    "annotations": {
      "title": "Get installation JWT token",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Return a JWT token used to authenticate requests against the specified\nWordPress installation, including its MCP (Model Context Protocol) endpoint.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/jwt-token",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_installations_show-site-url",
    "title": "Show WordPress site URL",
    "annotations": {
      "title": "Show WordPress site URL",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns the addresses the WordPress installation is set to use: `site_url` and `home`.\nCompare both with the domain of the installation to find one that still points to another\ndomain, for example after a domain change or a migration. Such an installation can be reset\nwith `wordpress_installations_reset-site-url`.\n\nProvide the WordPress installation (software) identifier in the path. It can be obtained\nfrom `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/site-url",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_installations_show-core-version",
    "title": "Show WordPress core version",
    "annotations": {
      "title": "Show WordPress core version",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Show the WordPress core version for the specified installation, along with\nknown vulnerabilities affecting it.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/version",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_installations_update-core",
    "title": "Update WordPress core",
    "annotations": {
      "title": "Update WordPress core",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Update the WordPress core for the specified installation (minor update or a\nspecific version).\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: the 202 response means the update is queued, not\nfinished, and returns a `job_id`. Poll `Get job status` with it every few seconds\nuntil `status` is `succeeded`, or `failed` with the reason in `error.message`.\n\nReturns 409 with a `job_id` while a core update of the same installation is already\nqueued or running. Poll that job until it finishes, then retry the request.",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/update",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "minor": {
          "type": "boolean",
          "description": "Update the minor version only."
        },
        "version": {
          "type": "string",
          "description": "Update to a specific WordPress core version."
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "minor",
      "version"
    ]
  },
  {
    "name": "wordpress_litespeed-cache_purge-lite-speed",
    "title": "Purge LiteSpeed Cache",
    "annotations": {
      "title": "Purge LiteSpeed Cache",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true
    },
    "description": "Purge the LiteSpeed Cache for the specified WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/litespeed-cache/purge",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_litespeed-cache_show-lite-speed-status",
    "title": "Show LiteSpeed Cache status",
    "annotations": {
      "title": "Show LiteSpeed Cache status",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Show the LiteSpeed Cache status for the specified WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/litespeed-cache/status",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_login_create-links",
    "title": "Create login links",
    "annotations": {
      "title": "Create login links",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create temporary auto-login links for the specified WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/login/links",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_maintenance_show-status",
    "title": "Show maintenance status",
    "annotations": {
      "title": "Show maintenance status",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Show the maintenance mode status for the specified WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/maintenance/status",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_maintenance_toggle",
    "title": "Toggle maintenance mode",
    "annotations": {
      "title": "Toggle maintenance mode",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Enable or disable maintenance mode for the specified WordPress installation,\nbased on the `enabled` flag.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: the 202 response means the change is queued, not\nfinished, and returns a `job_id`. Poll `Get job status` with it every few seconds\nuntil `status` is `succeeded`, or `failed` with the reason in `error.message`.\n\nReturns 409 with a `job_id` while a maintenance mode change of the same installation\nis already queued or running. Poll that job until it finishes, then retry the request.",
    "method": "PATCH",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/maintenance/toggle",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "enabled": {
          "type": "boolean",
          "description": "Enable (true) or disable (false) maintenance mode for the WordPress installation."
        }
      },
      "required": [
        "username",
        "software",
        "enabled"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "enabled"
    ]
  },
  {
    "name": "wordpress_object-cache_show-memcached-status",
    "title": "Show Memcached object cache status",
    "annotations": {
      "title": "Show Memcached object cache status",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Show the Memcached object cache status for the specified WordPress\ninstallation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/memcached/status",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_plugins_deactivate",
    "title": "Deactivate WordPress plugin",
    "annotations": {
      "title": "Deactivate WordPress plugin",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Deactivate an installed plugin on a WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: a successful response only means the\ndeactivation job has been queued.",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/plugins/deactivate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "plugin": {
          "type": "string",
          "description": "Slug of the installed plugin to deactivate.",
          "minLength": 1,
          "maxLength": 255
        }
      },
      "required": [
        "username",
        "software",
        "plugin"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "plugin"
    ]
  },
  {
    "name": "wordpress_plugins_list",
    "title": "List available WordPress plugins",
    "annotations": {
      "title": "List available WordPress plugins",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List plugins recommended for installation on a WordPress installation that are\nnot yet installed.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nTo list the plugins already installed, use\n`wordpress_plugins_list-installed`.",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/plugins/available",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_plugins_list-installed",
    "title": "List installed WordPress plugins",
    "annotations": {
      "title": "List installed WordPress plugins",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List plugins installed on a WordPress installation, including their status,\navailable updates and known vulnerabilities.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/plugins",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "category": {
          "type": "string",
          "description": "Filter installed plugins by category.",
          "enum": [
            "cache"
          ]
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_plugins_search",
    "title": "Search WordPress plugins",
    "annotations": {
      "title": "Search WordPress plugins",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Search the WordPress.org plugin directory for plugins available to install.\n\nUse the returned `slug` values with\n`wordpress_plugins_install`.",
    "method": "GET",
    "path": "/api/hosting/v1/wordpress/plugins",
    "inputSchema": {
      "type": "object",
      "properties": {
        "search": {
          "type": "string",
          "description": "Search term to match against plugin names. Minimum 3 characters.",
          "minLength": 3
        }
      },
      "required": [
        "search"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_plugins_list-suggested",
    "title": "List suggested WordPress plugins",
    "annotations": {
      "title": "List suggested WordPress plugins",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List curated plugin suggestions grouped by website type.\n\nUse the returned `slug` values with\n`wordpress_plugins_install`.",
    "method": "GET",
    "path": "/api/hosting/v1/wordpress/plugins/suggested",
    "inputSchema": {
      "type": "object",
      "properties": {
        "order_id": {
          "type": "integer",
          "description": "Optionally scope suggestions to a specific order."
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_plugins_check-if-woo-commerce-is-installed",
    "title": "Check if WooCommerce is installed",
    "annotations": {
      "title": "Check if WooCommerce is installed",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Check whether WooCommerce is installed on any WordPress installation of a\ndomain. Optionally filter by domain to scope the check.",
    "method": "GET",
    "path": "/api/hosting/v1/wordpress/plugins/is-woocommerce-installed",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Filter by domain name (case-insensitive substring match)"
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_plugins_update",
    "title": "Update WordPress plugins",
    "annotations": {
      "title": "Update WordPress plugins",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Update one or more installed plugins to their latest version on a WordPress\ninstallation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: a successful response only means the update job\nhas been queued.",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/plugins/update",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "plugins": {
          "type": "array",
          "description": "Slugs of the installed plugins to update to their latest version.",
          "minItems": 1,
          "maxItems": 20,
          "items": {
            "type": "string",
            "description": "Plugin slug"
          }
        }
      },
      "required": [
        "username",
        "software",
        "plugins"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "plugins"
    ]
  },
  {
    "name": "wordpress_themes_activate",
    "title": "Activate WordPress theme",
    "annotations": {
      "title": "Activate WordPress theme",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Activate an installed theme on a WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: a successful response only means the activation\njob has been queued.",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/themes/activate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "theme": {
          "type": "string",
          "description": "Slug of the installed theme to activate.",
          "minLength": 1,
          "maxLength": 50
        }
      },
      "required": [
        "username",
        "software",
        "theme"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "theme"
    ]
  },
  {
    "name": "wordpress_themes_install",
    "title": "Install WordPress theme",
    "annotations": {
      "title": "Install WordPress theme",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Install a theme on an existing WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id`\nfield).\n\nWhen the theme is one of the Hostinger themes (hostinger-blog,\nhostinger-affiliate-theme, hostinger-ai-theme), the optional `palette`,\n`layout`, and `font` fields are forwarded to the custom installer (defaults:\npalette1, layout1, default). For any other theme they are ignored.\n\nThis operation is asynchronous: a successful response only means the install\njob has been queued, not that the theme is ready.",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/themes/install",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "theme": {
          "type": "string",
          "description": "Slug of the theme to install. Hostinger theme slugs (hostinger-blog, hostinger-affiliate-theme, hostinger-ai-theme) trigger the custom installer and forward the optional palette/layout/font fields; any other WordPress theme slug uses the standard installer and ignores those fields.",
          "minLength": 1,
          "maxLength": 50
        },
        "palette": {
          "type": "string",
          "description": "Palette identifier. Only applied when the theme is a Hostinger theme; the default is used when omitted.",
          "minLength": 1,
          "maxLength": 50
        },
        "layout": {
          "type": "string",
          "description": "Layout identifier. Only applied when the theme is a Hostinger theme; the default is used when omitted.",
          "minLength": 1,
          "maxLength": 50
        },
        "font": {
          "type": "string",
          "description": "Font identifier. Only applied when the theme is a Hostinger theme; the default is used when omitted.",
          "enum": [
            "professional",
            "modern",
            "elegant",
            "creative",
            "dynamic",
            "default"
          ]
        }
      },
      "required": [
        "username",
        "software",
        "theme"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "theme",
      "palette",
      "layout",
      "font"
    ]
  },
  {
    "name": "wordpress_themes_list-installed",
    "title": "List installed WordPress themes",
    "annotations": {
      "title": "List installed WordPress themes",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List themes installed on a WordPress installation, including their status,\navailable updates and known vulnerabilities.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).",
    "method": "GET",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/themes",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_themes_list",
    "title": "List WordPress themes",
    "annotations": {
      "title": "List WordPress themes",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List WordPress themes available to install.\n\nUse the returned `slug` values with\n`wordpress_themes_install`.\n\nTo list the themes already installed on a WordPress installation, use\n`wordpress_themes_list-installed`.",
    "method": "GET",
    "path": "/api/hosting/v1/wordpress/themes",
    "inputSchema": {
      "type": "object",
      "properties": {
        "order_id": {
          "type": "integer",
          "description": "Optionally scope themes to a specific order."
        },
        "search": {
          "type": "string",
          "description": "Search term to match against theme names."
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress"
  },
  {
    "name": "wordpress_themes_update",
    "title": "Update WordPress themes",
    "annotations": {
      "title": "Update WordPress themes",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Update one or more installed themes to their latest version on a WordPress\ninstallation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: a successful response only means the update job\nhas been queued.",
    "method": "POST",
    "path": "/api/hosting/v1/accounts/{username}/wordpress/{software}/themes/update",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "themes": {
          "type": "array",
          "description": "Slugs of the installed themes to update to their latest version.",
          "minItems": 1,
          "maxItems": 20,
          "items": {
            "type": "string",
            "description": "Theme slug"
          }
        }
      },
      "required": [
        "username",
        "software",
        "themes"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "themes"
    ]
  },
  {
    "name": "wordpress_installations_delete",
    "title": "Delete WordPress installation",
    "annotations": {
      "title": "Delete WordPress installation",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete the specified WordPress installation, with optional file and database\nremoval. This removes all associated components including plugins, themes,\nstaging websites and any other related data.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: the 202 response means the deletion is queued, not\nfinished, and returns a `job_id`. Poll `Get job status` with it every few seconds\nuntil `status` is `succeeded`, or `failed` with the reason in `error.message`.\n\nReturns 409 with a `job_id` while a deletion of the same installation is already\nqueued or running. Poll that job until it finishes, then retry the request.\n\nThe deletion job fails if another change to the installation, such as a core\nupdate, is still running. Wait for that job to finish, then retry the deletion.",
    "method": "DELETE",
    "path": "/api/hosting/v2/accounts/{username}/wordpress/{software}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "delete_files": {
          "type": "boolean",
          "description": "Delete installation files from disk."
        },
        "delete_database": {
          "type": "boolean",
          "description": "Delete the installation database."
        }
      },
      "required": [
        "username",
        "software"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "delete_files",
      "delete_database"
    ]
  },
  {
    "name": "wordpress_object-cache_toggle-memcached",
    "title": "Toggle Memcached object cache",
    "annotations": {
      "title": "Toggle Memcached object cache",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Activate or deactivate the Memcached object cache for the specified WordPress\ninstallation, based on the `enabled` flag.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: the 202 response means the change is queued, not\nfinished, and returns a `job_id`. Poll `Get job status` with it every few seconds\nuntil `status` is `succeeded`, or `failed` with the reason in `error.message`.\n\nReturns 409 with a `job_id` while a Memcached change of the same installation is\nalready queued or running. Poll that job until it finishes, then retry the\nrequest.",
    "method": "PATCH",
    "path": "/api/hosting/v2/accounts/{username}/wordpress/{software}/memcached/toggle",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "enabled": {
          "type": "boolean",
          "description": "Activate (true) or deactivate (false) the Memcached object cache for the WordPress installation."
        }
      },
      "required": [
        "username",
        "software",
        "enabled"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "enabled"
    ]
  },
  {
    "name": "wordpress_plugins_activate",
    "title": "Activate WordPress plugin",
    "annotations": {
      "title": "Activate WordPress plugin",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Activate an installed plugin on a WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: the 202 response means the activation is queued,\nnot finished, and returns a `job_id`. Poll `Get job status` with it every few\nseconds until `status` is `succeeded`, or `failed` with the reason in\n`error.message`.\n\nReturns 409 with a `job_id` while an activation of the same plugin on the same\ninstallation is already queued or running. Poll that job until it finishes, then\nretry the request.",
    "method": "POST",
    "path": "/api/hosting/v2/accounts/{username}/wordpress/{software}/plugins/activate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "plugin": {
          "type": "string",
          "description": "Slug of the installed plugin to activate.",
          "minLength": 1,
          "maxLength": 255
        }
      },
      "required": [
        "username",
        "software",
        "plugin"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "plugin"
    ]
  },
  {
    "name": "wordpress_plugins_deploy",
    "title": "Deploy WordPress plugin",
    "annotations": {
      "title": "Deploy WordPress plugin",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Deploy a WordPress plugin from an already uploaded directory.\n\nThis endpoint allows you to deploy a WordPress plugin that has been uploaded to the website's directory.\nThe plugin will be activated and made available in the WordPress admin panel.\n\nThis operation is asynchronous: the 202 response means the deploy is queued, not\nfinished, and returns a `job_id`. Poll `Get job status` with it every few seconds\nuntil `status` is `succeeded`, or `failed` with the reason in `error.message`.\n\nReturns 409 with a `job_id` while a deploy of the same plugin to the same website\nis already queued or running. Poll that job until it finishes, then retry the\nrequest.",
    "method": "POST",
    "path": "/api/hosting/v2/accounts/{username}/websites/{domain}/wordpress/plugins/deploy",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "slug": {
          "type": "string",
          "description": "Slug of the plugin"
        },
        "plugin_path": {
          "type": "string",
          "description": "Relative path to the plugin directory from wp-content/plugins"
        }
      },
      "required": [
        "username",
        "domain",
        "slug",
        "plugin_path"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "slug",
      "plugin_path"
    ]
  },
  {
    "name": "wordpress_plugins_install",
    "title": "Install WordPress plugins",
    "annotations": {
      "title": "Install WordPress plugins",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Install one or more plugins on an existing WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id`\nfield). Use `wordpress_plugins_search` to discover the plugin\nslugs available for installation.\n\nThis operation is asynchronous: the 202 response means the install is queued,\nnot finished, and returns a `job_id`. Poll `Get job status` with it every few\nseconds until `status` is `succeeded`, or `failed` with the reason in\n`error.message`.\n\nReturns 409 with a `job_id` while an install of the same set of plugins on the\nsame installation is already queued or running. Poll that job until it finishes,\nthen retry the request.",
    "method": "POST",
    "path": "/api/hosting/v2/accounts/{username}/wordpress/{software}/plugins/install",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "plugins": {
          "type": "array",
          "description": "Plugin slugs to install. Use `wordpress_plugins_search` to discover available slugs.",
          "minItems": 1,
          "maxItems": 20,
          "items": {
            "type": "string",
            "description": "Plugin slug"
          }
        }
      },
      "required": [
        "username",
        "software",
        "plugins"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "plugins"
    ]
  },
  {
    "name": "wordpress_plugins_uninstall",
    "title": "Uninstall WordPress plugins",
    "annotations": {
      "title": "Uninstall WordPress plugins",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Uninstall one or more plugins from a WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: the 202 response means the uninstall is queued,\nnot finished, and returns a `job_id`. Poll `Get job status` with it every few\nseconds until `status` is `succeeded`, or `failed` with the reason in\n`error.message`.\n\nReturns 409 with a `job_id` while an uninstall of the same set of plugins on the\nsame installation is already queued or running. Poll that job until it finishes,\nthen retry the request.",
    "method": "POST",
    "path": "/api/hosting/v2/accounts/{username}/wordpress/{software}/plugins/uninstall",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "plugins": {
          "type": "array",
          "description": "Slugs of the installed plugins to uninstall.",
          "minItems": 1,
          "maxItems": 20,
          "items": {
            "type": "string",
            "description": "Plugin slug"
          }
        }
      },
      "required": [
        "username",
        "software",
        "plugins"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "plugins"
    ]
  },
  {
    "name": "wordpress_plugins_update-hostinger",
    "title": "Update Hostinger WordPress plugin",
    "annotations": {
      "title": "Update Hostinger WordPress plugin",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Update a Hostinger plugin to its latest version on a WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: the 202 response means the update is queued, not\nfinished, and returns a `job_id`. Poll `Get job status` with it every few seconds\nuntil `status` is `succeeded`, or `failed` with the reason in `error.message`.\n\nReturns 409 with a `job_id` while an update of the same plugin on the same\ninstallation is already queued or running. Poll that job until it finishes, then\nretry the request.",
    "method": "POST",
    "path": "/api/hosting/v2/accounts/{username}/wordpress/{software}/plugins/hostinger/update",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "slug": {
          "type": "string",
          "description": "Slug of the Hostinger plugin to update to its latest version.",
          "enum": [
            "hostinger",
            "hostinger-ai-assistant",
            "hostinger-affiliate-plugin",
            "hostinger-easy-onboarding",
            "hostinger-reach"
          ]
        }
      },
      "required": [
        "username",
        "software",
        "slug"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "slug"
    ]
  },
  {
    "name": "wordpress_themes_deploy",
    "title": "Deploy WordPress theme",
    "annotations": {
      "title": "Deploy WordPress theme",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Deploy a WordPress theme from an already uploaded directory.\n\nThis endpoint allows you to deploy a WordPress theme that has been uploaded to the website's directory.\nThe theme can be optionally activated after deployment.\n\nThis operation is asynchronous: the 202 response means the deploy is queued, not\nfinished, and returns a `job_id`. Poll `Get job status` with it every few seconds\nuntil `status` is `succeeded`, or `failed` with the reason in `error.message`.\n\nReturns 409 with a `job_id` while a deploy of the same theme to the same website\nis already queued or running. Poll that job until it finishes, then retry the\nrequest.",
    "method": "POST",
    "path": "/api/hosting/v2/accounts/{username}/websites/{domain}/wordpress/themes/deploy",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "slug": {
          "type": "string",
          "description": "Slug of the theme"
        },
        "theme_path": {
          "type": "string",
          "description": "Relative path to the theme directory from wp-content/themes"
        },
        "is_activated": {
          "type": "boolean",
          "description": "Whether to activate the theme after deployment"
        }
      },
      "required": [
        "username",
        "domain",
        "slug",
        "theme_path"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "slug",
      "theme_path",
      "is_activated"
    ]
  },
  {
    "name": "wordpress_themes_uninstall",
    "title": "Uninstall WordPress themes",
    "annotations": {
      "title": "Uninstall WordPress themes",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Uninstall one or more themes from a WordPress installation.\n\nProvide the WordPress installation (software) identifier in the path. It can\nbe obtained from `wordpress_installations_list` (the `id` field).\n\nThis operation is asynchronous: the 202 response means the uninstall is queued,\nnot finished, and returns a `job_id`. Poll `Get job status` with it every few\nseconds until `status` is `succeeded`, or `failed` with the reason in\n`error.message`.\n\nReturns 409 with a `job_id` while an uninstall of the same set of themes on the\nsame installation is already queued or running. Poll that job until it finishes,\nthen retry the request.",
    "method": "POST",
    "path": "/api/hosting/v2/accounts/{username}/wordpress/{software}/themes/uninstall",
    "inputSchema": {
      "type": "object",
      "properties": {
        "username": {
          "type": "string",
          "description": "Hosting account username, for example `u123456789`. Returned as `username` by\n`hosting_websites_list` (null for a website that is not on a hosting account) and by\n`wordpress_installations_list`."
        },
        "software": {
          "type": "string",
          "description": "WordPress installation (software) identifier",
          "pattern": "^[0-9]+$"
        },
        "themes": {
          "type": "array",
          "description": "Slugs of the installed themes to uninstall.",
          "minItems": 1,
          "maxItems": 20,
          "items": {
            "type": "string",
            "description": "Theme slug"
          }
        }
      },
      "required": [
        "username",
        "software",
        "themes"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "wordpress",
    "bodyParameters": [
      "themes"
    ]
  }
];
export default tools;
