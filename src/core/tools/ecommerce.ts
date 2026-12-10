// Auto-generated tool list for group: ecommerce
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
    "name": "ecommerce_discounts_list",
    "title": "List discounts",
    "annotations": {
      "title": "List discounts",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List a store's discounts. Filter by free text over code and name, or by disabled state.\nAmounts for fixed discounts are integers in the smallest currency unit; percentage\ndiscounts carry a whole-number value between 1 and 100.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/discounts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list discounts for."
        },
        "q": {
          "type": "string",
          "description": "Free-text search over discount code and name."
        },
        "is_disabled": {
          "type": "string",
          "description": "Filter by disabled state.",
          "enum": [
            "true",
            "false"
          ]
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_discounts_create",
    "title": "Create a discount",
    "annotations": {
      "title": "Create a discount",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a discount for a store. Fixed discounts take an amount in the smallest currency\nunit (e.g. $10 is 1000); percentage discounts take a whole-number value between 1 and 100.\nFree-shipping discounts ignore value. Returns the created discount.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/discounts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to create the discount for."
        },
        "code": {
          "type": "string",
          "description": "The discount code customers enter at checkout.",
          "minLength": 1,
          "maxLength": 255
        },
        "name": {
          "type": "string",
          "description": "A human-friendly discount name.",
          "minLength": 1,
          "maxLength": 255
        },
        "type": {
          "type": "string",
          "description": "The discount type.",
          "enum": [
            "percentage",
            "fixed",
            "free_shipping"
          ]
        },
        "value": {
          "type": "integer",
          "description": "For percentage discounts a whole number 1-100; for fixed discounts an amount in the smallest currency unit (e.g. $10 is 1000). Ignored for free_shipping.",
          "minimum": 0
        },
        "allocation": {
          "type": "string",
          "description": "Whether the discount applies to the cart total or to each eligible item.",
          "enum": [
            "total",
            "item"
          ]
        },
        "starts_at": {
          "type": "string",
          "description": "When the discount becomes active. A bare date (2026-11-27) anchors to time_zone. Defaults to now when omitted.",
          "format": "date-time"
        },
        "ends_at": {
          "type": "string",
          "description": "When the discount expires. A bare date runs to the end of that day in time_zone. Never expires when omitted.",
          "format": "date-time"
        },
        "usage_limit": {
          "type": "integer",
          "description": "Maximum number of times the discount can be redeemed.",
          "minimum": 1
        },
        "min_cart_value": {
          "type": "integer",
          "description": "Minimum cart value in the smallest currency unit required for the discount to apply.",
          "minimum": 1
        },
        "time_zone": {
          "type": "string",
          "description": "IANA time zone used to interpret starts_at and ends_at."
        }
      },
      "required": [
        "store_id",
        "code",
        "type",
        "value"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "code",
      "name",
      "type",
      "value",
      "allocation",
      "starts_at",
      "ends_at",
      "usage_limit",
      "min_cart_value",
      "time_zone"
    ]
  },
  {
    "name": "ecommerce_miscellaneous_custom-storefront-setup-instructions",
    "title": "Get custom storefront setup instructions",
    "annotations": {
      "title": "Get custom storefront setup instructions",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve step-by-step setup instructions, formatted as Markdown, for connecting a custom sales\nchannel to your store and keeping your catalog, orders, shipping and payments in sync through\nthe Ecommerce API.",
    "method": "GET",
    "path": "/api/ecommerce/v1/miscellaneous/custom-storefront-instructions",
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
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_orders_cancel",
    "title": "Cancel an order",
    "annotations": {
      "title": "Cancel an order",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Cancel the order and optionally email the customer. Returns the updated order summary.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/cancel",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the order."
        },
        "order_id": {
          "type": "string",
          "description": "The ID of the order to cancel."
        },
        "notify_customer": {
          "type": "boolean",
          "description": "Whether to email the customer about the cancellation. Defaults to true."
        }
      },
      "required": [
        "store_id",
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "notify_customer"
    ]
  },
  {
    "name": "ecommerce_orders_fulfil",
    "title": "Fulfil an order",
    "annotations": {
      "title": "Fulfil an order",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a fulfilment for the order and attach tracking in one call. Omit items to fulfil\nevery remaining unfulfilled item. Returns the updated order summary.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}/fulfill",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the order."
        },
        "order_id": {
          "type": "string",
          "description": "The ID of the order to fulfil."
        },
        "items": {
          "type": "array",
          "description": "Line items to fulfil. Omit to fulfil every remaining unfulfilled item.",
          "items": {
            "type": "object",
            "description": "items parameter",
            "properties": {
              "line_item_id": {
                "type": "string",
                "description": "The line item to fulfil, from the order detail items[].id."
              },
              "quantity": {
                "type": "integer",
                "description": "Quantity of the line item to fulfil.",
                "minimum": 1
              }
            },
            "required": [
              "line_item_id",
              "quantity"
            ]
          }
        },
        "tracking_number": {
          "type": "string",
          "description": "Carrier tracking number for the shipment.",
          "maxLength": 255
        },
        "tracking_url": {
          "type": "string",
          "description": "Public tracking URL for the shipment. Requires tracking_number.",
          "maxLength": 2048
        },
        "notify_customer": {
          "type": "boolean",
          "description": "Whether to email the customer about the fulfilment. Defaults to true."
        }
      },
      "required": [
        "store_id",
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "items",
      "tracking_number",
      "tracking_url",
      "notify_customer"
    ]
  },
  {
    "name": "ecommerce_orders_list-store",
    "title": "List store orders",
    "annotations": {
      "title": "List store orders",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List a store's orders newest first as summaries. Filter by status, payment or fulfilment\nstatus, customer email, order number or a free-text query. Amounts are in the smallest\ncurrency unit. Retrieve a single order for its line items, addresses and fulfilments.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list orders for."
        },
        "status": {
          "type": "array",
          "description": "Order statuses to include.",
          "items": {
            "type": "string",
            "description": "status parameter",
            "enum": [
              "pending",
              "completed",
              "archived",
              "canceled",
              "requires_action"
            ]
          }
        },
        "payment_status": {
          "type": "array",
          "description": "Payment statuses to include. A paid order is \"captured\".",
          "items": {
            "type": "string",
            "description": "payment_status parameter",
            "enum": [
              "not_paid",
              "awaiting",
              "captured",
              "partially_refunded",
              "refunded",
              "canceled",
              "requires_action",
              "not_required"
            ]
          }
        },
        "fulfillment_status": {
          "type": "array",
          "description": "Fulfilment statuses to include.",
          "items": {
            "type": "string",
            "description": "fulfillment_status parameter",
            "enum": [
              "not_fulfilled",
              "partially_fulfilled",
              "fulfilled",
              "partially_shipped",
              "shipped",
              "partially_returned",
              "returned",
              "canceled",
              "requires_action"
            ]
          }
        },
        "email": {
          "type": "string",
          "description": "Customer email, matched exactly."
        },
        "display_id": {
          "type": "string",
          "description": "The order number the merchant and customer see."
        },
        "q": {
          "type": "string",
          "description": "Free-text search over customer name, email, order number and line items."
        },
        "created_at_from": {
          "type": "string",
          "description": "Earliest creation time to include, inclusive. Accepts a date or ISO date-time (UTC)."
        },
        "created_at_to": {
          "type": "string",
          "description": "Latest creation time to include, inclusive. A bare date covers that whole day."
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_orders_retrieve",
    "title": "Retrieve an order",
    "annotations": {
      "title": "Retrieve an order",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve one order in full: line items (each with the id the fulfil endpoint needs),\naddresses, the totals breakdown and fulfilments with tracking. Amounts are in the\nsmallest currency unit.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/orders/{order_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the order."
        },
        "order_id": {
          "type": "string",
          "description": "The ID of the order to retrieve."
        }
      },
      "required": [
        "store_id",
        "order_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_payments_enable-manual-method",
    "title": "Enable manual payment method",
    "annotations": {
      "title": "Enable manual payment method",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Enable a manual payment method so the store can accept orders without an online payment provider.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/payment-methods/manual",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to enable manual payment for."
        },
        "title": {
          "type": "string",
          "description": "Optional display name shown to customers at checkout.",
          "maxLength": 255
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "title"
    ]
  },
  {
    "name": "ecommerce_payments_create-provider-connect-link",
    "title": "Create a payment provider connect link",
    "annotations": {
      "title": "Create a payment provider connect link",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create an onboarding link for connecting a payment gateway to the store. Returns the gateway\nonboarding URL for the merchant to open and a deep-link into the store admin.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/payment-providers/{provider_id}/connect-link",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to connect the payment provider to."
        },
        "provider_id": {
          "type": "string",
          "description": "The ID of the payment gateway to connect, e.g. stripe."
        }
      },
      "required": [
        "store_id",
        "provider_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_payments_list-store-providers",
    "title": "List store payment providers",
    "annotations": {
      "title": "List store payment providers",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List a store's payment providers, split into providers already connected to the store and\ngateways available to install. Never exposes gateway credentials, secrets, or configuration.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/payment-providers",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list payment providers for."
        },
        "include_currency_unsupported": {
          "type": "boolean",
          "description": "Include gateways that do not support the store currency in the available list."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_products_create-image-upload-url",
    "title": "Create a product image upload URL",
    "annotations": {
      "title": "Create a product image upload URL",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Returns a signed URL to upload a product image to (multipart/form-data POST). Then call the\nattach-image endpoint with the returned object_name to scan and attach it to the product.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/images/upload-url",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store the product belongs to."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product the image will be attached to."
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_products_delete",
    "title": "Delete a product",
    "annotations": {
      "title": "Delete a product",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a product and its variants from the store. A subscription product with active\nsubscribers is archived instead of deleted so its data stays available.",
    "method": "DELETE",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to delete."
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_products_update",
    "title": "Update a product",
    "annotations": {
      "title": "Update a product",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Update a product's name, description, status, SEO settings or collections. Set status to\npublished to make it buyable, draft to hide it, or archived to retire it. SEO settings (title,\ndescription, slug) left out keep their values. collection_changes adds or removes collections\nwithout touching the others. Variants, prices and inventory are managed through the variant\nendpoints, not here. Returns the updated product summary.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to update."
        },
        "name": {
          "type": "string",
          "description": "The product name.",
          "maxLength": 255
        },
        "description": {
          "type": "string",
          "description": "The product description.",
          "maxLength": 5000
        },
        "status": {
          "type": "string",
          "description": "Set \"published\" to make the product buyable, \"draft\" to hide it, or \"archived\" to retire it.",
          "enum": [
            "draft",
            "published",
            "archived"
          ]
        },
        "seo_settings": {
          "type": "object",
          "description": "Search-engine settings to change. Send at least one field; omitted fields keep their current values.",
          "minProperties": 1,
          "properties": {
            "title": {
              "type": "string",
              "description": "Search-engine title for the product page.",
              "minLength": 1,
              "maxLength": 255
            },
            "description": {
              "type": "string",
              "description": "Search-engine description for the product page.",
              "maxLength": 1000
            },
            "slug": {
              "type": "string",
              "description": "URL slug of the product page. Lowercase letters, digits and dashes.",
              "pattern": "^[a-z0-9-]+$",
              "minLength": 1,
              "maxLength": 150
            }
          }
        },
        "collection_changes": {
          "type": "object",
          "description": "Adds the product to or removes it from collections without touching its other collections. Send at least one collection in add or remove.",
          "minProperties": 1,
          "properties": {
            "add": {
              "type": "array",
              "description": "Collections to add the product to. Every id must exist in the store.",
              "maxItems": 100,
              "items": {
                "type": "object",
                "description": "add parameter",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "The collection id."
                  }
                },
                "required": [
                  "id"
                ]
              }
            },
            "remove": {
              "type": "array",
              "description": "Collections to take the product out of. Ids the product is not in are ignored.",
              "maxItems": 100,
              "items": {
                "type": "object",
                "description": "remove parameter",
                "properties": {
                  "id": {
                    "type": "string",
                    "description": "The collection id."
                  }
                },
                "required": [
                  "id"
                ]
              }
            }
          }
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "description",
      "status",
      "seo_settings",
      "collection_changes"
    ]
  },
  {
    "name": "ecommerce_products_create-digital",
    "title": "Create digital product",
    "annotations": {
      "title": "Create digital product",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a published digital product with a single variant and an optional external download link.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/digital",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to create the product in."
        },
        "name": {
          "type": "string",
          "description": "The product name.",
          "maxLength": 255
        },
        "price": {
          "type": "integer",
          "description": "Price in the smallest currency unit (e.g. cents). Must be positive.",
          "minimum": 1
        },
        "description": {
          "type": "string",
          "description": "The product description.",
          "maxLength": 5000
        },
        "currency": {
          "type": "string",
          "description": "ISO 4217 currency code. Defaults to the store's default currency when omitted.",
          "minLength": 3,
          "maxLength": 3
        },
        "download_url": {
          "type": "string",
          "description": "Optional external download link delivered to the customer after purchase.",
          "maxLength": 2048
        }
      },
      "required": [
        "store_id",
        "name",
        "price"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "price",
      "description",
      "currency",
      "download_url"
    ]
  },
  {
    "name": "ecommerce_products_list",
    "title": "List products",
    "annotations": {
      "title": "List products",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List a store's products newest first as lean summaries (name, status, thumbnail, variant\ncount and price range). Prices are integers in the smallest currency unit and live on\nvariants. Filter by status, free text or a set of product ids. Use include=variants to\nembed each product's variants with prices and inventory, and include=media to embed its media.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/products",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list products for."
        },
        "product_ids": {
          "type": "array",
          "description": "Restrict to these product ids. Doubles as a single-product lookup. Up to 200 ids.",
          "items": {
            "type": "string",
            "description": "product_ids parameter"
          }
        },
        "status": {
          "type": "array",
          "description": "Product statuses to include.",
          "items": {
            "type": "string",
            "description": "status parameter",
            "enum": [
              "draft",
              "proposed",
              "published",
              "rejected",
              "archived"
            ]
          }
        },
        "q": {
          "type": "string",
          "description": "Free-text search over product title and SKU."
        },
        "include": {
          "type": "array",
          "description": "Opt-in heavy data: \"variants\" embeds each product's variants; \"media\" embeds its media.",
          "items": {
            "type": "string",
            "description": "include parameter",
            "enum": [
              "variants",
              "media"
            ]
          }
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_products_create-physical",
    "title": "Create physical product",
    "annotations": {
      "title": "Create physical product",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a published physical product with a single variant priced in the store currency.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/physical",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to create the product in."
        },
        "name": {
          "type": "string",
          "description": "The product name.",
          "maxLength": 255
        },
        "price": {
          "type": "integer",
          "description": "Price in the smallest currency unit (e.g. cents). Must be positive.",
          "minimum": 1
        },
        "description": {
          "type": "string",
          "description": "The product description.",
          "maxLength": 5000
        },
        "currency": {
          "type": "string",
          "description": "ISO 4217 currency code. Defaults to the store's default currency when omitted.",
          "minLength": 3,
          "maxLength": 3
        },
        "seo_settings": {
          "type": "object",
          "description": "Search-engine settings. Omitted fields are generated from the name and description; a slug already in use gets a numeric suffix. Send at least one field.",
          "minProperties": 1,
          "properties": {
            "title": {
              "type": "string",
              "description": "Search-engine title for the product page.",
              "minLength": 1,
              "maxLength": 255
            },
            "description": {
              "type": "string",
              "description": "Search-engine description for the product page.",
              "maxLength": 1000
            },
            "slug": {
              "type": "string",
              "description": "URL slug of the product page. Lowercase letters, digits and dashes.",
              "pattern": "^[a-z0-9-]+$",
              "minLength": 1,
              "maxLength": 150
            }
          }
        }
      },
      "required": [
        "store_id",
        "name",
        "price"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "price",
      "description",
      "currency",
      "seo_settings"
    ]
  },
  {
    "name": "ecommerce_products_upload-and-attach-image",
    "title": "Upload and attach a product image",
    "annotations": {
      "title": "Upload and attach a product image",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Fetch a raster image (JPEG, PNG, GIF or WebP, max 15MB) from a URL and attach it to a product in a\nsingle call. Image downloads require HTTPS on port 443 without embedded credentials. At most one redirect\nis allowed, and its destination must meet the same requirements. Private or reserved network\ndestinations, unsupported URLs and longer redirect chains are rejected. The image is virus-scanned\nand validated by content, then stored on the CDN. Set is_thumbnail to make it the product's primary image.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/images",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store the product belongs to."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to attach the image to."
        },
        "image_url": {
          "type": "string",
          "description": "Publicly reachable URL of a raster image (JPEG, PNG, GIF or WebP), maximum 15MB. Fetching\nthe image requires HTTPS on port 443 without embedded credentials. At most one redirect\nis allowed; its destination must meet the same URL requirements. Private or reserved\nnetwork destinations, unsupported URLs and longer redirect chains are rejected. The image\nis fetched, virus-scanned and validated by content, then stored on the CDN. SVG is not\naccepted. Provide either this or object_name.",
          "maxLength": 2048
        },
        "object_name": {
          "type": "string",
          "description": "Key returned by the upload-url endpoint. Provide this instead of image_url to attach an uploaded image.",
          "maxLength": 1024
        },
        "is_thumbnail": {
          "type": "boolean",
          "description": "When true, the image becomes the product's thumbnail (primary image). When omitted, it becomes the\nthumbnail only if the product does not have one yet."
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "image_url",
      "object_name",
      "is_thumbnail"
    ]
  },
  {
    "name": "ecommerce_sales-channels_list",
    "title": "List sales channels",
    "annotations": {
      "title": "List sales channels",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List a store's active sales channels with their full metadata.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/sales-channels",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to list sales channels for."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_sales-channels_create",
    "title": "Create a sales channel",
    "annotations": {
      "title": "Create a sales channel",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a sales channel for a store. A \"custom\" channel is headless: build your own frontend and keep\nyour catalog, orders, shipping and payments in sync through the Ecommerce API. A \"quick-link\" channel\nis a hosted one-page store whose handle is auto-generated.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/sales-channels",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to create the sales channel for."
        },
        "type": {
          "type": "string",
          "description": "Sales channel type. \"custom\" is a headless channel: it requires a name and takes an optional public url.\n\"quick-link\" is a one-page store whose handle is auto-generated; it supports neither name nor url.",
          "enum": [
            "custom",
            "quick-link"
          ]
        },
        "name": {
          "type": "string",
          "description": "Merchant-facing custom name. Required for custom channels; not supported for quick-link.",
          "maxLength": 100
        },
        "url": {
          "type": "string",
          "description": "Optional public url for the channel. Custom channels only; not supported for quick-link.",
          "maxLength": 2048
        }
      },
      "required": [
        "store_id",
        "type"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "type",
      "name",
      "url"
    ]
  },
  {
    "name": "ecommerce_sales-channels_update",
    "title": "Update sales channel",
    "annotations": {
      "title": "Update sales channel",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Update a custom sales channel. The merchant-facing `name` and the public `url`\n(returned as the channel `domain`) can be changed. Pass `null` to clear a value.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/sales-channels/{sales_channel_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the sales channel."
        },
        "sales_channel_id": {
          "type": "string",
          "description": "The ID of the sales channel to update."
        },
        "name": {
          "type": "string",
          "description": "Merchant-facing custom name shown in the sales channels list. Pass null to clear it.",
          "maxLength": 100
        },
        "url": {
          "type": "string",
          "description": "Public address where the custom sales channel lives. Pass null to clear it.",
          "maxLength": 2048
        }
      },
      "required": [
        "store_id",
        "sales_channel_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "url"
    ]
  },
  {
    "name": "ecommerce_shipping_set-store",
    "title": "Set store shipping",
    "annotations": {
      "title": "Set store shipping",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Set the flat-rate shipping price for a store, creating the shipping zone if it does not exist yet.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/shipping",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to configure shipping for."
        },
        "price": {
          "type": "integer",
          "description": "Flat shipping rate in the smallest currency unit (e.g. cents). Use 0 for free shipping.",
          "minimum": 0
        }
      },
      "required": [
        "store_id",
        "price"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "price"
    ]
  },
  {
    "name": "ecommerce_stores_delete",
    "title": "Delete store",
    "annotations": {
      "title": "Delete store",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Soft-delete a store owned by your account.\n\nThe underlying store data is preserved; only the store is marked as deleted.",
    "method": "DELETE",
    "path": "/api/ecommerce/v1/stores/{store_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to delete."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_stores_list",
    "title": "Get stores",
    "annotations": {
      "title": "Get stores",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Retrieve the stores associated with your account.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores",
    "inputSchema": {
      "type": "object",
      "properties": {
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
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_stores_create",
    "title": "Create store",
    "annotations": {
      "title": "Create store",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Create a new store for your account.\n\nA primary sales channel is created alongside the store.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores",
    "inputSchema": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string",
          "description": "name parameter",
          "maxLength": 255
        },
        "country_code": {
          "type": "string",
          "description": "ISO 3166-1 alpha-2 country code.",
          "minLength": 2,
          "maxLength": 2
        },
        "company_email": {
          "type": "string",
          "description": "company_email parameter"
        },
        "company_name": {
          "type": "string",
          "description": "company_name parameter"
        },
        "language": {
          "type": "string",
          "description": "ISO 639-1 language code.",
          "minLength": 2,
          "maxLength": 2
        },
        "sales_channel": {
          "type": "object",
          "description": "sales_channel parameter",
          "properties": {
            "type": {
              "type": "string",
              "description": "Sales channel type. Only \"custom\" channels can be created via the API.",
              "enum": [
                "custom"
              ]
            },
            "external_id": {
              "type": "string",
              "description": "External identifier for the sales channel.",
              "maxLength": 255
            }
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
    "group": "ecommerce",
    "bodyParameters": [
      "name",
      "country_code",
      "company_email",
      "company_name",
      "language",
      "sales_channel"
    ]
  },
  {
    "name": "ecommerce_stores_metadata",
    "title": "Get store metadata",
    "annotations": {
      "title": "Get store metadata",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a store's readiness metadata: whether payment methods and shipping are configured,\nplus its default currency. Useful to verify prerequisites before building a storefront.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/metadata",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store to read metadata for."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_product-variants_update-in-batch",
    "title": "Update product variants in batch",
    "annotations": {
      "title": "Update product variants in batch",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Update up to 100 existing variants in place by id — title, SKU, inventory, stock tracking\nand prices. Variants omitted from the request are left untouched. Prices replace the variant's\nexisting prices in full. Returns the updated variants.",
    "method": "PATCH",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants/batch",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product whose variants are being updated."
        },
        "variants": {
          "type": "array",
          "description": "Variants to update in place by id, up to 100. Variants omitted from the list are left untouched.",
          "minItems": 1,
          "maxItems": 100,
          "items": {
            "type": "object",
            "description": "variants parameter",
            "properties": {
              "variant_id": {
                "type": "string",
                "description": "The id of the variant to update."
              },
              "title": {
                "type": "string",
                "description": "The variant title.",
                "minLength": 1,
                "maxLength": 255
              },
              "sku": {
                "type": "string",
                "description": "The variant SKU.",
                "maxLength": 255
              },
              "inventory_quantity": {
                "type": "integer",
                "description": "Units in stock.",
                "minimum": 0
              },
              "manage_inventory": {
                "type": "boolean",
                "description": "Whether stock is tracked for this variant."
              },
              "prices": {
                "type": "array",
                "description": "The full list of prices for the variant, replacing the existing ones. A free item is amount: 0.",
                "minItems": 1,
                "maxItems": 50,
                "items": {
                  "type": "object",
                  "description": "prices parameter",
                  "properties": {
                    "amount": {
                      "type": "integer",
                      "description": "Price in the smallest currency unit (e.g. cents).",
                      "minimum": 0
                    },
                    "sale_amount": {
                      "type": "integer",
                      "description": "Optional sale price in the smallest currency unit; must be lower than amount.",
                      "minimum": 0
                    },
                    "currency": {
                      "type": "string",
                      "description": "ISO 4217 currency code. Defaults to the store's default currency.",
                      "minLength": 3,
                      "maxLength": 3
                    }
                  },
                  "required": [
                    "amount"
                  ]
                }
              }
            },
            "required": [
              "variant_id"
            ]
          }
        }
      },
      "required": [
        "store_id",
        "product_id",
        "variants"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "variants"
    ]
  },
  {
    "name": "ecommerce_product-variants_delete",
    "title": "Delete a product variant",
    "annotations": {
      "title": "Delete a product variant",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a single variant from the product.",
    "method": "DELETE",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants/{variant_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product that owns the variant."
        },
        "variant_id": {
          "type": "string",
          "description": "The ID of the variant to delete."
        }
      },
      "required": [
        "store_id",
        "product_id",
        "variant_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_product-variants_list",
    "title": "List product variants",
    "annotations": {
      "title": "List product variants",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List a product's variants, ordered by rank, with their options, prices and inventory.\nPrices are integers in the smallest currency unit and live on variants.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to list variants for."
        },
        "page": {
          "type": "integer",
          "description": "Page number"
        }
      },
      "required": [
        "store_id",
        "product_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_product-variants_create",
    "title": "Create a product variant",
    "annotations": {
      "title": "Create a product variant",
      "readOnlyHint": false,
      "destructiveHint": false
    },
    "description": "Add a variant to a product along one or more option dimensions (e.g. Size, Color). Options\nmissing from the product are created automatically; provide a value for every option the\nproduct already has. Prices are integers in the smallest currency unit and default to the\nstore currency. Returns the created variant.",
    "method": "POST",
    "path": "/api/ecommerce/v1/stores/{store_id}/products/{product_id}/variants",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "The ID of the store that owns the product."
        },
        "product_id": {
          "type": "string",
          "description": "The ID of the product to add the variant to."
        },
        "title": {
          "type": "string",
          "description": "The variant title. Defaults to the option values joined with ' / ' (e.g. 'Red / L').",
          "maxLength": 255
        },
        "sku": {
          "type": "string",
          "description": "The variant SKU.",
          "maxLength": 255
        },
        "options": {
          "type": "array",
          "description": "Option name/value pairs that distinguish this variant, e.g. [{name: Size, value: M}]. Options missing from the product are created; provide a value for every option the product already has.",
          "minItems": 1,
          "maxItems": 10,
          "items": {
            "type": "object",
            "description": "options parameter",
            "properties": {
              "name": {
                "type": "string",
                "description": "Option name, e.g. Size.",
                "minLength": 1,
                "maxLength": 255
              },
              "value": {
                "type": "string",
                "description": "Option value for this variant, e.g. M.",
                "minLength": 1,
                "maxLength": 255
              }
            },
            "required": [
              "name",
              "value"
            ]
          }
        },
        "prices": {
          "type": "array",
          "description": "Prices per currency. Amounts are integers in the smallest currency unit. A free item is amount: 0.",
          "minItems": 1,
          "maxItems": 50,
          "items": {
            "type": "object",
            "description": "prices parameter",
            "properties": {
              "amount": {
                "type": "integer",
                "description": "Price in the smallest currency unit (e.g. cents).",
                "minimum": 0
              },
              "sale_amount": {
                "type": "integer",
                "description": "Optional sale price in the smallest currency unit; must be lower than amount.",
                "minimum": 0
              },
              "currency": {
                "type": "string",
                "description": "ISO 4217 currency code. Defaults to the store's default currency when omitted.",
                "minLength": 3,
                "maxLength": 3
              }
            },
            "required": [
              "amount"
            ]
          }
        },
        "inventory_quantity": {
          "type": "integer",
          "description": "Units in stock. Defaults to 0.",
          "minimum": 0
        },
        "manage_inventory": {
          "type": "boolean",
          "description": "Whether stock is tracked for this variant. Defaults to false."
        }
      },
      "required": [
        "store_id",
        "product_id",
        "options"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce",
    "bodyParameters": [
      "title",
      "sku",
      "options",
      "prices",
      "inventory_quantity",
      "manage_inventory"
    ]
  },
  {
    "name": "ecommerce_webhooks_get",
    "title": "Get an ecommerce webhook",
    "annotations": {
      "title": "Get an ecommerce webhook",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "Get a subscription owned by your store, without signing secrets.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "endpoint_id": {
          "type": "string",
          "description": "Webhook endpoint ID belonging to this store."
        }
      },
      "required": [
        "store_id",
        "endpoint_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_webhooks_delete",
    "title": "Delete an ecommerce webhook",
    "annotations": {
      "title": "Delete an ecommerce webhook",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true
    },
    "description": "Delete a subscription owned by your store, retaining delivery audit records.",
    "method": "DELETE",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks/{endpoint_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        },
        "endpoint_id": {
          "type": "string",
          "description": "Webhook endpoint ID belonging to this store."
        }
      },
      "required": [
        "store_id",
        "endpoint_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  },
  {
    "name": "ecommerce_webhooks_list",
    "title": "List ecommerce webhooks",
    "annotations": {
      "title": "List ecommerce webhooks",
      "readOnlyHint": true,
      "destructiveHint": false
    },
    "description": "List your store's subscriptions for external automation systems, without signing secrets.",
    "method": "GET",
    "path": "/api/ecommerce/v1/stores/{store_id}/webhooks",
    "inputSchema": {
      "type": "object",
      "properties": {
        "store_id": {
          "type": "string",
          "description": "ID of the store owned by your account."
        }
      },
      "required": [
        "store_id"
      ]
    },
    "security": [
      {
        "apiToken": []
      }
    ],
    "group": "ecommerce"
  }
];
export default tools;
