// Auto-generated tool list for group: reach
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
    "name": "reach_automations_get",
    "title": "Get automation details",
    "annotations": {
      "title": "Get automation details",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a single automation with the counts of contacts that entered it, are moving through it,\nfinished it or failed on the way.\n\nThis describes the automation itself. To see the workflow it runs, use the steps endpoint.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/automations/{automationUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "automationUuid": {
          "type": "string",
          "description": "Automation uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "automationUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_automations_list",
    "title": "List automations",
    "annotations": {
      "title": "List automations",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a paginated list of the automations in a profile.\n\nEvery automation comes with the counts of contacts that entered it, are moving through it,\nfinished it or failed on the way. Those counts describe the contact journey and are not\nemail engagement metrics - for opens, clicks and unsubscribes use the campaign statistics\nendpoint instead.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/automations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "status": {
          "type": "string",
          "description": "Filter automations by status.\n\nThere is no `completed` status. An automation that has finished for every contact still\nreports `active`.",
          "enum": [
            "active",
            "paused",
            "draft"
          ]
        },
        "sort_direction": {
          "type": "string",
          "description": "Order automations by creation date. Newest first unless set to `asc`.",
          "enum": [
            "asc",
            "desc"
          ]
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
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_automations_list-steps",
    "title": "List automation steps",
    "annotations": {
      "title": "List automation steps",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the workflow of an automation as a flat list of steps.\n\nThe steps form a tree rather than a straight line: follow `parent_uuid` to reconstruct the\nbranches, and use `step_order` to order the steps that share a parent. An automation with no\nsteps yet returns an empty list.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/automations/{automationUuid}/steps",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "automationUuid": {
          "type": "string",
          "description": "Automation uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "automationUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_campaigns_get",
    "title": "Get campaign details",
    "annotations": {
      "title": "Get campaign details",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a single campaign with its sender, subject, template reference, targeting and delivery\nprogress.\n\nThis describes how the campaign was set up and how far it has got. For opens, clicks and\nunsubscribes use the campaign statistics endpoint. The email content is not included: pass\n`template_uuid` to the get email template endpoint to read its HTML.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/campaigns/{campaignUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "campaignUuid": {
          "type": "string",
          "description": "Campaign uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "campaignUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_campaigns_update",
    "title": "Update campaign",
    "annotations": {
      "title": "Update campaign",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Update a campaign's content, sender, template and audience.\n\nOnly `draft`, `scheduled` and `failed` campaigns can be updated; a campaign that is sending or\nalready sent is rejected. Updating a `failed` campaign moves it back to `draft`. Audience changes\nreplace rather than merge: `all_contacts: true` targets every contact of the profile, while\n`segment_uuids` replaces the segments currently targeted. Leave both out to keep the audience as\nit is. This does not send the campaign - use the send endpoint for that.",
    "method": "PATCH",
    "path": "/api/reach/v1/profiles/{profileUuid}/campaigns/{campaignUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "campaignUuid": {
          "type": "string",
          "description": "Campaign uuid parameter"
        },
        "title": {
          "type": "string",
          "description": "Name the campaign is listed under. Not shown to the recipients.",
          "maxLength": 255
        },
        "subject": {
          "type": "string",
          "description": "Subject line of the email.",
          "maxLength": 255
        },
        "sender_name": {
          "type": "string",
          "description": "From name shown to the recipients.",
          "maxLength": 50
        },
        "sender_email": {
          "type": "string",
          "description": "From address of the campaign. Its domain has to be verified on the profile before\nthe campaign can be sent."
        },
        "template_uuid": {
          "type": "string",
          "description": "Template to send, as returned by the template endpoints."
        },
        "all_contacts": {
          "type": "boolean",
          "description": "`true` targets every contact of the profile, `false` targets only `segment_uuids`.\nRequired when `segment_uuids` or `excluded_segment_uuids` is sent."
        },
        "segment_uuids": {
          "type": "array",
          "description": "Segments to target. Replaces the segments currently targeted.",
          "items": {
            "type": "string",
            "description": "segment_uuids parameter",
            "format": "uuid"
          }
        },
        "excluded_segment_uuids": {
          "type": "array",
          "description": "Segments to leave out. Only allowed together with `all_contacts: true`.",
          "items": {
            "type": "string",
            "description": "excluded_segment_uuids parameter",
            "format": "uuid"
          }
        },
        "metadata": {
          "type": "object",
          "description": "Extra campaign fields. Any key outside the listed ones is rejected.",
          "properties": {
            "preheader": {
              "type": "string",
              "description": "Preview text shown after the subject line in the inbox.",
              "maxLength": 255
            },
            "source": {
              "type": "string",
              "description": "Where the campaign was created from.",
              "maxLength": 255
            }
          }
        }
      },
      "required": [
        "profileUuid",
        "campaignUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "title",
      "subject",
      "sender_name",
      "sender_email",
      "template_uuid",
      "all_contacts",
      "segment_uuids",
      "excluded_segment_uuids",
      "metadata"
    ]
  },
  {
    "name": "reach_campaigns_list",
    "title": "List campaigns",
    "annotations": {
      "title": "List campaigns",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a paginated list of the campaigns in a profile.\n\nEach campaign carries its headline engagement rates. Filter by status to find drafts,\nscheduled, sending or sent campaigns, keeping in mind that a fully sent campaign has the\nstatus `publish`. By default only regular campaigns are returned - pass `type` to get the\nemails sent by automations or the double opt-in confirmations instead.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/campaigns",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "status": {
          "type": "string",
          "description": "Filter campaigns by status.\n\nA fully sent campaign has the status `publish`. There is no `sent` status, and campaigns can\nbe neither paused nor archived.",
          "enum": [
            "draft",
            "scheduled",
            "sending",
            "publish",
            "failed"
          ]
        },
        "type": {
          "type": "string",
          "description": "Filter campaigns by type.\n\nDefaults to `campaign`, which leaves out the emails sent by automations and the double\nopt-in confirmations.",
          "enum": [
            "campaign",
            "automation",
            "double_opt_in"
          ]
        },
        "sort_direction": {
          "type": "string",
          "description": "Order campaigns by creation date. Newest first unless set to `asc`.",
          "enum": [
            "asc",
            "desc"
          ]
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
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_campaigns_create-draft",
    "title": "Create a draft campaign",
    "annotations": {
      "title": "Create a draft campaign",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a campaign in a profile.\n\nThe campaign is created as a draft, so nothing is sent and no contact is touched. It has no\naudience yet either - targeting and scheduling are not part of this request, the draft is\nfinished and sent from the Reach interface.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/campaigns",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "sender_name": {
          "type": "string",
          "description": "From name shown to the recipients.",
          "maxLength": 50
        },
        "sender_email": {
          "type": "string",
          "description": "From address of the campaign. Its domain has to be verified on the profile before\nthe campaign can be sent."
        },
        "title": {
          "type": "string",
          "description": "Name the campaign is listed under. Not shown to the recipients."
        },
        "subject": {
          "type": "string",
          "description": "Subject line of the email."
        },
        "template_uuid": {
          "type": "string",
          "description": "Template to send, as returned by the template endpoints. Can be left out and\nattached later, but the campaign cannot be sent without one."
        },
        "metadata": {
          "type": "object",
          "description": "Extra campaign fields. Any key outside the listed ones is rejected.",
          "properties": {
            "preheader": {
              "type": "string",
              "description": "Preview text shown after the subject line in the inbox.",
              "maxLength": 255
            },
            "source": {
              "type": "string",
              "description": "Where the campaign was created from.",
              "maxLength": 255
            }
          }
        }
      },
      "required": [
        "profileUuid",
        "sender_name",
        "sender_email"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "sender_name",
      "sender_email",
      "title",
      "subject",
      "template_uuid",
      "metadata"
    ]
  },
  {
    "name": "reach_campaigns_send",
    "title": "Send campaign",
    "annotations": {
      "title": "Send campaign",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Send a campaign now to the audience stored on it.\n\nThis is irreversible: once accepted, the emails go out and cannot be recalled. Confirm with the\ncustomer before calling. The campaign needs a subject, sender, template and audience first - set\nthem with the update endpoint. Delivery is asynchronous, so success means accepted, not delivered:\nthe campaign moves to `sending` and later to `publish`, or to `failed`. Read the campaign to follow\nit. The request is rejected when the campaign has no recipients, its sender domain is not verified\nor is blocked, the plan's sending limits would be exceeded, or the campaign is already being sent.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/campaigns/{campaignUuid}/send",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "campaignUuid": {
          "type": "string",
          "description": "Campaign uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "campaignUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_campaigns_performance",
    "title": "Get campaign performance",
    "annotations": {
      "title": "Get campaign performance",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the performance of a campaign: delivery, opens, clicks and unsubscribes, with the\nmatching rates.\n\nEvery count is unique contacts rather than raw events, so a contact who opens the same email\nfive times is counted once.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/campaigns/{campaignUuid}/statistics",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "campaignUuid": {
          "type": "string",
          "description": "Campaign uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "campaignUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_contacts_delete",
    "title": "Delete a contact",
    "annotations": {
      "title": "Delete a contact",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a contact with the specified UUID.\n\nThis endpoint permanently removes a contact from the email marketing system.\n\n**Deprecated.** This endpoint cannot target a profile, so it always falls back to the\nclient's default profile and cannot delete contacts of any other profile. Use\n`DELETE /api/reach/v1/profiles/{profileUuid}/contacts/{contactUuid}` instead.",
    "method": "DELETE",
    "path": "/api/reach/v1/contacts/{uuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "uuid": {
          "type": "string",
          "description": "UUID of the contact to delete",
          "format": "uuid"
        }
      },
      "required": [
        "uuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_contact-fields_delete",
    "title": "Delete a contact field",
    "annotations": {
      "title": "Delete a contact field",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a custom contact field.\n\nEvery value contacts hold for the field is deleted with it, and for the choice types so\nare its options. The contacts themselves are not affected.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts/fields/{fieldUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "fieldUuid": {
          "type": "string",
          "description": "Contact field uuid parameter",
          "format": "uuid"
        }
      },
      "required": [
        "profileUuid",
        "fieldUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_contact-fields_update",
    "title": "Update a contact field",
    "annotations": {
      "title": "Update a contact field",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Rename a custom contact field and, for the choice types, replace its option set.\n\nOptions carrying a uuid are kept and relabelled, options without one are created, and any\nexisting option left out of the list is deleted along with the values contacts hold for\nit. The field type and slug cannot be changed.",
    "method": "PATCH",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts/fields/{fieldUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "fieldUuid": {
          "type": "string",
          "description": "Contact field uuid parameter",
          "format": "uuid"
        },
        "label": {
          "type": "string",
          "description": "label parameter",
          "maxLength": 255
        },
        "options": {
          "type": "array",
          "description": "Replaces the option set when provided. Entries carrying a uuid are kept and relabelled, entries without one are created, and any existing option missing from the list is deleted along with the values contacts hold for it.",
          "maxItems": 100,
          "items": {
            "type": "object",
            "description": "options parameter",
            "properties": {
              "uuid": {
                "type": "string",
                "description": "uuid parameter"
              },
              "label": {
                "type": "string",
                "description": "label parameter",
                "maxLength": 255
              }
            },
            "required": [
              "label"
            ]
          }
        }
      },
      "required": [
        "profileUuid",
        "fieldUuid",
        "label"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "label",
      "options"
    ]
  },
  {
    "name": "reach_contact-fields_list",
    "title": "List contact fields",
    "annotations": {
      "title": "List contact fields",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the custom contact fields defined in a profile.\n\nCustom fields let you store your own attributes on contacts. The returned uuids are what\nyou pass to the contact update endpoint to set values, and choice fields also list the\noptions available to pick from.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts/fields",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_contact-fields_create",
    "title": "Create a contact field",
    "annotations": {
      "title": "Create a contact field",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Define a new custom contact field in a profile.\n\nThe `slug` is derived from the label and, like the field type, cannot be changed later.\nUse the returned uuid to set values on contacts.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts/fields",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "type": {
          "type": "string",
          "description": "Immutable once the field exists",
          "enum": [
            "text",
            "number",
            "date",
            "single_choice",
            "multi_choice"
          ]
        },
        "label": {
          "type": "string",
          "description": "label parameter",
          "maxLength": 255
        },
        "options": {
          "type": "array",
          "description": "Required for single_choice and multi_choice, ignored for the scalar types. Labels must be unique regardless of casing.",
          "minItems": 1,
          "maxItems": 100,
          "items": {
            "type": "string",
            "description": "options parameter",
            "maxLength": 255
          }
        }
      },
      "required": [
        "profileUuid",
        "type",
        "label"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "type",
      "label",
      "options"
    ]
  },
  {
    "name": "reach_contacts_list-groups",
    "title": "List contact groups",
    "annotations": {
      "title": "List contact groups",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a list of all contact groups.\n\nThis endpoint returns a list of contact groups that can be used to organize contacts.",
    "method": "GET",
    "path": "/api/reach/v1/contacts/groups",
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
    "group": "reach"
  },
  {
    "name": "reach_contacts_list",
    "title": "List contacts",
    "annotations": {
      "title": "List contacts",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a list of contacts, optionally filtered by group and subscription status.\n\nThis endpoint returns a paginated list of contacts with their basic information.\nYou can filter contacts by group UUID and subscription status.\n\n**Deprecated.** This endpoint cannot target a profile, so it always falls back to the\nclient's default profile and cannot list contacts of any other profile. Use\n`GET /api/reach/v1/profiles/{profileUuid}/contacts` instead, which also replaces the\ngroup filter with a tag filter.",
    "method": "GET",
    "path": "/api/reach/v1/contacts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "group_uuid": {
          "type": "string",
          "description": "Filter contacts by group UUID"
        },
        "subscription_status": {
          "type": "string",
          "description": "Filter contacts by subscription status",
          "enum": [
            "subscribed",
            "unsubscribed",
            "confirmed",
            "pending"
          ]
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": []
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_contacts_create",
    "title": "Create a new contact",
    "annotations": {
      "title": "Create a new contact",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a new contact in the email marketing system.\n\nThis endpoint allows you to create a new contact with basic information like name, email, and surname.\n\nIf double opt-in is enabled,\nthe contact will be created with a pending status and a confirmation email will be sent.",
    "method": "POST",
    "path": "/api/reach/v1/contacts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "email": {
          "type": "string",
          "description": "email parameter"
        },
        "name": {
          "type": "string",
          "description": "name parameter"
        },
        "surname": {
          "type": "string",
          "description": "surname parameter"
        },
        "phone": {
          "type": "string",
          "description": "Phone number in E.164 format (leading \"+\" then 7-15 digits)",
          "maxLength": 20
        },
        "note": {
          "type": "string",
          "description": "note parameter",
          "maxLength": 75
        },
        "tag_uuids": {
          "type": "array",
          "description": "Existing tags to attach to the created contact",
          "items": {
            "type": "string",
            "description": "tag_uuids parameter"
          }
        },
        "fields": {
          "type": "array",
          "description": "Custom field values to set on the contact. When a contact with this email already exists,\nonly fields that have no value yet are filled. Unknown field UUIDs and values that do not\nmatch the field type are skipped.",
          "items": {
            "type": "object",
            "description": "fields parameter",
            "properties": {
              "uuid": {
                "type": "string",
                "description": "uuid parameter"
              },
              "value": {
                "type": "string",
                "description": "For the scalar field types"
              },
              "selected_option_uuids": {
                "type": "array",
                "description": "For the choice field types",
                "items": {
                  "type": "string",
                  "description": "selected_option_uuids parameter"
                }
              }
            },
            "required": [
              "uuid"
            ]
          }
        }
      },
      "required": [
        "email"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "email",
      "name",
      "surname",
      "phone",
      "note",
      "tag_uuids",
      "fields"
    ]
  },
  {
    "name": "reach_contacts_get",
    "title": "Get contact details",
    "annotations": {
      "title": "Get contact details",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the full details of a single contact.\n\nAlongside the contact's own attributes this returns the tags assigned to it and the\nvalues it holds for the profile's custom contact fields.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts/{contactUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "contactUuid": {
          "type": "string",
          "description": "Contact uuid parameter",
          "format": "uuid"
        }
      },
      "required": [
        "profileUuid",
        "contactUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_contacts_delete-profile",
    "title": "Delete a profile contact",
    "annotations": {
      "title": "Delete a profile contact",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Permanently delete a contact from a profile.\n\nThe contact is removed together with its custom field values and tag assignments.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts/{contactUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "contactUuid": {
          "type": "string",
          "description": "Contact uuid parameter",
          "format": "uuid"
        }
      },
      "required": [
        "profileUuid",
        "contactUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_contacts_update",
    "title": "Update a contact",
    "annotations": {
      "title": "Update a contact",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Update a contact's attributes and custom field values.\n\nOnly the properties present in the request body are changed, so a partial body is enough\nto change a single attribute. Sending a property as `null` clears it.\n\nThe response carries the contact's core attributes. Read back its tags, custom field\nvalues, source and note with `GET /api/reach/v1/profiles/{profileUuid}/contacts/{contactUuid}`.",
    "method": "PATCH",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts/{contactUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "contactUuid": {
          "type": "string",
          "description": "Contact uuid parameter",
          "format": "uuid"
        },
        "email": {
          "type": "string",
          "description": "email parameter"
        },
        "name": {
          "type": "string",
          "description": "name parameter"
        },
        "surname": {
          "type": "string",
          "description": "surname parameter"
        },
        "phone": {
          "type": "string",
          "description": "Phone number in E.164 format (leading \"+\" then 7-15 digits)",
          "maxLength": 20
        },
        "subscription_status": {
          "type": "string",
          "description": "subscription_status parameter",
          "enum": [
            "subscribed",
            "unsubscribed",
            "confirmed",
            "pending"
          ]
        },
        "note": {
          "type": "string",
          "description": "note parameter",
          "maxLength": 75
        },
        "fields": {
          "type": "array",
          "description": "Set custom field values. Omit to leave untouched, send an empty array to clear them all.",
          "items": {
            "type": "object",
            "description": "fields parameter",
            "properties": {
              "uuid": {
                "type": "string",
                "description": "uuid parameter"
              },
              "value": {
                "type": "string",
                "description": "For the scalar field types"
              },
              "selected_option_uuids": {
                "type": "array",
                "description": "For the choice field types",
                "items": {
                  "type": "string",
                  "description": "selected_option_uuids parameter"
                }
              }
            },
            "required": [
              "uuid"
            ]
          }
        }
      },
      "required": [
        "profileUuid",
        "contactUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "email",
      "name",
      "surname",
      "phone",
      "subscription_status",
      "note",
      "fields"
    ]
  },
  {
    "name": "reach_contacts_create-in-bulk",
    "title": "Create contacts in bulk",
    "annotations": {
      "title": "Create contacts in bulk",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create many contacts in a profile in a single call.\n\nThe contacts are imported in the background, so a success response means the import was\naccepted rather than finished. Contacts whose email already exists in the profile keep\ntheir current values; only the ones that are still empty, custom fields included, are\nfilled in. If double opt-in is enabled, new contacts start off pending and are sent a\nconfirmation email.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts/bulk",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "contacts": {
          "type": "array",
          "description": "contacts parameter",
          "minItems": 1,
          "maxItems": 1000,
          "items": {
            "type": "object",
            "description": "contacts parameter",
            "properties": {
              "email": {
                "type": "string",
                "description": "email parameter"
              },
              "name": {
                "type": "string",
                "description": "name parameter"
              },
              "surname": {
                "type": "string",
                "description": "surname parameter"
              },
              "phone": {
                "type": "string",
                "description": "Phone number in E.164 format (leading \"+\" then 7-15 digits)",
                "maxLength": 20
              },
              "fields": {
                "type": "array",
                "description": "Custom field values to set on the contact. For a contact whose email already\nexists, only fields that have no value yet are filled. Unknown field UUIDs and\nvalues that do not match the field type are skipped.",
                "items": {
                  "type": "object",
                  "description": "fields parameter",
                  "properties": {
                    "uuid": {
                      "type": "string",
                      "description": "uuid parameter"
                    },
                    "value": {
                      "type": "string",
                      "description": "For the scalar field types"
                    },
                    "selected_option_uuids": {
                      "type": "array",
                      "description": "For the choice field types",
                      "items": {
                        "type": "string",
                        "description": "selected_option_uuids parameter"
                      }
                    }
                  },
                  "required": [
                    "uuid"
                  ]
                }
              }
            },
            "required": [
              "email"
            ]
          }
        },
        "tag_uuids": {
          "type": "array",
          "description": "Existing tags to attach to every created contact",
          "items": {
            "type": "string",
            "description": "tag_uuids parameter"
          }
        },
        "note": {
          "type": "string",
          "description": "Note applied to every created contact",
          "maxLength": 75
        }
      },
      "required": [
        "profileUuid",
        "contacts"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "contacts",
      "tag_uuids",
      "note"
    ]
  },
  {
    "name": "reach_contacts_list-profile",
    "title": "List profile contacts",
    "annotations": {
      "title": "List profile contacts",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a paginated list of contacts belonging to a profile.\n\nContacts can be filtered by subscription status, by tag, and by an email search term.\nThe `meta.total` field of the response is the number of contacts matching the filters,\nso calling this endpoint without filters gives the profile's total contact count.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "subscription_status": {
          "type": "string",
          "description": "Filter contacts by subscription status",
          "enum": [
            "subscribed",
            "unsubscribed",
            "confirmed",
            "pending"
          ]
        },
        "tag_uuid": {
          "type": "string",
          "description": "Filter contacts by tag UUID",
          "format": "uuid"
        },
        "search": {
          "type": "string",
          "description": "Search contacts by email",
          "maxLength": 255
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
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_contacts_create-bulk",
    "title": "Create new contacts",
    "annotations": {
      "title": "Create new contacts",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a new contact in the email marketing system.\n\nThis endpoint allows you to create a new contact with basic information like name, email, and surname.\n\nIf double opt-in is enabled, the contact will be created with a pending status\nand a confirmation email will be sent.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/contacts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "email": {
          "type": "string",
          "description": "email parameter"
        },
        "name": {
          "type": "string",
          "description": "name parameter"
        },
        "surname": {
          "type": "string",
          "description": "surname parameter"
        },
        "phone": {
          "type": "string",
          "description": "Phone number in E.164 format (leading \"+\" then 7-15 digits)",
          "maxLength": 20
        },
        "note": {
          "type": "string",
          "description": "note parameter",
          "maxLength": 75
        },
        "tag_uuids": {
          "type": "array",
          "description": "Existing tags to attach to the created contact",
          "items": {
            "type": "string",
            "description": "tag_uuids parameter"
          }
        },
        "fields": {
          "type": "array",
          "description": "Custom field values to set on the contact. When a contact with this email already exists,\nonly fields that have no value yet are filled. Unknown field UUIDs and values that do not\nmatch the field type are skipped.",
          "items": {
            "type": "object",
            "description": "fields parameter",
            "properties": {
              "uuid": {
                "type": "string",
                "description": "uuid parameter"
              },
              "value": {
                "type": "string",
                "description": "For the scalar field types"
              },
              "selected_option_uuids": {
                "type": "array",
                "description": "For the choice field types",
                "items": {
                  "type": "string",
                  "description": "selected_option_uuids parameter"
                }
              }
            },
            "required": [
              "uuid"
            ]
          }
        }
      },
      "required": [
        "profileUuid",
        "email"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "email",
      "name",
      "surname",
      "phone",
      "note",
      "tag_uuids",
      "fields"
    ]
  },
  {
    "name": "reach_segments_list",
    "title": "List segments",
    "annotations": {
      "title": "List segments",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a list of all contact segments.\n\nThis endpoint returns a list of contact segments that can be used to organize contacts.\n\n**Deprecated.** This endpoint cannot target a profile, so it always falls back to\nthe client's default profile and cannot list the segments of any other profile. Use\n`GET /api/reach/v1/profiles/{profileUuid}/segmentation/segments` instead.",
    "method": "GET",
    "path": "/api/reach/v1/segmentation/segments",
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
    "group": "reach"
  },
  {
    "name": "reach_segments_create",
    "title": "Create a new contact segment",
    "annotations": {
      "title": "Create a new contact segment",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a new contact segment.\n\nThis endpoint allows creating a new contact segment that can be used to organize contacts.\nThe segment can be configured with specific criteria like email, name, subscription status, etc.\n\n**Deprecated.** This endpoint cannot target a profile, so it always falls back to\nthe client's default profile and cannot create segments in any other profile. Use\n`POST /api/reach/v1/profiles/{profileUuid}/segmentation/segments` instead.",
    "method": "POST",
    "path": "/api/reach/v1/segmentation/segments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string",
          "description": "name parameter"
        },
        "conditions": {
          "type": "array",
          "description": "conditions parameter",
          "minItems": 1,
          "maxItems": 5,
          "items": {
            "type": "object",
            "description": "conditions parameter",
            "properties": {
              "operator": {
                "type": "string",
                "description": "operator parameter",
                "enum": [
                  "equals",
                  "not_equals",
                  "contains",
                  "not_contains",
                  "gte",
                  "lte",
                  "exists",
                  "within_last_days",
                  "not_within_last_days",
                  "older_than_days",
                  "processed",
                  "not_processed",
                  "delivered",
                  "not_delivered",
                  "dropped",
                  "not_dropped",
                  "bounced",
                  "not_bounced",
                  "soft_bounced",
                  "not_soft_bounced",
                  "opened",
                  "not_opened",
                  "clicked",
                  "not_clicked",
                  "unsubscribed",
                  "not_unsubscribed"
                ]
              },
              "value": {
                "type": "string",
                "description": "value parameter"
              },
              "attribute": {
                "type": "string",
                "description": "attribute parameter",
                "enum": [
                  "note",
                  "comment",
                  "domain",
                  "integration",
                  "source",
                  "name",
                  "surname",
                  "email",
                  "subscribed_at",
                  "unsubscribed_at",
                  "subscription_status",
                  "processed",
                  "opened",
                  "clicked",
                  "delivered",
                  "bounced",
                  "unsubscribed",
                  "dropped",
                  "tag",
                  "campaigns"
                ]
              }
            }
          }
        },
        "logic": {
          "type": "string",
          "description": "logic parameter",
          "enum": [
            "AND",
            "OR"
          ]
        }
      },
      "required": [
        "name",
        "conditions",
        "logic"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "name",
      "conditions",
      "logic"
    ]
  },
  {
    "name": "reach_segments_count-profile-contacts",
    "title": "Count profile segment contacts",
    "annotations": {
      "title": "Count profile segment contacts",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Count the contacts currently matching a segment without listing them.\n\nCheaper than paging through the segment contacts endpoint when only the size is needed.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}/count",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "segmentUuid": {
          "type": "string",
          "description": "Segment uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "segmentUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_segments_list-profile-contacts",
    "title": "List profile segment contacts",
    "annotations": {
      "title": "List profile segment contacts",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve contacts associated with a specific segment for a given profile.\n\nThis endpoint allows you to fetch and filter contacts that belong to a particular segment,\nidentified by its UUID, scoped to a specific profile.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}/contacts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "segmentUuid": {
          "type": "string",
          "description": "Segment uuid parameter"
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
        "profileUuid",
        "segmentUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_segments_profile",
    "title": "Get profile segment details",
    "annotations": {
      "title": "Get profile segment details",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a single segment of a profile, including the conditions that define it.\n\nTo retrieve the contacts currently matching those conditions, use the segment contacts\nendpoint instead.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "segmentUuid": {
          "type": "string",
          "description": "Segment uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "segmentUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_segments_update-profile",
    "title": "Update a profile segment",
    "annotations": {
      "title": "Update a profile segment",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Rename a segment and/or replace the conditions that define it.\n\n`name` is always required. Omit `conditions` to rename without touching the conditions;\nsupply them and they replace the existing set entirely rather than being merged into it.\nContacts are never modified, but which of them match the segment can change immediately.",
    "method": "PUT",
    "path": "/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "segmentUuid": {
          "type": "string",
          "description": "Segment uuid parameter"
        },
        "name": {
          "type": "string",
          "description": "name parameter",
          "maxLength": 255
        },
        "conditions": {
          "type": "array",
          "description": "Replaces the existing conditions entirely. Omit to keep the current ones.",
          "minItems": 1,
          "maxItems": 5,
          "items": {
            "type": "object",
            "description": "conditions parameter",
            "properties": {
              "attribute": {
                "type": "string",
                "description": "A built-in contact attribute, or `cf:{fieldUuid}` to target a custom\ncontact field. Custom fields are addressed by field UUID; their slug\nis not accepted.\n\nBuilt-in attributes: `email`, `note`, `domain`, `source`,\n`opt_in_method`, `subscription_status`, `subscribed_at`,\n`unsubscribed_at`, `created_at`, `tag`, `campaigns`, `processed`,\n`opened`, `clicked`, `delivered`, `bounced`, `soft_bounced`,\n`dropped`.\n\nWhich operators are accepted depends on the attribute."
              },
              "operator": {
                "type": "string",
                "description": "operator parameter",
                "enum": [
                  "equals",
                  "not_equals",
                  "contains",
                  "not_contains",
                  "gte",
                  "lte",
                  "exists",
                  "within_last_days",
                  "not_within_last_days",
                  "older_than_days",
                  "processed",
                  "not_processed",
                  "delivered",
                  "not_delivered",
                  "dropped",
                  "not_dropped",
                  "bounced",
                  "not_bounced",
                  "soft_bounced",
                  "not_soft_bounced",
                  "opened",
                  "not_opened",
                  "clicked",
                  "not_clicked",
                  "unsubscribed",
                  "not_unsubscribed"
                ]
              },
              "value": {
                "type": "string",
                "description": "Always a string, including for numeric and date comparisons"
              }
            },
            "required": [
              "attribute",
              "operator",
              "value"
            ]
          }
        },
        "logic": {
          "type": "string",
          "description": "How to combine multiple conditions. Required when conditions are given.",
          "enum": [
            "AND",
            "OR"
          ]
        }
      },
      "required": [
        "profileUuid",
        "segmentUuid",
        "name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "name",
      "conditions",
      "logic"
    ]
  },
  {
    "name": "reach_segments_delete-profile",
    "title": "Delete a profile segment",
    "annotations": {
      "title": "Delete a profile segment",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a segment.\n\nOnly the segment definition is removed. The contacts that matched it are left untouched.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "segmentUuid": {
          "type": "string",
          "description": "Segment uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "segmentUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_segments_list-filter-attributes",
    "title": "List segment filter attributes",
    "annotations": {
      "title": "List segment filter attributes",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List every attribute a segment condition can filter on, with the operators each attribute\naccepts, the value format they expect and, where the value is constrained, the allowed\nvalues.\n\nThe list is profile specific: it includes the profile's custom contact fields, its tags and\nits 20 most recently published campaigns, so the valid attributes cannot be hardcoded. Read\nit before creating or updating a segment to discover the valid `attribute`, `operator` and\n`value` combinations.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/segmentation/filters/attributes",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_segments_preview-contacts-matching-conditions",
    "title": "Preview contacts matching conditions",
    "annotations": {
      "title": "Preview contacts matching conditions",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Preview the contacts matching a set of conditions without saving a segment.\n\nThe body is the same set of conditions accepted when creating or updating a segment, so this\nis how to check who a filter reaches, and how many, before persisting it. Nothing is stored\nand no contact is modified.\n\nCall the segment filter attributes endpoint first to discover the valid `attribute`,\n`operator` and `value` combinations.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/segmentation/filters/contacts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "conditions": {
          "type": "array",
          "description": "Conditions a contact must satisfy to appear in the preview",
          "minItems": 1,
          "maxItems": 5,
          "items": {
            "type": "object",
            "description": "conditions parameter",
            "properties": {
              "attribute": {
                "type": "string",
                "description": "A built-in contact attribute, or `cf:{fieldUuid}` to target a custom\ncontact field. Which operators are accepted depends on the attribute,\nso read the segment filter attributes endpoint for the authoritative\nlist."
              },
              "operator": {
                "type": "string",
                "description": "operator parameter",
                "enum": [
                  "equals",
                  "not_equals",
                  "contains",
                  "not_contains",
                  "gte",
                  "lte",
                  "exists",
                  "within_last_days",
                  "not_within_last_days",
                  "older_than_days",
                  "processed",
                  "not_processed",
                  "delivered",
                  "not_delivered",
                  "dropped",
                  "not_dropped",
                  "bounced",
                  "not_bounced",
                  "soft_bounced",
                  "not_soft_bounced",
                  "opened",
                  "not_opened",
                  "clicked",
                  "not_clicked",
                  "unsubscribed",
                  "not_unsubscribed"
                ]
              },
              "value": {
                "type": "string",
                "description": "Always a string, including for numeric and date comparisons"
              }
            },
            "required": [
              "attribute",
              "operator",
              "value"
            ]
          }
        },
        "logic": {
          "type": "string",
          "description": "How to combine multiple conditions",
          "enum": [
            "AND",
            "OR"
          ]
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        },
        "per_page": {
          "type": "integer",
          "description": "Number of items per page",
          "minimum": 1,
          "maximum": 100
        },
        "search": {
          "type": "string",
          "description": "Narrow the preview to contacts whose email matches"
        },
        "sort_by": {
          "type": "string",
          "description": "sort_by parameter",
          "enum": [
            "email",
            "name",
            "surname",
            "phone",
            "subscription_status"
          ]
        },
        "sort_direction": {
          "type": "string",
          "description": "sort_direction parameter",
          "enum": [
            "asc",
            "desc"
          ]
        }
      },
      "required": [
        "profileUuid",
        "conditions",
        "logic"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "conditions",
      "logic",
      "page",
      "per_page",
      "search",
      "sort_by",
      "sort_direction"
    ]
  },
  {
    "name": "reach_segments_list-profile",
    "title": "List profile segments",
    "annotations": {
      "title": "List profile segments",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a paginated list of the segments defined in a profile.\n\nEach entry carries the number of contacts currently matching it, which is recalculated on\nread rather than stored. Use `count_type` to count either every matching contact or only\nthe subscribed ones.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/segmentation/segments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "count_type": {
          "type": "string",
          "description": "Which matching contacts to count for each segment",
          "enum": [
            "all",
            "subscribed"
          ]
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
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_segments_create-profile",
    "title": "Create a profile segment",
    "annotations": {
      "title": "Create a profile segment",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a segment in a profile.\n\nA segment is a saved set of conditions rather than a fixed list, so its membership changes\nas contacts change. Creating one does not modify any contact.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/segmentation/segments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "name": {
          "type": "string",
          "description": "name parameter",
          "maxLength": 255
        },
        "conditions": {
          "type": "array",
          "description": "Conditions a contact must satisfy to fall into the segment",
          "minItems": 1,
          "maxItems": 5,
          "items": {
            "type": "object",
            "description": "conditions parameter",
            "properties": {
              "attribute": {
                "type": "string",
                "description": "A built-in contact attribute, or `cf:{fieldUuid}` to target a custom\ncontact field. Custom fields are addressed by field UUID; their slug\nis not accepted.\n\nBuilt-in attributes: `email`, `note`, `domain`, `source`,\n`opt_in_method`, `subscription_status`, `subscribed_at`,\n`unsubscribed_at`, `created_at`, `tag`, `campaigns`, `processed`,\n`opened`, `clicked`, `delivered`, `bounced`, `soft_bounced`,\n`dropped`.\n\nWhich operators are accepted depends on the attribute."
              },
              "operator": {
                "type": "string",
                "description": "operator parameter",
                "enum": [
                  "equals",
                  "not_equals",
                  "contains",
                  "not_contains",
                  "gte",
                  "lte",
                  "exists",
                  "within_last_days",
                  "not_within_last_days",
                  "older_than_days",
                  "processed",
                  "not_processed",
                  "delivered",
                  "not_delivered",
                  "dropped",
                  "not_dropped",
                  "bounced",
                  "not_bounced",
                  "soft_bounced",
                  "not_soft_bounced",
                  "opened",
                  "not_opened",
                  "clicked",
                  "not_clicked",
                  "unsubscribed",
                  "not_unsubscribed"
                ]
              },
              "value": {
                "type": "string",
                "description": "Always a string, including for numeric and date comparisons"
              }
            },
            "required": [
              "attribute",
              "operator",
              "value"
            ]
          }
        },
        "logic": {
          "type": "string",
          "description": "How to combine multiple conditions",
          "enum": [
            "AND",
            "OR"
          ]
        }
      },
      "required": [
        "profileUuid",
        "name",
        "conditions",
        "logic"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "name",
      "conditions",
      "logic"
    ]
  },
  {
    "name": "reach_segments_list-contacts",
    "title": "List segment contacts",
    "annotations": {
      "title": "List segment contacts",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve contacts associated with a specific segment.\n\nThis endpoint allows you to fetch and filter contacts that belong to a particular segment,\nidentified by its UUID.\n\n**Deprecated.** This endpoint cannot target a profile, so it always falls back to\nthe client's default profile and cannot read segments of any other profile. Use\n`GET /api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}/contacts` instead.",
    "method": "GET",
    "path": "/api/reach/v1/segmentation/segments/{segmentUuid}/contacts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "segmentUuid": {
          "type": "string",
          "description": "Segment uuid parameter"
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
        "segmentUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_segments_get",
    "title": "Get segment details",
    "annotations": {
      "title": "Get segment details",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get details of a specific segment.\n\nThis endpoint retrieves information about a single segment identified by UUID.\nSegments are used to organize and group contacts based on specific criteria.\n\n**Deprecated.** This endpoint cannot target a profile, so it always falls back to\nthe client's default profile and cannot read segments of any other profile. Use\n`GET /api/reach/v1/profiles/{profileUuid}/segmentation/segments/{segmentUuid}` instead.",
    "method": "GET",
    "path": "/api/reach/v1/segmentation/segments/{segmentUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "segmentUuid": {
          "type": "string",
          "description": "Segment uuid parameter"
        }
      },
      "required": [
        "segmentUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_tags_assign-contact-to",
    "title": "Assign a contact to a tag",
    "annotations": {
      "title": "Assign a contact to a tag",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Assign a tag to a single contact.\n\nUnlike the bulk endpoint this is applied immediately rather than queued. Assigning a tag\nthe contact already carries succeeds without duplicating it.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}/contacts/{contactUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "tagUuid": {
          "type": "string",
          "description": "Tag uuid parameter",
          "format": "uuid"
        },
        "contactUuid": {
          "type": "string",
          "description": "Contact uuid parameter",
          "format": "uuid"
        }
      },
      "required": [
        "profileUuid",
        "tagUuid",
        "contactUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_tags_remove-contact-from",
    "title": "Remove a contact from a tag",
    "annotations": {
      "title": "Remove a contact from a tag",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Remove a tag from a single contact.\n\nUnlike the bulk endpoint this is applied immediately rather than queued. Neither the tag\nnor the contact is deleted.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}/contacts/{contactUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "tagUuid": {
          "type": "string",
          "description": "Tag uuid parameter",
          "format": "uuid"
        },
        "contactUuid": {
          "type": "string",
          "description": "Contact uuid parameter",
          "format": "uuid"
        }
      },
      "required": [
        "profileUuid",
        "tagUuid",
        "contactUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_tags_assign-contacts-to",
    "title": "Assign contacts to a tag",
    "annotations": {
      "title": "Assign contacts to a tag",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Assign a tag to many contacts at once.\n\nPass `contact_uuids` to target specific contacts, or `all_contacts` to target every contact\nin the profile. The work is queued, so a success response means it was accepted rather than\nfinished. Contacts that already carry the tag are left alone.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}/contacts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "tagUuid": {
          "type": "string",
          "description": "Tag uuid parameter",
          "format": "uuid"
        },
        "contact_uuids": {
          "type": "array",
          "description": "Contacts to apply the change to. Required unless all_contacts is true.",
          "items": {
            "type": "string",
            "description": "contact_uuids parameter"
          }
        },
        "all_contacts": {
          "type": "boolean",
          "description": "Apply to every contact in the profile"
        }
      },
      "required": [
        "profileUuid",
        "tagUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "contact_uuids",
      "all_contacts"
    ]
  },
  {
    "name": "reach_tags_remove-contacts-from",
    "title": "Remove contacts from a tag",
    "annotations": {
      "title": "Remove contacts from a tag",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Remove a tag from many contacts at once.\n\nPass `contact_uuids` to target specific contacts, or `all_contacts` to target every contact\nin the profile. The work is queued, so a success response means it was accepted rather than\nfinished. The tag itself and the contacts are not deleted.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}/contacts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "tagUuid": {
          "type": "string",
          "description": "Tag uuid parameter",
          "format": "uuid"
        },
        "contact_uuids": {
          "type": "array",
          "description": "Contacts to apply the change to. Required unless all_contacts is true.",
          "items": {
            "type": "string",
            "description": "contact_uuids parameter"
          }
        },
        "all_contacts": {
          "type": "boolean",
          "description": "Apply to every contact in the profile"
        }
      },
      "required": [
        "profileUuid",
        "tagUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "contact_uuids",
      "all_contacts"
    ]
  },
  {
    "name": "reach_tags_delete",
    "title": "Delete a tag",
    "annotations": {
      "title": "Delete a tag",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a tag and remove it from every contact carrying it.\n\nThe contacts themselves are not deleted. This is idempotent: deleting a tag that does not\nexist in the profile still succeeds.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "tagUuid": {
          "type": "string",
          "description": "Tag uuid parameter",
          "format": "uuid"
        }
      },
      "required": [
        "profileUuid",
        "tagUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_tags_rename",
    "title": "Rename a tag",
    "annotations": {
      "title": "Rename a tag",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Rename a tag.\n\nThe contacts assigned to the tag are unaffected. Names are unique within a profile, so\nrenaming a tag to a name that is already taken is rejected.",
    "method": "PATCH",
    "path": "/api/reach/v1/profiles/{profileUuid}/tags/{tagUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "tagUuid": {
          "type": "string",
          "description": "Tag uuid parameter",
          "format": "uuid"
        },
        "value": {
          "type": "string",
          "description": "New tag name",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "tagUuid",
        "value"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "value"
    ]
  },
  {
    "name": "reach_tags_list-profile",
    "title": "List profile tags",
    "annotations": {
      "title": "List profile tags",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get all tags defined in a profile.\n\nTags are the way contacts are grouped in Reach, and can be used to filter the contact\nlist or to build segments.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/tags",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_tags_create-or-find",
    "title": "Create or find tags",
    "annotations": {
      "title": "Create or find tags",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create tags in a profile.\n\nNames that already exist in the profile are not duplicated: the existing tag is returned\ninstead, so the call is safe to repeat. Every tag in the request is returned, whether it\nwas created now or already existed.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/tags",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "names": {
          "type": "array",
          "description": "names parameter",
          "minItems": 1,
          "maxItems": 100,
          "items": {
            "type": "string",
            "description": "names parameter",
            "maxLength": 255
          }
        }
      },
      "required": [
        "profileUuid",
        "names"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "names"
    ]
  },
  {
    "name": "reach_forms_get",
    "title": "Get form details",
    "annotations": {
      "title": "Get form details",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a single form with the URL of its hosted template and the tags it applies to the contacts\nit captures.\n\nThere is no ready-made embed snippet in the response - either serve the template HTML yourself\nor build your own embed around the form uuid.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/forms/{formUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "formUuid": {
          "type": "string",
          "description": "Form uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "formUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_forms_delete",
    "title": "Delete form",
    "annotations": {
      "title": "Delete form",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Permanently delete a form together with its template.\n\nA form that has already captured submissions cannot be deleted, so that the contacts it collected\nare never silently discarded - pause the form instead to stop it collecting new ones. Views alone\ndo not block deletion.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/forms/{formUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "formUuid": {
          "type": "string",
          "description": "Form uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "formUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_forms_update",
    "title": "Update form",
    "annotations": {
      "title": "Update form",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Rename a form and/or change its status.\n\nSetting a `draft` or `paused` form to `active` takes it live: its latest saved design is published\nand visitors can submit it. `paused` and `draft` stop the form from accepting submissions. A form is\nnot reachable by visitors until it is taken live. Design changes saved while the form is already\n`active` stay unpublished until the form is paused and set to `active` again. Renaming does not rename\nthe automatic `form:{name}` tag.",
    "method": "PATCH",
    "path": "/api/reach/v1/profiles/{profileUuid}/forms/{formUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "formUuid": {
          "type": "string",
          "description": "Form uuid parameter"
        },
        "name": {
          "type": "string",
          "description": "Form name. Letters, digits, spaces and - . ' _ only.",
          "pattern": "^[\\p{L}\\p{M}\\p{N}\\s\\-.'_]+$",
          "maxLength": 255
        },
        "status": {
          "type": "string",
          "description": "`active` takes the form live, `paused` and `draft` stop it accepting submissions.",
          "enum": [
            "active",
            "paused",
            "draft"
          ]
        }
      },
      "required": [
        "profileUuid",
        "formUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "name",
      "status"
    ]
  },
  {
    "name": "reach_forms_duplicate",
    "title": "Duplicate form",
    "annotations": {
      "title": "Duplicate form",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Copy a form into a new draft form with the same name and design.\n\nThe copy shares the source's automatic `form:{name}` tag; other submitter tags are not copied. The\ncopy is not live until its status is set to `active`.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/forms/{formUuid}/duplicate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "formUuid": {
          "type": "string",
          "description": "Form uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "formUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_forms_list",
    "title": "List forms",
    "annotations": {
      "title": "List forms",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a paginated list of the signup forms in a profile.\n\nEach form carries a reference to the template that renders it. Get the form details for a\ndirectly usable template URL and for the tags the form puts on the contacts it captures.\n\nInline forms are listed by default. Set `type` to `popup` to list popups instead, with each\npopup's `variant` and the `websites` it shows on.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/forms",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        },
        "per_page": {
          "type": "integer",
          "description": "Number of items per page",
          "maximum": 100
        },
        "status": {
          "type": "string",
          "description": "Return only forms with this status.",
          "enum": [
            "active",
            "paused",
            "draft"
          ]
        },
        "type": {
          "type": "string",
          "description": "Return only forms of this type. Defaults to `form`.",
          "enum": [
            "form",
            "popup"
          ]
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_forms_create",
    "title": "Create form",
    "annotations": {
      "title": "Create form",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create an empty draft form.\n\nReach also adds an automatic `form:{name}` tag that every submitter receives. A draft has no design\nand is not reachable by visitors: save a design with the update form template operation, then take\nthe form live by setting its status to `active`. Creating a form does not consume AI credits.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/forms",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "name": {
          "type": "string",
          "description": "Form name. Letters, digits, spaces and - . ' _ only.",
          "pattern": "^[\\p{L}\\p{M}\\p{N}\\s\\-.'_]+$",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "name"
    ]
  },
  {
    "name": "reach_forms_add-submitter-tags",
    "title": "Add form submitter tags",
    "annotations": {
      "title": "Add form submitter tags",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Add tags to a form so that every contact who submits it from now on receives them.\n\nA tag the form already has is skipped; an unknown tag is rejected. Contacts who submitted earlier are\nnot tagged.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/forms/{formUuid}/tags",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "formUuid": {
          "type": "string",
          "description": "Form uuid parameter"
        },
        "tag_uuids": {
          "type": "array",
          "description": "tag_uuids parameter",
          "minItems": 1,
          "items": {
            "type": "string",
            "description": "tag_uuids parameter"
          }
        }
      },
      "required": [
        "profileUuid",
        "formUuid",
        "tag_uuids"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "tag_uuids"
    ]
  },
  {
    "name": "reach_forms_remove-submitter-tag",
    "title": "Remove form submitter tag",
    "annotations": {
      "title": "Remove form submitter tag",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Stop a form from applying a tag to its future submitters.\n\nSucceeds also when the form did not have the tag. Contacts who already received the tag keep it, and\nthe tag itself is not deleted. The automatic `form:{name}` tag cannot be removed and is rejected with\na conflict.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/forms/{formUuid}/tags",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "formUuid": {
          "type": "string",
          "description": "Form uuid parameter"
        },
        "tag_uuid": {
          "type": "string",
          "description": "tag_uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "formUuid",
        "tag_uuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "tag_uuid"
    ]
  },
  {
    "name": "reach_forms_update-template",
    "title": "Update form template",
    "annotations": {
      "title": "Update form template",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Save `content` as the latest design of a form and return the stored version.\n\nThe HTML is sanitized and, unless the plan allows removing it, the Reach signature is added. Visitors\nsubmit the form with an `email` field (required) and optional `name`, `surname` and `phone`. After\nsanitizing, the design must contain a form container (`data-reach-form`), an email input\n(`data-reach-field=\"email\"`) and a submit button (`data-reach-submit`); otherwise the request fails\nwith `422` and `errors.content` lists `missing_form_container`, `missing_email_field` and/or\n`missing_submit_button`.\n\nA `draft` or `paused` form stays unreachable until its status is set to `active`, which publishes this\ndesign. On a form that is already `active` the saved design is not public until the form is paused and\nset to `active` again. Saving a design does not consume AI credits.",
    "method": "PATCH",
    "path": "/api/reach/v1/profiles/{profileUuid}/forms/{formUuid}/template",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "formUuid": {
          "type": "string",
          "description": "Form uuid parameter"
        },
        "content": {
          "type": "string",
          "description": "HTML of the form design. After sanitizing it must still contain a form container\n(`data-reach-form`), an email input (`data-reach-field=\"email\"`) and a submit button\n(`data-reach-submit`)."
        }
      },
      "required": [
        "profileUuid",
        "formUuid",
        "content"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "content"
    ]
  },
  {
    "name": "reach_profiles_list",
    "title": "List Profiles",
    "annotations": {
      "title": "List Profiles",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "This endpoint returns all profiles available to the client, including their basic information.\n\nProfiles are grouped by plan. To add a profile to a plan, use the create profile endpoint with\nthe plan's `resource_id`; to rename one, use the rename profile endpoint.",
    "method": "GET",
    "path": "/api/reach/v1/profiles",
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
    "group": "reach"
  },
  {
    "name": "reach_profiles_create",
    "title": "Create profile",
    "annotations": {
      "title": "Create profile",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a new empty profile (workspace) on one of the customer's Reach plans.\n\nTake `resource_id` from a plan in the list profiles endpoint. A plan holds at most\n`limits.profiles_limit` profiles, and the profiles on one plan share its sending limits. Use\nthis when the customer wants a separate workspace, or when every existing profile is already\nused by another site, store or sending domain. Returns the new profile's `uuid`, which the\nother Reach endpoints take as `profileUuid`.\n\nFails with forbidden when the plan is not active or the API token is limited to one profile,\nwith not found when the plan is not the customer's, and with `422` when the plan already has\nthe maximum number of profiles. The new profile has no contacts, sending domain, connected\nsite or store - connect them with the connect endpoints. Profiles cannot be deleted through\nthe API.",
    "method": "POST",
    "path": "/api/reach/v1/profiles",
    "inputSchema": {
      "type": "object",
      "properties": {
        "resource_id": {
          "type": "integer",
          "description": "Resource ID of the plan, as returned by the list profiles endpoint.",
          "minimum": 1
        },
        "name": {
          "type": "string",
          "description": "Name shown to the customer. Without it Reach falls back to the brand name or domain.",
          "maxLength": 255
        }
      },
      "required": [
        "resource_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "resource_id",
      "name"
    ]
  },
  {
    "name": "reach_profiles_connected-sending-domain",
    "title": "Get connected sending domain",
    "annotations": {
      "title": "Get connected sending domain",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the sending domain connected to the profile, its verification status and any suspended\nsender addresses.\n\nCampaigns only go out once a domain is connected and active, so this is the cheapest way to\ncheck that precondition before building one. A profile with no domain connected returns the\nsame shape with every field set to `null`. For the individual MX, SPF, DKIM and DMARC records\nbehind the status, use the DNS status endpoint.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/domains",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_profiles_connect-sending-domain",
    "title": "Connect sending domain",
    "annotations": {
      "title": "Connect sending domain",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Connect a sending domain to the profile so emails can be sent from addresses on it.\n\nConnecting does not make the domain ready to send: check the DNS status endpoint next for\nrecords that are still missing. A domain the account owns or has already verified connects\nimmediately. Any other domain starts a TXT ownership verification and returns `409`;\ncomplete the verification in Reach, then retry. Returns `409`\n(`CONNECTED_TO_ANOTHER_PROFILE`) when another of the customer's profiles has the domain - to\nmove it, delete it from that profile first. Returns `422` when this profile already has a\ndomain, another customer has it, the domain is blocked, or its ownership cannot be verified.\nAn already connected domain is never replaced.\n\nOn success the sender address of draft and scheduled campaigns, and of published automation\nand double opt-in emails, moves onto the new domain in the background, keeping the part\nbefore the `@`.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/domains",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "domain": {
          "type": "string",
          "description": "domain parameter",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "domain"
    ]
  },
  {
    "name": "reach_profiles_delete-sending-domain",
    "title": "Delete sending domain",
    "annotations": {
      "title": "Delete sending domain",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Disconnect the sending domain from the profile.\n\nThe domain record is removed, so the profile has no sending domain afterwards and campaigns\ncannot be sent until a domain is connected again. Sender addresses already stored on\ncampaigns, automations and settings are left untouched and keep pointing at the removed\ndomain. A domain that is not connected to the profile also succeeds, so success is not proof\nthat anything was deleted. DNS records at the DNS provider are not removed. To switch\ndomains, delete this one and connect the new one. Confirm the domain with the customer\nbefore calling.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/domains",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "domain": {
          "type": "string",
          "description": "domain parameter",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "domain"
    ]
  },
  {
    "name": "reach_profiles_domain-dns-status",
    "title": "Get profile domain DNS status",
    "annotations": {
      "title": "Get profile domain DNS status",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the DNS configuration status for a profile's domain.\n\nThis endpoint reports the state of MX, SPF, DKIM and DMARC records, including the\nactual records found and the suggested records required for correct email delivery.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/domains/dns-status",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_profiles_list-plan-feature-access",
    "title": "List plan feature access",
    "annotations": {
      "title": "List plan feature access",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List which plan features the profile can use.\n\nThis is the feature lock matrix, not a usage quota. `available` means the feature can be\nused right now and `locked` means it is not part of the base plan, so an upgrade is needed.\nFor remaining emails, recipients and AI credits use the limits endpoint instead.\n\nWorth checking before building something that cannot be activated afterwards, such as an\nautomation on a plan without automation activation.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/features",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_profiles_remaining-plan-limits",
    "title": "Get remaining plan limits",
    "annotations": {
      "title": "Get remaining plan limits",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get how much of the plan is left for the current period.\n\nTwo things to keep in mind before you build alerting on this. The period is a calendar month\nrather than a billing anniversary, so the counters reset on the 1st no matter when the\nsubscription started. And usage is tracked per order, so every profile on the same order shares\none pool and reports the same numbers here. Only the current period is available, past usage is\nnot kept.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/limits",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_profiles_settings",
    "title": "Get profile settings",
    "annotations": {
      "title": "Get profile settings",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the profile's saved sender identity and brand details.\n\nRead the default sender before creating a campaign instead of asking the customer, and\nreuse the brand fields when generating email content. Any field can be `null` for a profile\nthat never filled its settings in. This does not check that the sending domain is\nverified, use the connected sending domain endpoint for that.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/settings",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_profiles_update-settings",
    "title": "Update profile settings",
    "annotations": {
      "title": "Update profile settings",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Change the profile's default sender and brand details.\n\nSend only the fields to change: every omitted field keeps its value, and `null` or an empty\nstring clears a text field. The default sender is what campaigns created afterwards start\nfrom; existing campaigns keep their own sender. `sender_email` is only the part before the\n`@`, because Reach combines it with the profile's connected sending domain, so an address\noutside that domain cannot be set. Connecting a sending domain is a separate endpoint and\na connected domain cannot be changed here. Returns the settings after the change.",
    "method": "PATCH",
    "path": "/api/reach/v1/profiles/{profileUuid}/settings",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "brand_name": {
          "type": "string",
          "description": "brand_name parameter",
          "maxLength": 50
        },
        "website_url": {
          "type": "string",
          "description": "website_url parameter",
          "maxLength": 2048
        },
        "business_address": {
          "type": "string",
          "description": "business_address parameter",
          "maxLength": 120
        },
        "privacy_policy_url": {
          "type": "string",
          "description": "privacy_policy_url parameter",
          "maxLength": 2048
        },
        "accent_color": {
          "type": "string",
          "description": "accent_color parameter"
        },
        "button_color": {
          "type": "string",
          "description": "button_color parameter"
        },
        "background_color": {
          "type": "string",
          "description": "background_color parameter"
        },
        "text_color": {
          "type": "string",
          "description": "text_color parameter"
        },
        "links_color": {
          "type": "string",
          "description": "links_color parameter"
        },
        "button_text": {
          "type": "string",
          "description": "Button text colour."
        },
        "button_corners": {
          "type": "integer",
          "description": "button_corners parameter",
          "minimum": 0,
          "maximum": 100
        },
        "font_family": {
          "type": "string",
          "description": "font_family parameter",
          "maxLength": 100
        },
        "heading_font_family": {
          "type": "string",
          "description": "heading_font_family parameter",
          "maxLength": 100
        },
        "logo_url": {
          "type": "string",
          "description": "Public image URL. Logo uploads are not supported.",
          "maxLength": 2048
        },
        "social_links": {
          "type": "array",
          "description": "social_links parameter",
          "items": {
            "type": "string",
            "description": "social_links parameter",
            "maxLength": 2048
          }
        },
        "socials": {
          "type": "object",
          "description": "Social profile links keyed by platform.",
          "properties": {}
        },
        "about": {
          "type": "string",
          "description": "about parameter",
          "maxLength": 1000
        },
        "keywords": {
          "type": "array",
          "description": "keywords parameter",
          "items": {
            "type": "string",
            "description": "keywords parameter",
            "maxLength": 100
          }
        },
        "topics": {
          "type": "array",
          "description": "topics parameter",
          "items": {
            "type": "string",
            "description": "topics parameter",
            "maxLength": 100
          }
        },
        "selling_points": {
          "type": "array",
          "description": "selling_points parameter",
          "items": {
            "type": "string",
            "description": "selling_points parameter",
            "maxLength": 255
          }
        },
        "sender_name": {
          "type": "string",
          "description": "Default sender name. Letters, numbers and spaces only.",
          "maxLength": 50
        },
        "sender_email": {
          "type": "string",
          "description": "Part of the default sender address before the `@`, for example `hello`. Never send a\nfull address: Reach adds the profile's connected sending domain itself.",
          "maxLength": 64
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "brand_name",
      "website_url",
      "business_address",
      "privacy_policy_url",
      "accent_color",
      "button_color",
      "background_color",
      "text_color",
      "links_color",
      "button_text",
      "button_corners",
      "font_family",
      "heading_font_family",
      "logo_url",
      "social_links",
      "socials",
      "about",
      "keywords",
      "topics",
      "selling_points",
      "sender_name",
      "sender_email"
    ]
  },
  {
    "name": "reach_profiles_rename",
    "title": "Rename profile",
    "annotations": {
      "title": "Rename profile",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Rename a profile (workspace).\n\nTake `profileUuid` from the list profiles endpoint. The name is only a label shown to the\ncustomer: it does not change the profile's sending domain, brand details, connected sites,\nstore or contacts. To change the brand details use the update profile settings endpoint.\nFails with not found when the profile is not the customer's.",
    "method": "PATCH",
    "path": "/api/reach/v1/profiles/{profileUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "name": {
          "type": "string",
          "description": "name parameter",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "name"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "name"
    ]
  },
  {
    "name": "reach_integrations_connect-ecommerce-store",
    "title": "Connect Ecommerce store",
    "annotations": {
      "title": "Connect Ecommerce store",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Connect one of the customer's eCommerce stores to the profile, so Reach receives its\ncustomers and orders.\n\nTake `store_id` from the list eCommerce stores endpoint. Fails with not found\n(`ECOMMERCE_STORE_NOT_FOUND`) when the store is not one of the customer's own stores, also\nwhen the eCommerce service cannot be reached. Fails with a conflict\n(`CONNECTED_TO_ANOTHER_PROFILE`) when the store is connected to another of the customer's\nprofiles - to move it, disconnect it from that profile first - and with a conflict\n(`ECOMMERCE_CONNECTION_ALREADY_EXISTS`) when this profile already has a store or another\ncustomer has this store.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/ecommerce/stores/{storeId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "storeId": {
          "type": "string",
          "description": "Hostinger eCommerce store ID, as returned by the eCommerce stores list",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "storeId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_integrations_disconnect-ecommerce-store",
    "title": "Disconnect Ecommerce store",
    "annotations": {
      "title": "Disconnect Ecommerce store",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Disconnect an eCommerce store from the profile.\n\nReach stops receiving the store's customers and orders, and its products and coupons are\nremoved from Reach; contacts and past orders stay. Take `store_id` from the list eCommerce\nstores endpoint; for a store that is `connected_to_other_profile`, call this with that\nprofile. Also succeeds when the store is not connected to this profile, so success is not\nproof that anything was disconnected. To move the store to another plan, connect it to the\nnew profile afterwards. Confirm the store and the plan with the customer before calling.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/ecommerce/stores/{storeId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "storeId": {
          "type": "string",
          "description": "Hostinger eCommerce store ID, as returned by the eCommerce stores list",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "storeId"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_integrations_list-ecommerce-stores",
    "title": "List Ecommerce stores",
    "annotations": {
      "title": "List Ecommerce stores",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get all of the customer's Hostinger eCommerce stores, each with its `store_id` and\n`connection_status` for the profile in the path.\n\nA store is connected to at most one profile. `connected_to_other_profile` does not name that\nprofile - call this for each profile to find it. The list is empty, not an error, when the\neCommerce service cannot be reached. Pass `store_id` to the connect or disconnect eCommerce\nstore endpoint.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/ecommerce/stores",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_templates_list-email",
    "title": "List email templates",
    "annotations": {
      "title": "List email templates",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a list of the email templates in a profile, most recently updated first.\n\nTemplates are the reusable email bodies a campaign is built from. The list is not paginated\nand only the metadata is returned, without the HTML content. Use the `uuid` of a template\nas the `template_uuid` when creating a campaign. To read one template's HTML use the get\nemail template endpoint, and only when the content itself is needed.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/templates",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_templates_create-email",
    "title": "Create an email template",
    "annotations": {
      "title": "Create an email template",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create an email template in a profile.\n\nThe template holds the HTML body a campaign reuses, so it can be created before any\ncampaign exists. Only the template metadata comes back - keep the returned `uuid` to\nreference it as the `template_uuid` of a campaign.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/templates",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "template_content": {
          "type": "string",
          "description": "The email body as HTML. It is sanitised before it is stored, so the saved template\ncan differ from what was sent - inline any styles the email clients need and keep\nthe markup self-contained."
        },
        "title": {
          "type": "string",
          "description": "Name the template is listed under. Not shown to the recipients.",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "template_content"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "template_content",
      "title"
    ]
  },
  {
    "name": "reach_templates_email",
    "title": "Get email template",
    "annotations": {
      "title": "Get email template",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get one email template of the profile with its full HTML in `template_content`.\n\nA campaign's email content is its template: to read what a campaign sends, get the campaign\nand pass its `template_uuid` here. The HTML can be large, so fetch it only when the content\nitself is needed, never to browse or pick templates - the list email templates endpoint does\nthat without content. Personalization tags such as `{{name}}` come back unrendered.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/templates/{templateUuid}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "templateUuid": {
          "type": "string",
          "description": "Template uuid parameter"
        }
      },
      "required": [
        "profileUuid",
        "templateUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_integrations_list-connected-websites",
    "title": "List connected websites",
    "annotations": {
      "title": "List connected websites",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get the websites connected to the profile, each with its `domain` and `platform_type`.\n\nA domain is connected to at most one profile, so to find which plan a site is on, call this\nfor each profile. Only connected sites are listed, not every website the customer owns, and\neCommerce stores are not included - use the list eCommerce stores endpoint for those. Pass\n`domain` to the disconnect WordPress site or disconnect AI Website Builder site endpoint.",
    "method": "GET",
    "path": "/api/reach/v1/profiles/{profileUuid}/websites",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        }
      },
      "required": [
        "profileUuid"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach"
  },
  {
    "name": "reach_integrations_connect-ai-website-builder-site",
    "title": "Connect AI Website Builder site",
    "annotations": {
      "title": "Connect AI Website Builder site",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Connect an AI Website Builder site the customer built manually to the profile, so its\nsubscribers flow into Reach.\n\nFails with not found when the customer owns no AI Website Builder site with that domain.\nFails with a conflict (`CONNECTED_TO_ANOTHER_PROFILE`) when the site is connected to another\nof the customer's profiles - to move it, disconnect it from that profile first - with\n`DOMAIN_ALREADY_EXISTS` when this profile already has the site, and with\n`WEBSITE_CONNECTION_ALREADY_EXISTS` when this profile already has another AI Website Builder\nsite.\nThe eCommerce store selling on the site, if it is not connected anywhere, is connected too.\nWordPress sites and sites made with the agentic AI Website Builder cannot be connected here.",
    "method": "POST",
    "path": "/api/reach/v1/profiles/{profileUuid}/websites/website-builder",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "domain": {
          "type": "string",
          "description": "domain parameter",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "domain"
    ]
  },
  {
    "name": "reach_integrations_disconnect-ai-website-builder-site",
    "title": "Disconnect AI Website Builder site",
    "annotations": {
      "title": "Disconnect AI Website Builder site",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Disconnect an AI Website Builder site from the profile; the site stops sending subscribers\nto Reach.\n\nTake `domain` from the list connected websites endpoint. Works for a site that was already\ndeleted in the builder. Fails with not found when the domain is not connected to this\nprofile. Contacts and any connected eCommerce store stay. The site stays disconnected until\nit is connected again, so confirm the site and the plan with the customer before calling.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/websites/website-builder",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "domain": {
          "type": "string",
          "description": "domain parameter",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "domain"
    ]
  },
  {
    "name": "reach_integrations_disconnect-wordpress-site",
    "title": "Disconnect WordPress site",
    "annotations": {
      "title": "Disconnect WordPress site",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Disconnect a WordPress site from the profile.\n\nThe Reach plugin on the site stops sending subscribers and store data, and the site's\nproducts and coupons are removed from Reach; contacts and past orders stay. Take `domain`\nfrom the list connected websites endpoint. Fails with not found when the domain is not\nconnected to this profile. This cannot be undone through the API - the customer reconnects\nfrom the WordPress plugin - so confirm the site and the plan with the customer before calling.",
    "method": "DELETE",
    "path": "/api/reach/v1/profiles/{profileUuid}/websites/wordpress",
    "inputSchema": {
      "type": "object",
      "properties": {
        "profileUuid": {
          "type": "string",
          "description": "Profile uuid parameter"
        },
        "domain": {
          "type": "string",
          "description": "domain parameter",
          "maxLength": 255
        }
      },
      "required": [
        "profileUuid",
        "domain"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "reach",
    "bodyParameters": [
      "domain"
    ]
  }
];
export default tools;
