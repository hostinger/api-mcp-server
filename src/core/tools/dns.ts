// Auto-generated tool list for group: dns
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
    "name": "dns_propagation_check-record",
    "title": "Check DNS record propagation",
    "annotations": {
      "title": "Check DNS record propagation",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Check whether a DNS record of a domain or host name has propagated to public resolvers around the world.\n\n`authoritative` shows what the domain's authoritative nameservers serve now. It is the best signal\nof the current record value. Its TTL tells how long resolvers may keep serving the old value.\n\n`vantage_points` shows what public resolvers at different locations return. `is_propagated` is true\nwhen the location returns the same records as the authoritative nameservers. For GeoDNS domains,\nwhose nameservers answer differently by region, true means the location returned a record.\nA records served from the Hostinger CDN count as propagated. When every responding authoritative\nnameserver returns no records, `is_propagated` is true.\n\nWorks for any domain or host name, either a domain or a subdomain. Read-only: it changes nothing.\n\nA 404 response with error code 2025 can also mean the check could not be completed, for example\nwhen the DNS checker is busy or timed out. It is safe to retry after a short delay.",
    "method": "GET",
    "path": "/api/dns/v1/propagation/{domain}/{type}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain or host name to check, either a domain or a subdomain"
        },
        "type": {
          "type": "string",
          "description": "DNS record type to check, uppercase. One of: A, AAAA, CAA, CNAME, DNAME, DNSKEY, HTTPS, LOC, MX, NS, PTR, SOA, SRV, SSHFP, SVCB, TLSA, TXT, URI. PTR takes the reverse name, e.g. 10.2.0.192.in-addr.arpa, not the IP address. SOA exists only at a zone's apex. DS and ALIAS cannot be checked."
        }
      },
      "required": [
        "domain",
        "type"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns"
  },
  {
    "name": "dns_snapshots_get",
    "title": "Get DNS snapshot",
    "annotations": {
      "title": "Get DNS snapshot",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve particular DNS snapshot with contents of DNS zone records.\n\nUse this endpoint to view historical DNS configurations for domains.",
    "method": "GET",
    "path": "/api/dns/v1/snapshots/{domain}/{snapshotId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "snapshotId": {
          "type": "integer",
          "description": "Snapshot ID"
        }
      },
      "required": [
        "domain",
        "snapshotId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns"
  },
  {
    "name": "dns_snapshots_list",
    "title": "Get DNS snapshot list",
    "annotations": {
      "title": "Get DNS snapshot list",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve DNS snapshots for a domain.\n\nUse this endpoint to view available DNS backup points for restoration.",
    "method": "GET",
    "path": "/api/dns/v1/snapshots/{domain}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        }
      },
      "required": [
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns"
  },
  {
    "name": "dns_snapshots_restore",
    "title": "Restore DNS snapshot",
    "annotations": {
      "title": "Restore DNS snapshot",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Restore DNS zone to the selected snapshot.\n\nUse this endpoint to revert domain DNS to a previous configuration.",
    "method": "POST",
    "path": "/api/dns/v1/snapshots/{domain}/{snapshotId}/restore",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "snapshotId": {
          "type": "integer",
          "description": "Snapshot ID"
        }
      },
      "required": [
        "domain",
        "snapshotId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns"
  },
  {
    "name": "dns_records_list",
    "title": "Get DNS records",
    "annotations": {
      "title": "Get DNS records",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve DNS zone records for a specific domain.\n\nUse this endpoint to view current DNS configuration for domain management.",
    "method": "GET",
    "path": "/api/dns/v1/zones/{domain}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        }
      },
      "required": [
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns"
  },
  {
    "name": "dns_records_update",
    "title": "Update DNS records",
    "annotations": {
      "title": "Update DNS records",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Deprecated: to add a record use the add DNS record endpoint, to change one value use the update one\nDNS record endpoint, to remove one value use the delete DNS records endpoint with `content`.\n\nUpdate DNS records for the selected domain.\n\nUsing `overwrite = true` will replace existing records with the provided ones. \nOtherwise existing records will be updated and new records will be added.\n\nUse this endpoint to modify domain DNS configuration.",
    "method": "PUT",
    "path": "/api/dns/v1/zones/{domain}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "overwrite": {
          "type": "boolean",
          "description": "If `true`, resource records (RRs) matching name and type will be deleted and new RRs will be created,\notherwise resource records' ttl's are updated and new records are appended.\nIf no matching RRs are found, they are created."
        },
        "zone": {
          "type": "array",
          "description": "zone parameter",
          "items": {
            "type": "object",
            "description": "zone parameter",
            "properties": {
              "name": {
                "type": "string",
                "description": "Name of the record (use `@` for wildcard name)"
              },
              "records": {
                "type": "array",
                "description": "Records assigned to the name",
                "items": {
                  "type": "object",
                  "description": "records parameter",
                  "properties": {
                    "content": {
                      "type": "string",
                      "description": "Content of the name record"
                    }
                  },
                  "required": [
                    "content"
                  ]
                }
              },
              "ttl": {
                "type": "integer",
                "description": "TTL (Time-To-Live) of the record"
              },
              "type": {
                "type": "string",
                "description": "Type of the record",
                "enum": [
                  "A",
                  "AAAA",
                  "CNAME",
                  "ALIAS",
                  "MX",
                  "TXT",
                  "NS",
                  "SOA",
                  "SRV",
                  "CAA"
                ]
              }
            },
            "required": [
              "name",
              "records",
              "type"
            ]
          }
        }
      },
      "required": [
        "domain",
        "zone"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns",
    "bodyParameters": [
      "overwrite",
      "zone"
    ]
  },
  {
    "name": "dns_records_delete",
    "title": "Delete DNS records",
    "annotations": {
      "title": "Delete DNS records",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete DNS records for the selected domain.\n\nEach filter selects records by `name` and `type`. Add `content` to delete only the one record with\nthat value and keep the others; it is matched like in the update one DNS record endpoint, and if no\nrecord matches a filter's `content`, nothing is deleted and the response is `404`. If a disabled value\nwould stay in a set that loses a value this way, nothing is deleted and the response is `409`, because\ndeleting would enable it; change it in hPanel first. Without `content`,\nevery record with that name and type is deleted, for example all `TXT` records at `@`, including SPF\nand verification records.\nMultiple filters can be provided with single request.\n\nTo change one value instead of deleting it, use the update one DNS record endpoint.\n\nUse this endpoint to remove specific DNS records from domains.",
    "method": "DELETE",
    "path": "/api/dns/v1/zones/{domain}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "filters": {
          "type": "array",
          "description": "Filter records for deletion",
          "items": {
            "type": "object",
            "description": "filters parameter",
            "properties": {
              "name": {
                "type": "string",
                "description": "Name of the record"
              },
              "type": {
                "type": "string",
                "description": "Type of the record",
                "enum": [
                  "A",
                  "AAAA",
                  "CNAME",
                  "ALIAS",
                  "MX",
                  "TXT",
                  "NS",
                  "SOA",
                  "SRV",
                  "CAA"
                ]
              },
              "content": {
                "type": "string",
                "description": "Value of the one record to delete, as returned by the zone records list.\nWhen omitted, every record with this name and type is deleted.\nWhen no record has this value, nothing is deleted and the response is `404`.\nWhen another value of this name and type is disabled, nothing is deleted\nand the response is `409`."
              }
            },
            "required": [
              "name",
              "type"
            ]
          }
        }
      },
      "required": [
        "domain",
        "filters"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns",
    "bodyParameters": [
      "filters"
    ]
  },
  {
    "name": "dns_records_add",
    "title": "Add DNS record",
    "annotations": {
      "title": "Add DNS record",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Add one DNS record to the selected domain.\n\nThis endpoint only adds. Other values with the same name and type (for example SPF and verification\n`TXT` records at `@`) are kept. `name` may be `@`, a subdomain such as `www`, or the full name\n(`www.example.com`), in any letter case.\n\nAll values with the same name and type share one TTL: `ttl`, when given, changes it for all of them;\nwhen omitted, the existing TTL is kept (a new name and type gets the default TTL for its type).\n\nAdding a mail record (`MX`, or an SPF or DKIM `TXT`) to a domain without real mail records also removes\nthe placeholder anti-spoofing records Hostinger adds to such domains (a null `MX` and a reject-all SPF\nand DMARC), because they would block the new mail setup.\n\nTo change one existing value, use the update one DNS record endpoint. To remove one, use the\ndelete DNS records endpoint with `content`.\n\nUse this endpoint to add a record such as a verification `TXT`, an `MX` or a subdomain `A` record.",
    "method": "POST",
    "path": "/api/dns/v1/zones/{domain}/records",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "name": {
          "type": "string",
          "description": "Name of the record: `@` for the domain itself, or a subdomain such as `www`. The full name (`www.example.com`) also works"
        },
        "type": {
          "type": "string",
          "description": "Type of the record",
          "enum": [
            "A",
            "AAAA",
            "CNAME",
            "ALIAS",
            "MX",
            "TXT",
            "NS",
            "SOA",
            "SRV",
            "CAA"
          ]
        },
        "content": {
          "type": "string",
          "description": "Value of the record to add, e.g. an IP address for `A` or the text for `TXT`"
        },
        "ttl": {
          "type": "integer",
          "description": "TTL (Time-To-Live) in seconds for every value of this name and type. Kept when omitted"
        }
      },
      "required": [
        "domain",
        "name",
        "type",
        "content"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns",
    "bodyParameters": [
      "name",
      "type",
      "content",
      "ttl"
    ]
  },
  {
    "name": "dns_records_update-one",
    "title": "Update one DNS record",
    "annotations": {
      "title": "Update one DNS record",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Replace the value of exactly one DNS record of the selected domain.\n\nThe record is found by `name`, `type` and its current value in `content`, and its value is replaced\nwith `new_content`. Every other value with the same name and type is kept. If no record matches,\nnothing changes and the response is `404`. `content` is matched the way the zone records list shows\nit; a trailing dot on `CNAME`, `MX`, `NS` and `SRV` targets and quotes around `TXT` values are optional,\nand names and targets are compared in any letter case (`TXT` text is compared exactly).\n\nIf any value with this name and type is disabled, the response is `409` and nothing changes, because\nwriting the set back would enable it. Change such records with the update DNS records endpoint.\n\nThe record set is read and then written back, which is not atomic: a change made to the same\nname and type in between is overwritten. Do not change the same name and type in parallel.\n\nTo add a value, use the add DNS record endpoint. To remove one, use the delete DNS records endpoint\nwith `content`.\n\nUse this endpoint to change one record, such as an `A` record's IP address or one `TXT` value.",
    "method": "PATCH",
    "path": "/api/dns/v1/zones/{domain}/records",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "name": {
          "type": "string",
          "description": "Name of the record: `@` for the domain itself, or a subdomain such as `www`"
        },
        "type": {
          "type": "string",
          "description": "Type of the record",
          "enum": [
            "A",
            "AAAA",
            "CNAME",
            "ALIAS",
            "MX",
            "TXT",
            "NS",
            "SOA",
            "SRV",
            "CAA"
          ]
        },
        "content": {
          "type": "string",
          "description": "Current value of the one record to change, as returned by the zone records list"
        },
        "new_content": {
          "type": "string",
          "description": "Value that replaces `content`"
        },
        "ttl": {
          "type": "integer",
          "description": "TTL (Time-To-Live) in seconds for every value of this name and type. Kept when omitted"
        }
      },
      "required": [
        "domain",
        "name",
        "type",
        "content",
        "new_content"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns",
    "bodyParameters": [
      "name",
      "type",
      "content",
      "new_content",
      "ttl"
    ]
  },
  {
    "name": "dns_records_reset",
    "title": "Reset DNS records",
    "annotations": {
      "title": "Reset DNS records",
      "readOnlyHint": false,
      "destructiveHint": true
    },
    "description": "Reset DNS zone to the default records.\n\nUse this endpoint to restore domain DNS to original configuration.",
    "method": "POST",
    "path": "/api/dns/v1/zones/{domain}/reset",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "sync": {
          "type": "boolean",
          "description": "Determines if operation should be run synchronously"
        },
        "reset_email_records": {
          "type": "boolean",
          "description": "Determines if email records should be reset"
        },
        "whitelisted_record_types": {
          "type": "array",
          "description": "Specifies which record types to not reset",
          "items": {
            "type": "string",
            "description": "whitelisted_record_types parameter"
          }
        }
      },
      "required": [
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns",
    "bodyParameters": [
      "sync",
      "reset_email_records",
      "whitelisted_record_types"
    ]
  },
  {
    "name": "dns_records_validate",
    "title": "Validate DNS records",
    "annotations": {
      "title": "Validate DNS records",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Validate DNS records prior to update for the selected domain.\n\nIf the validation is successful, the response will contain `200 Success` code.\nIf there is validation error, the response will fail with `422 Validation error` code.\n\nUse this endpoint to verify DNS record validity before applying changes.",
    "method": "POST",
    "path": "/api/dns/v1/zones/{domain}/validate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name"
        },
        "overwrite": {
          "type": "boolean",
          "description": "If `true`, resource records (RRs) matching name and type will be deleted and new RRs will be created,\notherwise resource records' ttl's are updated and new records are appended.\nIf no matching RRs are found, they are created."
        },
        "zone": {
          "type": "array",
          "description": "zone parameter",
          "items": {
            "type": "object",
            "description": "zone parameter",
            "properties": {
              "name": {
                "type": "string",
                "description": "Name of the record (use `@` for wildcard name)"
              },
              "records": {
                "type": "array",
                "description": "Records assigned to the name",
                "items": {
                  "type": "object",
                  "description": "records parameter",
                  "properties": {
                    "content": {
                      "type": "string",
                      "description": "Content of the name record"
                    }
                  },
                  "required": [
                    "content"
                  ]
                }
              },
              "ttl": {
                "type": "integer",
                "description": "TTL (Time-To-Live) of the record"
              },
              "type": {
                "type": "string",
                "description": "Type of the record",
                "enum": [
                  "A",
                  "AAAA",
                  "CNAME",
                  "ALIAS",
                  "MX",
                  "TXT",
                  "NS",
                  "SOA",
                  "SRV",
                  "CAA"
                ]
              }
            },
            "required": [
              "name",
              "records",
              "type"
            ]
          }
        }
      },
      "required": [
        "domain",
        "zone"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "dns",
    "bodyParameters": [
      "overwrite",
      "zone"
    ]
  }
];
export default tools;
