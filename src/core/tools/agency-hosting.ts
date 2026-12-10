// Auto-generated tool list for group: agency-hosting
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
    "name": "agency-hosting_deploy-node-static-website",
    "title": "Deploy node-static website",
    "annotations": {
      "title": "Deploy node-static website",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "topic": "agency-hosting",
    "description": "Deploy a node-static Agency Plan (h5g) website from an archive file. WARNING: this overwrites the website's existing contents and cannot be undone — always confirm with the user before proceeding. Use this for Agency Plan websites of type node-static (a Node.js-built static site that requires a build step or a plain simple static site). The tool resolves the website from its domain, uploads the archive to the website's file browser over TUS, and triggers the build-assets process which builds the site and deploys the result to public_html. This operation is synchronous: the build and deployment complete before the tool returns, so the website is live as soon as the tool finishes successfully — there is no separate asynchronous build to wait for or poll. Upload credentials are generated and used internally — do not call a separate upload-url endpoint or upload the archive yourself, this tool does it end-to-end. For plain PHP applications that should be extracted as-is, use agency-hosting_deploy-php-application instead. The website UID is automatically resolved from the domain.",
    "method": "",
    "path": "",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name of the Agency Plan website (e.g., example.com)"
        },
        "archivePath": {
          "type": "string",
          "description": "Absolute or relative path to the website archive file. Supported formats: zip, tar, tar.gz, tgz. The archive must contain the application source files. If user provides a directory path, create an archive from it before proceeding using EXACTLY this naming pattern: directoryname_YYYYMMDD_HHMMSS.zip (e.g., mywebsite_20250115_143022.zip)"
        },
        "removeArchive": {
          "type": "boolean",
          "description": "Whether to remove the local archive file after successful deployment (default: false)"
        }
      },
      "required": [
        "domain",
        "archivePath"
      ]
    },
    "security": [],
    "custom": true,
    "templateFile": "deploy-node-static.template.js",
    "templateFileTS": "deploy-node-static.template.ts",
    "handlerMethod": "handleNodeStaticDeploy",
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_deploy-php-application",
    "title": "Deploy PHP application",
    "annotations": {
      "title": "Deploy PHP application",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "topic": "agency-hosting",
    "description": "Deploy a PHP (or other non-build) Agency Plan (h5g) website from an archive file. WARNING: this overwrites the website's existing contents and cannot be undone — always confirm with the user before proceeding. Use this for Agency Plan websites where the archive contents should be extracted and served as-is with no build step (e.g., PHP applications). The tool resolves the website from its domain, uploads the archive to the website's file browser over TUS, and triggers the import-archive process which overwrites the website contents with the archive contents. This operation is synchronous: the archive is extracted and deployed before the tool returns, so the website is live as soon as the tool finishes successfully — there is no separate asynchronous build to wait for or poll. Upload credentials are generated and used internally — do not call a separate upload-url endpoint or upload the archive yourself, this tool does it end-to-end. For node-static websites that require a build step, use agency-hosting_deploy-node-static-website instead. The website UID is automatically resolved from the domain.",
    "method": "",
    "path": "",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name of the Agency Plan website (e.g., example.com)"
        },
        "archivePath": {
          "type": "string",
          "description": "Absolute or relative path to the website archive file. Supported formats: zip, tar, tar.gz, tgz. If user provides a directory path, create an archive from it before proceeding using EXACTLY this naming pattern: directoryname_YYYYMMDD_HHMMSS.zip (e.g., mywebsite_20250115_143022.zip)"
        },
        "removeArchive": {
          "type": "boolean",
          "description": "Whether to remove the local archive file after successful deployment (default: false)"
        }
      },
      "required": [
        "domain",
        "archivePath"
      ]
    },
    "security": [],
    "custom": true,
    "templateFile": "deploy-php-app.template.js",
    "templateFileTS": "deploy-php-app.template.ts",
    "handlerMethod": "handlePhpAppDeploy",
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_datacenters_list",
    "title": "List available datacenters",
    "annotations": {
      "title": "List available datacenters",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Lists the datacenters available for provisioning a new website on the given Agency Plan\nhosting order.\n\nEach datacenter includes a `pinger_url` you can ping from the client to measure round-trip\nlatency; comparing the results across datacenters lets you pick the nearest one (lowest\nping) before choosing its `code` as the `datacenter_code` when creating a website setup.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/orders/{order_id}/datacenters",
    "inputSchema": {
      "type": "object",
      "properties": {
        "order_id": {
          "type": "integer",
          "description": "Agency Plan order ID"
        }
      },
      "required": [
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_domains_change-website",
    "title": "Change website domain",
    "annotations": {
      "title": "Change website domain",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Changes the primary domain for an Agency Plan website.\n\nProvide the current domain in the path and the new domain in the request body.\nSet domain to null to revert to the temporary domain.",
    "method": "PUT",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/domains/{from_domain}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "from_domain": {
          "type": "string",
          "description": "Current domain name to change from"
        },
        "domain": {
          "type": "string",
          "description": "New domain to assign to the website. Set to null to revert to the temporary domain."
        }
      },
      "required": [
        "website_uid",
        "from_domain",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "domain"
    ]
  },
  {
    "name": "agency-hosting_domains_link-to-website",
    "title": "Link domain to website",
    "annotations": {
      "title": "Link domain to website",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Links a domain to the specified Agency Plan website so it can serve traffic for that domain.",
    "method": "POST",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/domains",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "domain": {
          "type": "string",
          "description": "Fully qualified domain name to link to the website"
        }
      },
      "required": [
        "website_uid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "domain"
    ]
  },
  {
    "name": "agency-hosting_domains_list",
    "title": "List domains",
    "annotations": {
      "title": "List domains",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns a paginated list of domains associated with Agency Plan websites accessible to the authenticated client.\n\nUse the website_uuids filter to narrow results to specific websites.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/domains",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "type": "integer",
          "description": "Page number"
        },
        "per_page": {
          "type": "integer",
          "description": "Number of items per page",
          "maximum": 100
        },
        "website_uuids": {
          "type": "array",
          "description": "Filter by website UIDs",
          "items": {
            "type": "string",
            "description": "website_uuids parameter"
          }
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_domains_unlink-from-website",
    "title": "Unlink domain from website",
    "annotations": {
      "title": "Unlink domain from website",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Unlinks a domain from the specified Agency Plan website.\n\nThe website stops serving traffic on this domain immediately.\n\nWebsite files and database are preserved, and any other linked domains remain accessible.\n\nIf this is the only domain on the website, unlinking leaves the website without an accessible domain.",
    "method": "DELETE",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/domains/{domain}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "domain": {
          "type": "string",
          "description": "Domain name"
        }
      },
      "required": [
        "website_uid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_files_generate-upload-url",
    "title": "Generate upload URL",
    "annotations": {
      "title": "Generate upload URL",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Generate a file browser upload URL with authentication credentials for uploading files\nto an Agency Plan website's file storage.\n\nReturns `url`, `auth_key` and `rest_auth_key`. Use these to upload a file to the\nwebsite's file storage via the TUS resumable upload protocol (TUS 1.0.0). Send\n`X-Auth: {auth_key}` and `X-Auth-Rest: {rest_auth_key}` headers on every request below.\n\n1. Create the upload: `POST` to `{url}/{relative_file_path}?override=true` with headers\n   `upload-length: {file size in bytes}` and `upload-offset: 0`. Expect `201 Created`.\n2. Upload the file: send the file bytes to the same location (any TUS 1.0.0 client, or\n   `PATCH` requests with an `upload-offset` header tracking progress) until complete.\n\n`relative_file_path` is the destination path inside the website's file storage, e.g.\n`app.zip`.\n\nInstead of a TUS client, plain `curl` also works:\n```\nFILE=app.zip\nSIZE=$(stat -f%z \"$FILE\")   # stat -c%s on Linux\n\ncurl -i -X POST \"{url}/${FILE}?override=true\" \\\n  -H \"X-Auth: {auth_key}\" \\\n  -H \"X-Auth-Rest: {rest_auth_key}\" \\\n  -H \"Tus-Resumable: 1.0.0\" \\\n  -H \"Upload-Length: ${SIZE}\" \\\n  -H \"Upload-Offset: 0\"\n# -> 201 Created\n\ncurl -i -X PATCH \"{url}/${FILE}?override=true\" \\\n  -H \"X-Auth: {auth_key}\" \\\n  -H \"X-Auth-Rest: {rest_auth_key}\" \\\n  -H \"Tus-Resumable: 1.0.0\" \\\n  -H \"Content-Type: application/offset+octet-stream\" \\\n  -H \"Upload-Offset: 0\" \\\n  --data-binary \"@${FILE}\"\n# -> 204 No Content, Upload-Offset response header equals SIZE when done\n```",
    "method": "POST",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/files/upload-urls",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_files_import-website-from-archive",
    "title": "Import website from archive",
    "annotations": {
      "title": "Import website from archive",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Imports an Agency Plan website from an already-uploaded archive.\n\nUpload the archive to the website's root directory via file browser first, then provide its\nfilename in this request. Website contents are overwritten by the archive contents. Supported\narchive types: .zip, .tar, .tar.gz, .tgz.",
    "method": "POST",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/files/import-archive",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "archive_name": {
          "type": "string",
          "description": "Archive filename (e.g., archive.zip). The file must already be uploaded to the website's .h5g/ directory."
        }
      },
      "required": [
        "website_uid",
        "archive_name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "archive_name"
    ]
  },
  {
    "name": "agency-hosting_metrics_list-plan-order-disk-usage",
    "title": "List Agency Plan order disk usage metrics",
    "annotations": {
      "title": "List Agency Plan order disk usage metrics",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns aggregated disk and inode usage for the Agency Plan order over the\nselected time frame, plus the plan quotas. Figures cover the whole order\naccount. Values may be up to one hour stale. CPU, memory, and process usage\nare on the resource-usage-metrics endpoint.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/orders/{order_id}/disk-usage-metrics",
    "inputSchema": {
      "type": "object",
      "properties": {
        "order_id": {
          "type": "integer",
          "description": "Agency Plan order ID"
        },
        "time_frame_days": {
          "type": "integer",
          "description": "Length of the window in days, ending now. Bucket size grows with the window.",
          "enum": [
            1,
            7,
            14,
            30
          ]
        }
      },
      "required": [
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_orders_list",
    "title": "List orders",
    "annotations": {
      "title": "List orders",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns a paginated list of Agency Plan orders accessible to the authenticated client.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/orders",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "type": "integer",
          "description": "Page number"
        },
        "per_page": {
          "type": "integer",
          "description": "Number of items per page",
          "maximum": 100
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_metrics_list-order-resource-usage",
    "title": "List order resource usage metrics",
    "annotations": {
      "title": "List order resource usage metrics",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns aggregated CPU, memory, and process usage for the Agency Plan order\nover the selected time frame, plus the plan quotas and a per-website\nbreakdown. Each website is identified by uid. Suspended and deleted websites\nare excluded from both the order totals and the per-website breakdown.\nValues may be up to one hour stale. Disk and inode usage are on the\ndisk-usage-metrics endpoint.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/orders/{order_id}/resource-usage-metrics",
    "inputSchema": {
      "type": "object",
      "properties": {
        "order_id": {
          "type": "integer",
          "description": "Agency Plan order ID"
        },
        "time_frame_hours": {
          "type": "integer",
          "description": "Length of the window in hours, ending now. Bucket size grows with the window.",
          "enum": [
            1,
            24,
            168,
            336,
            720
          ]
        }
      },
      "required": [
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_php_list-extensions-for-website",
    "title": "List PHP extensions for a website",
    "annotations": {
      "title": "List PHP extensions for a website",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Lists every PHP extension available to an Agency Plan website and whether it is currently enabled.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/php-settings/extensions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_php_replace-website-extensions",
    "title": "Replace website PHP extensions",
    "annotations": {
      "title": "Replace website PHP extensions",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Replaces the set of PHP extensions enabled on an Agency Plan website with the ones provided. Any toggleable extension not in the request is disabled, so call the extensions endpoint first and send the full desired set. Extensions compiled into PHP, reported with the \"built-in\" state, are always active and are unaffected.",
    "method": "PUT",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/php-settings/extensions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "extensions": {
          "type": "array",
          "description": "Extension names, exactly as returned by the extensions endpoint.",
          "maxItems": 500,
          "items": {
            "type": "string",
            "description": "extensions parameter"
          }
        }
      },
      "required": [
        "website_uid",
        "extensions"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "extensions"
    ]
  },
  {
    "name": "agency-hosting_php_list-options-for-website",
    "title": "List PHP options for a website",
    "annotations": {
      "title": "List PHP options for a website",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Lists the php.ini directives that can be configured for an Agency Plan website, each with its default, the value currently in effect, and the values it accepts.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/php-settings/options",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_php_replace-website-options",
    "title": "Replace website PHP options",
    "annotations": {
      "title": "Replace website PHP options",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Replaces the custom php.ini values on an Agency Plan website with the ones provided. Any option not in the request is reset to its default, so call the options endpoint first and send the full desired set. Sending an empty array resets every option to its default.",
    "method": "PUT",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/php-settings/options",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "options": {
          "type": "array",
          "description": "Option names and values. Each name must be one of the options returned by the options endpoint, and each value must satisfy that option's allowed_values when it declares them.",
          "maxItems": 500,
          "items": {
            "type": "object",
            "description": "options parameter",
            "properties": {
              "name": {
                "type": "string",
                "description": "php.ini directive name."
              },
              "value": {
                "type": "string",
                "description": "Value to apply."
              }
            },
            "required": [
              "name",
              "value"
            ]
          }
        }
      },
      "required": [
        "website_uid",
        "options"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "options"
    ]
  },
  {
    "name": "agency-hosting_php_list-versions-for-order",
    "title": "List available PHP versions for an order",
    "annotations": {
      "title": "List available PHP versions for an order",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Lists the PHP versions available to websites created under an Agency Plan order, determined by the server the order is hosted on. Use this before creating a website; for a website that already exists, call the website-scoped versions endpoint instead.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/orders/{order_id}/websites/php-settings/versions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "order_id": {
          "type": "integer",
          "description": "Agency Plan order ID"
        }
      },
      "required": [
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_php_list-versions-for-website",
    "title": "List available PHP versions for a website",
    "annotations": {
      "title": "List available PHP versions for a website",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Lists the PHP versions an Agency Plan website can be switched to. The version the website is currently running is returned as settings.php.version by the website details endpoint.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/php-settings/versions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_php_update-website-version",
    "title": "Update website PHP version",
    "annotations": {
      "title": "Update website PHP version",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Switches an Agency Plan website to a different PHP version. Call the available versions endpoint first to see which versions can be selected. The website restarts on the new version, so requests served during the switch may fail and code that is incompatible with the target version will break.",
    "method": "PATCH",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/php-settings/version",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "version": {
          "type": "string",
          "description": "PHP version to switch the website to, as major.minor. Must be one of the versions returned by the available versions endpoint."
        }
      },
      "required": [
        "website_uid",
        "version"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "version"
    ]
  },
  {
    "name": "agency-hosting_website-setups_create",
    "title": "Create a new website",
    "annotations": {
      "title": "Create a new website",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Provisions a new website on one of your Agency Plan hosting orders.\n\nChoose the datacenter, stack (`flavor`), and PHP version for the site. Optionally attach\nyour own `domain` — omit it, set it to `null`, or leave it unavailable and a free\n`*.hostingersite.com` subdomain is generated instead — and/or install WordPress by\nsupplying the `wordpress` details (admin account, site title, and language).\n\nCommon setups:\n- **Plain PHP site**: `flavor` set to `php-fpm`, with `settings.php.version`; omit\n  `wordpress` and `type`.\n- **WordPress site**: `flavor` set to the desired WordPress version (e.g. `wp-7.0`), plus\n  the `wordpress` block (admin account, title, language).\n- **Static/Node.js frontend app**: `flavor` set to `php-fpm` and `type` set to\n  `node-static`.\n\nProvisioning runs in the background, so the response returns immediately with a setup UUID\nthat identifies the job. The new website becomes reachable once provisioning finishes.",
    "method": "POST",
    "path": "/api/agency-hosting/v1/orders/{order_id}/websites/setups",
    "inputSchema": {
      "type": "object",
      "properties": {
        "order_id": {
          "type": "integer",
          "description": "Agency Plan order ID"
        },
        "datacenter_code": {
          "type": "string",
          "description": "Datacenter code where the website should be provisioned. Available codes depend on live capacity and are not a fixed set."
        },
        "flavor": {
          "type": "string",
          "description": "Setup flavor: a specific WordPress version in the format `wp-<major>.<minor>` or `wp-<major>.<minor>.<patch>` (e.g. `wp-6.8.2`), or `php-fpm` for a plain PHP stack. Generic versions like `wp-latest` are not allowed.",
          "pattern": "^(wp-[0-9]+(\\.[0-9]+){1,2}|php-fpm)$"
        },
        "settings": {
          "type": "object",
          "description": "Website settings",
          "properties": {
            "php": {
              "type": "object",
              "description": "php parameter",
              "properties": {
                "version": {
                  "type": "string",
                  "description": "PHP version"
                }
              },
              "required": [
                "version"
              ]
            }
          },
          "required": [
            "php"
          ]
        },
        "domain": {
          "type": "string",
          "description": "Primary domain to attach to the website. Omit or set to null to get a free auto-generated *.hostingersite.com subdomain instead."
        },
        "type": {
          "type": "string",
          "description": "Website type",
          "enum": [
            "node-static"
          ]
        },
        "wordpress": {
          "type": "object",
          "description": "WordPress installation options",
          "properties": {
            "language": {
              "type": "string",
              "description": "language parameter"
            },
            "title": {
              "type": "string",
              "description": "title parameter"
            },
            "admin": {
              "type": "object",
              "description": "admin parameter",
              "properties": {
                "user": {
                  "type": "string",
                  "description": "user parameter"
                },
                "password": {
                  "type": "string",
                  "description": "password parameter"
                },
                "email": {
                  "type": "string",
                  "description": "email parameter"
                }
              },
              "required": [
                "user",
                "password",
                "email"
              ]
            }
          },
          "required": [
            "language",
            "title",
            "admin"
          ]
        }
      },
      "required": [
        "order_id",
        "datacenter_code",
        "flavor",
        "settings"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "datacenter_code",
      "flavor",
      "settings",
      "domain",
      "type",
      "wordpress"
    ]
  },
  {
    "name": "agency-hosting_website-setups_status",
    "title": "Get website setup status",
    "annotations": {
      "title": "Get website setup status",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns the current status of an Agency Plan website setup started via the setups\nendpoint.\n\nPoll this endpoint using the `setup_uuid` returned from the provisioning request until\n`status` becomes `completed`, at which point `website_uid` identifies the new website.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/orders/{order_id}/websites/setups/{setup_uuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "order_id": {
          "type": "integer",
          "description": "Agency Plan order ID"
        },
        "setup_uuid": {
          "type": "string",
          "description": "Website setup UUID",
          "format": "uuid"
        }
      },
      "required": [
        "order_id",
        "setup_uuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_ssl_reinstall-website",
    "title": "Reinstall website SSL",
    "annotations": {
      "title": "Reinstall website SSL",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Replaces the Let's Encrypt certificate of the domain: the current platform certificate, when\none is recorded, is revoked and removed, then a new setup starts in the background. Returns at\nonce; `Get website SSL status` reports `installing` while it runs, then `active` or `failed`.\n\nReturns 422 for free subdomains, when a certificate process is recorded for the domain (a\nfailed setup counts until it is cleaned up), or when the domain hit its limit of three setups\nper seven days. Returns 429 when the same domain was requested less than a minute ago, and 403\nwhen the website is suspended or locked, and 404 when the website or the domain does not exist.",
    "method": "POST",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/domains/{domain}/ssl/reinstall",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "domain": {
          "type": "string",
          "description": "Domain name"
        }
      },
      "required": [
        "website_uid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_ssl_install-website",
    "title": "Install website SSL",
    "annotations": {
      "title": "Install website SSL",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Starts a Let's Encrypt certificate setup for the domain and returns at once; the setup runs in\nthe background. `Get website SSL status` reports `installing` while it runs, then `active` or\n`failed`; the `ssl_setup` entry of `List website processes` shows the same progress.\n\nReturns 422 when the domain already has a platform certificate that is not expired, when a\ncertificate process is recorded for the domain (a failed setup counts until it is cleaned up),\nor when the domain hit its limit of three setups per seven days. Returns 429 when the same\ndomain was requested less than a minute ago, 403 when the website is suspended or locked, and\n404 when the website or the domain does not exist.",
    "method": "POST",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/domains/{domain}/ssl/setup",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "domain": {
          "type": "string",
          "description": "Domain name"
        }
      },
      "required": [
        "website_uid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_ssl_website-status",
    "title": "Get website SSL status",
    "annotations": {
      "title": "Get website SSL status",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns the SSL state of one domain of an Agency Plan website: the certificate `status`,\nwhether the certificate was uploaded by the customer, and when it stops being valid.\n\n`installing` means a certificate setup is running or retrying; the `ssl_setup` entry of\n`List website processes` shows the same progress. `active` means a valid certificate is in\nplace: uploaded by the customer, issued by the platform, or a lifetime certificate bought for\nthe domain. `failed` means the last setup gave up and no valid certificate is in place.\n`expired` means the certificate has run out. `not_installed` means the domain has no\ncertificate and no setup process. Returns 404 when the website or the domain does not exist.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/domains/{domain}/ssl/status",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "domain": {
          "type": "string",
          "description": "Domain name"
        }
      },
      "required": [
        "website_uid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_ssl_uninstall-website",
    "title": "Uninstall website SSL",
    "annotations": {
      "title": "Uninstall website SSL",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Removes the platform-issued Let's Encrypt certificate of the domain: the certificate is revoked\nand deleted before the response, so the domain is no longer served with a platform certificate\nuntil a new setup completes. Also succeeds when the domain has no platform certificate to\nremove. Uploaded (custom) certificates are not affected.\n\nReturns 422 when a certificate process is recorded for the domain (a failed setup counts until\nit is cleaned up), 429 when the same domain was requested less than a minute ago, and 403 when\nthe website is suspended or locked, and 404 when the website or the domain does not exist.",
    "method": "DELETE",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/domains/{domain}/ssl",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "domain": {
          "type": "string",
          "description": "Domain name"
        }
      },
      "required": [
        "website_uid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_websites_build-nodejs-assets",
    "title": "Build website NodeJS assets",
    "annotations": {
      "title": "Build website NodeJS assets",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Builds and deploys a Node.js application for an Agency Plan website from an already-uploaded archive.\n\nUpload the archive to file browser first, then provide its relative path from document root in this request.\nWebsite contents are overwritten by the build result, which is deployed to public_html.",
    "method": "POST",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/build-assets",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "archive_path": {
          "type": "string",
          "description": "Directory, relative to the website document root, where the uploaded site archive currently lives. Most commonly this is simply `public_html`."
        }
      },
      "required": [
        "website_uid",
        "archive_path"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "archive_path"
    ]
  },
  {
    "name": "agency-hosting_cache_clear-website",
    "title": "Clear website cache",
    "annotations": {
      "title": "Clear website cache",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true
    },
    "description": "Clears cache for all domains associated with an Agency Plan website, including its preview domain.\n\nThis operation clears all cache types for the website.",
    "method": "DELETE",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/cache",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_cron-jobs_list-website",
    "title": "List website cron jobs",
    "annotations": {
      "title": "List website cron jobs",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns a paginated list of cron jobs configured for an Agency Plan website.\n\nEach entry includes the schedule expression and the command executed on that schedule.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/cron-jobs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        },
        "per_page": {
          "type": "integer",
          "description": "Number of items per page",
          "maximum": 100
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_cron-jobs_create-website",
    "title": "Create website cron job",
    "annotations": {
      "title": "Create website cron job",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Creates a cron job for an Agency Plan website from a schedule expression and a command.\n\nReturns the created cron job, including its uuid, which is required to delete the cron job.",
    "method": "POST",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/cron-jobs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "time": {
          "type": "string",
          "description": "Cron schedule expression (standard 5-field crontab syntax)."
        },
        "command": {
          "type": "string",
          "description": "Command to run on the schedule. Must not contain pipe (|) or redirection (<, >) characters."
        }
      },
      "required": [
        "website_uid",
        "time",
        "command"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "time",
      "command"
    ]
  },
  {
    "name": "agency-hosting_cron-jobs_delete-website",
    "title": "Delete website cron job",
    "annotations": {
      "title": "Delete website cron job",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Permanently deletes the cron job identified by its uuid from an Agency Plan website.\n\nThe operation is idempotent: deleting a cron job that does not exist succeeds without error.",
    "method": "DELETE",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/cron-jobs/{uuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "uuid": {
          "type": "string",
          "description": "Unique identifier of the cron job as returned by the list cron jobs endpoint.",
          "format": "uuid"
        }
      },
      "required": [
        "website_uid",
        "uuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_databases_list-website",
    "title": "List website databases",
    "annotations": {
      "title": "List website databases",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns a paginated list of MySQL databases created for an Agency Plan website.\n\nEach entry includes the database's non-system users.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/databases",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        },
        "per_page": {
          "type": "integer",
          "description": "Number of items per page",
          "maximum": 100
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_databases_create-website",
    "title": "Create website database",
    "annotations": {
      "title": "Create website database",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Creates a MySQL database with a dedicated user for an Agency Plan website.\n\nThe database name, username, and password must all be provided by the caller.",
    "method": "POST",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/databases",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "database_name": {
          "type": "string",
          "description": "Database name to create (alphanumeric characters).",
          "minLength": 3,
          "maxLength": 30
        },
        "database_user": {
          "type": "string",
          "description": "Database username to create alongside the database (alphanumeric characters).",
          "minLength": 3,
          "maxLength": 12
        },
        "password": {
          "type": "string",
          "description": "Password for the database user (requires mixed case, letters, and numbers).",
          "format": "password",
          "minLength": 8,
          "maxLength": 50
        }
      },
      "required": [
        "website_uid",
        "database_name",
        "database_user",
        "password"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "database_name",
      "database_user",
      "password"
    ]
  },
  {
    "name": "agency-hosting_databases_delete-website",
    "title": "Delete website database",
    "annotations": {
      "title": "Delete website database",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Permanently deletes a MySQL database and all its data from an Agency Plan website, including its users.\n\nThe operation is idempotent: deleting a database that does not exist succeeds without error.",
    "method": "DELETE",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/databases/{database_name}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "database_name": {
          "type": "string",
          "description": "Full database name as returned by the list databases endpoint."
        }
      },
      "required": [
        "website_uid",
        "database_name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_databases_create-website-user",
    "title": "Create website database user",
    "annotations": {
      "title": "Create website database user",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Creates a user for an existing database on an Agency Plan website.\n\nEach database supports a single non-system user; creating a user for a database that already has one fails.",
    "method": "POST",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/databases/{database_name}/users",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "database_name": {
          "type": "string",
          "description": "Full database name as returned by the list databases endpoint."
        },
        "database_user": {
          "type": "string",
          "description": "Database username to create (alphanumeric and underscores).",
          "minLength": 3,
          "maxLength": 12
        },
        "password": {
          "type": "string",
          "description": "Password for the database user (requires mixed case, letters, and numbers).",
          "format": "password",
          "minLength": 8,
          "maxLength": 50
        },
        "host": {
          "type": "string",
          "description": "Host the user connects from (IPv4, IPv6, % wildcard, or localhost). Defaults to localhost.",
          "minLength": 1,
          "maxLength": 40
        }
      },
      "required": [
        "website_uid",
        "database_name",
        "database_user",
        "password"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "database_user",
      "password",
      "host"
    ]
  },
  {
    "name": "agency-hosting_databases_delete-website-user",
    "title": "Delete website database user",
    "annotations": {
      "title": "Delete website database user",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Permanently deletes a database user from an Agency Plan website database, revoking all access it had.\n\nThe operation is idempotent: deleting a user that does not exist succeeds without error.",
    "method": "DELETE",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/databases/{database_name}/users/{database_user_name}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "database_name": {
          "type": "string",
          "description": "Full database name as returned by the list databases endpoint."
        },
        "database_user_name": {
          "type": "string",
          "description": "Database username as returned by the list databases endpoint."
        }
      },
      "required": [
        "website_uid",
        "database_name",
        "database_user_name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_websites_get",
    "title": "Get website details",
    "annotations": {
      "title": "Get website details",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieves detailed information about a specific Agency Plan website, including configuration,\nstatus, metadata, hosting plan details, and resource quotas.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_websites_delete",
    "title": "Delete website",
    "annotations": {
      "title": "Delete website",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Permanently deletes an Agency Plan website. Deletion is processed asynchronously: the\nwebsite is immediately transitioned to a deleting state and the underlying server\nresources are removed in the background.",
    "method": "DELETE",
    "path": "/api/agency-hosting/v1/websites/{website_uid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_websites_list-plan",
    "title": "List Agency Plan websites",
    "annotations": {
      "title": "List Agency Plan websites",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve a paginated list of Agency Plan websites (H5G, Builder, and Horizons) accessible to\nthe authenticated client.\n\nThis endpoint returns websites from your hosting accounts as well as\nwebsites from other client hosting accounts that have shared access\nwith you.\n\nThe response shape differs per platform — see the `platform` field on each item.\n\nUse `website_types` to list only websites of a given detected type, e.g. only\nWordPress websites (`website_types=wordpress`) or only Node.js websites\n(`website_types=nodejs`). Combine with `order_ids`, `states`, or `domain` for more\ntargeted results.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page": {
          "type": "integer",
          "description": "Page number"
        },
        "per_page": {
          "type": "integer",
          "description": "Number of items per page",
          "maximum": 100
        },
        "order_ids": {
          "type": "array",
          "description": "Filter by order IDs. Accepts a comma-separated list.",
          "items": {
            "type": "integer",
            "description": "order_ids parameter"
          }
        },
        "states": {
          "type": "array",
          "description": "Filter by website state. Accepts a comma-separated list.",
          "items": {
            "type": "string",
            "description": "states parameter",
            "enum": [
              "active",
              "locked",
              "suspended",
              "deleting",
              "deleted"
            ]
          }
        },
        "website_types": {
          "type": "array",
          "description": "Filter by detected website type, e.g. wordpress,nodejs. Accepts a comma-separated list.",
          "items": {
            "type": "string",
            "description": "website_types parameter",
            "enum": [
              "wordpress",
              "builder",
              "horizons",
              "nodejs",
              "other"
            ]
          }
        },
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
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_websites_list-processes",
    "title": "List website processes",
    "annotations": {
      "title": "List website processes",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Lists active and recently completed asynchronous processes for an Agency Plan website.\n\nEach process has a unique ID (for tracking), a type, and a status (running, completed, failed).\nPoll this endpoint after initiating async operations (SSL setup, backups, cloning) to track progress.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/processes",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_wordpress_change-version",
    "title": "Change WordPress version",
    "annotations": {
      "title": "Change WordPress version",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Changes the installed WordPress core version on an Agency Plan website to one of the versions available for installation.",
    "method": "PATCH",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/wordpress/settings/version",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        },
        "version": {
          "type": "string",
          "description": "Target WordPress core version to install. Must be one of the available versions."
        }
      },
      "required": [
        "website_uid",
        "version"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting",
    "bodyParameters": [
      "version"
    ]
  },
  {
    "name": "agency-hosting_wordpress_settings",
    "title": "Get WordPress settings",
    "annotations": {
      "title": "Get WordPress settings",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Returns the current WordPress settings for an Agency Plan website: installed core version,\nLiteSpeed Cache plugin status, object cache status, and maintenance mode status.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/wordpress/settings",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  },
  {
    "name": "agency-hosting_wordpress_list-versions",
    "title": "List available WordPress versions",
    "annotations": {
      "title": "List available WordPress versions",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Lists the WordPress core versions available for installation on an Agency Plan website.",
    "method": "GET",
    "path": "/api/agency-hosting/v1/websites/{website_uid}/wordpress/settings/versions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "website_uid": {
          "type": "string",
          "description": "Agency Plan website UID"
        }
      },
      "required": [
        "website_uid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "agency-hosting"
  }
];
export default tools;
