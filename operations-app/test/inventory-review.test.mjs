import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewInventory } from '../src/inventory-review.mjs';

const cases = [
  [
    "unavailable tracked product",
    {
      "status": "ACTIVE",
      "variantsComplete": true,
      "protected": false,
      "totalInventory": 0,
      "variants": [
        {
          "tracked": true,
          "quantity": 0,
          "policy": "DENY",
          "available": false
        }
      ]
    },
    "REVIEW_DRAFT"
  ],
  [
    "positive stock",
    {
      "status": "ACTIVE",
      "variantsComplete": true,
      "protected": false,
      "totalInventory": 1,
      "variants": [
        {
          "tracked": true,
          "quantity": 0,
          "policy": "DENY",
          "available": false
        }
      ]
    },
    "HOLD"
  ],
  [
    "backorder",
    {
      "status": "ACTIVE",
      "variantsComplete": true,
      "protected": false,
      "totalInventory": 0,
      "variants": [
        {
          "tracked": true,
          "quantity": 0,
          "policy": "CONTINUE",
          "available": false
        }
      ]
    },
    "HOLD"
  ],
  [
    "untracked",
    {
      "status": "ACTIVE",
      "variantsComplete": true,
      "protected": false,
      "totalInventory": 0,
      "variants": [
        {
          "tracked": false,
          "quantity": 0,
          "policy": "DENY",
          "available": false
        }
      ]
    },
    "HOLD"
  ],
  [
    "protected",
    {
      "status": "ACTIVE",
      "variantsComplete": true,
      "protected": true,
      "totalInventory": 0,
      "variants": [
        {
          "tracked": true,
          "quantity": 0,
          "policy": "DENY",
          "available": false
        }
      ]
    },
    "HOLD"
  ],
  [
    "incomplete",
    {
      "status": "ACTIVE",
      "variantsComplete": false,
      "protected": false,
      "totalInventory": 0,
      "variants": [
        {
          "tracked": true,
          "quantity": 0,
          "policy": "DENY",
          "available": false
        }
      ]
    },
    "HOLD"
  ],
  [
    "missing quantities",
    {
      "status": "ACTIVE",
      "variantsComplete": true,
      "protected": false,
      "totalInventory": 0,
      "variants": [
        {
          "tracked": true,
          "quantity": null,
          "policy": "DENY",
          "available": false
        }
      ]
    },
    "HOLD"
  ],
  [
    "one positive variant",
    {
      "status": "ACTIVE",
      "variantsComplete": true,
      "protected": false,
      "totalInventory": 0,
      "variants": [
        {
          "tracked": true,
          "quantity": 0,
          "policy": "DENY",
          "available": false
        },
        {
          "tracked": true,
          "quantity": 1,
          "policy": "DENY",
          "available": false
        }
      ]
    },
    "HOLD"
  ],
  [
    "unknown availability",
    {
      "status": "ACTIVE",
      "variantsComplete": true,
      "protected": false,
      "totalInventory": 0,
      "variants": [
        {
          "tracked": true,
          "quantity": 0,
          "policy": "DENY",
          "available": null
        }
      ]
    },
    "HOLD"
  ],
  [
    "already draft",
    {
      "status": "DRAFT",
      "variantsComplete": true,
      "protected": false,
      "totalInventory": 0,
      "variants": [
        {
          "tracked": true,
          "quantity": 0,
          "policy": "DENY",
          "available": false
        }
      ]
    },
    "HOLD"
  ],
  [
    "missing variant list",
    {
      "status": "ACTIVE",
      "variantsComplete": true,
      "protected": false,
      "totalInventory": 0,
      "variants": []
    },
    "HOLD"
  ]
];
for (const [name, product, expected] of cases) {
  test(name, () => assert.equal(reviewInventory(product).decision, expected));
}
