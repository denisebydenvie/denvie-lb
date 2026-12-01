// Migration source only (scripts/migrate-content.mts). The site reads content/*.json through lib/data.
// `mock` lists placeholder fields (see docs/MOCK-DATA.md). Source: Instagram @denvie_lb.
import type { Product } from "@/lib/types";

export const products: Product[] = [
  {
    "slug": "plaid-shirt-dress",
    "name": "Plaid Shirt Dress",
    "category": "dresses",
    "description": "A belted shirt dress in a crisp black-and-white check, with long sleeves and a soft flared skirt. Our 'one million look'. Wear it with loafers by day and heels by night.",
    "price": 39,
    "priceDisplay": "show",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black & white check"
    ],
    "materials": "Woven cotton blend",
    "availability": "in_stock",
    "featured": true,
    "enquiryAction": "instagram",
    "photos": [
      {
        "src": "/media/products/plaid-shirt-dress/1.jpg",
        "width": 1800,
        "height": 2400,
        "alt": "Plaid Shirt Dress, front view"
      },
      {
        "src": "/media/products/plaid-shirt-dress/2.jpg",
        "width": 1800,
        "height": 2400,
        "alt": "Plaid Shirt Dress, alternate view"
      }
    ],
    "mock": [
      "price",
      "sizes",
      "availability",
      "inferred: materials",
      "inferred: description",
      "enquiryAction set to instagram to demo a per-product override"
    ]
  },
  {
    "slug": "ribbed-knit-mini-dress",
    "name": "Ribbed Knit Mini Dress",
    "category": "dresses",
    "description": "A figure-hugging ribbed knit mini dress with a high neck and long sleeves. Available in three colours.",
    "price": 29,
    "priceDisplay": "show",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Red",
      "Black",
      "Brown"
    ],
    "materials": "Stretch ribbed knit",
    "availability": "in_stock",
    "featured": false,
    "enquiryAction": "default",
    "photos": [
      {
        "src": "/media/products/ribbed-knit-mini-dress/1.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Ribbed Knit Mini Dress, front view"
      },
      {
        "src": "/media/products/ribbed-knit-mini-dress/2.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Ribbed Knit Mini Dress, alternate view"
      }
    ],
    "mock": [
      "price",
      "sizes",
      "availability",
      "colors (only Red is seen; 'three colours' is from the caption, Black and Brown are guesses)",
      "inferred: materials"
    ]
  },
  {
    "slug": "black-satin-maxi-dress",
    "name": "Black Satin Maxi Dress",
    "category": "dresses",
    "description": "A fluid black satin maxi dress with a square neckline and slim straps. It catches the light with every step.",
    "price": 45,
    "priceDisplay": "show",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black"
    ],
    "materials": "Satin",
    "availability": "in_stock",
    "featured": true,
    "enquiryAction": "default",
    "photos": [
      {
        "src": "/media/products/black-satin-maxi-dress/1.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Black Satin Maxi Dress, front view"
      },
      {
        "src": "/media/products/black-satin-maxi-dress/2.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Black Satin Maxi Dress, alternate view"
      }
    ],
    "mock": [
      "price",
      "sizes",
      "availability"
    ]
  },
  {
    "slug": "sparkle-tweed-set",
    "name": "Sparkle Tweed Jacket & Skirt Set",
    "category": "sets",
    "description": "A black tweed jacket and mini skirt shot through with silver sparkle, with jewelled buttons. Styled with a red bustier top (sold separately).",
    "price": 75,
    "priceDisplay": "show",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black / silver"
    ],
    "materials": "Tweed with metallic thread",
    "availability": "in_stock",
    "featured": true,
    "enquiryAction": "default",
    "photos": [
      {
        "src": "/media/products/sparkle-tweed-set/1.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Sparkle Tweed Jacket & Skirt Set, front view"
      },
      {
        "src": "/media/products/sparkle-tweed-set/2.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Sparkle Tweed Jacket & Skirt Set, alternate view"
      }
    ],
    "mock": [
      "price",
      "sizes",
      "availability",
      "'bustier sold separately'",
      "inferred: materials"
    ]
  },
  {
    "slug": "zip-hoodie-tracksuit-set",
    "name": "Zip Hoodie Tracksuit Set",
    "category": "sets",
    "description": "A comfortable zip hoodie and jogger set with contrast side stripes. Easy weekend dressing, from small to extra large.",
    "price": 35,
    "priceDisplay": "show",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Charcoal",
      "Black",
      "Burgundy"
    ],
    "materials": "Cotton-blend fleece",
    "availability": "in_stock",
    "featured": false,
    "enquiryAction": "default",
    "photos": [
      {
        "src": "/media/products/zip-hoodie-tracksuit-set/1.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Zip Hoodie Tracksuit Set, front view"
      },
      {
        "src": "/media/products/zip-hoodie-tracksuit-set/2.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Zip Hoodie Tracksuit Set, alternate view"
      }
    ],
    "mock": [
      "availability",
      "inferred: materials",
      "inferred: colors"
    ]
  },
  {
    "slug": "leaf-print-sweatshirt-set",
    "name": "Leaf Print Sweatshirt Set",
    "category": "sets",
    "description": "A relaxed cotton sweatshirt with a gold-tone leaf print, paired with matching joggers. Available in big sizes.",
    "price": 35,
    "priceDisplay": "show",
    "sizes": [
      "XL",
      "2XL",
      "3XL"
    ],
    "colors": [
      "Black / gold"
    ],
    "materials": "Cotton",
    "availability": "out_of_stock",
    "featured": false,
    "enquiryAction": "default",
    "photos": [
      {
        "src": "/media/products/leaf-print-sweatshirt-set/1.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Leaf Print Sweatshirt Set, front view"
      },
      {
        "src": "/media/products/leaf-print-sweatshirt-set/2.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Leaf Print Sweatshirt Set, alternate view"
      }
    ],
    "mock": [
      "sizes (the sticker only says 'Big size')",
      "availability",
      "inferred: price (the caption says '35$' but may refer to another item in the Reel)",
      "availability set to out_of_stock to demo the restock enquiry"
    ]
  },
  {
    "slug": "red-double-breasted-coat",
    "name": "Red Double-Breasted Coat",
    "category": "coats-jackets",
    "description": "A statement red coat with gold buttons and a sharp double-breasted cut. The piece that brightens every winter outfit.",
    "price": 69,
    "priceDisplay": "show",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Red"
    ],
    "materials": "Wool blend",
    "availability": "in_stock",
    "featured": true,
    "enquiryAction": "default",
    "photos": [
      {
        "src": "/media/products/red-double-breasted-coat/1.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Red Double-Breasted Coat, front view"
      },
      {
        "src": "/media/products/red-double-breasted-coat/2.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Red Double-Breasted Coat, alternate view"
      }
    ],
    "mock": [
      "price",
      "sizes",
      "availability",
      "materials"
    ]
  },
  {
    "slug": "shearling-collar-leather-jacket",
    "name": "Faux Leather Jacket with Shearling Collar",
    "category": "coats-jackets",
    "description": "A black faux-leather jacket with a cosy cream shearling collar and lining. Easy to throw on over denim.",
    "price": 65,
    "priceDisplay": "show",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black / cream"
    ],
    "materials": "Faux leather, faux shearling",
    "availability": "in_stock",
    "featured": true,
    "enquiryAction": "default",
    "photos": [
      {
        "src": "/media/products/shearling-collar-leather-jacket/1.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Faux Leather Jacket with Shearling Collar, front view"
      },
      {
        "src": "/media/products/shearling-collar-leather-jacket/2.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Faux Leather Jacket with Shearling Collar, alternate view"
      }
    ],
    "mock": [
      "price",
      "sizes",
      "availability",
      "inferred: materials (could be real leather or shearling)"
    ]
  },
  {
    "slug": "wide-leg-jeans",
    "name": "Wide-Leg Jeans",
    "category": "trousers-denim",
    "description": "High-waisted wide-leg jeans with a relaxed, floor-skimming line. From our new denim collection, in sizes from XS to XL.",
    "price": 32,
    "priceDisplay": "show",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Light grey wash",
      "Black"
    ],
    "materials": "Denim",
    "availability": "in_stock",
    "featured": false,
    "enquiryAction": "default",
    "photos": [
      {
        "src": "/media/products/wide-leg-jeans/1.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Wide-Leg Jeans, front view"
      },
      {
        "src": "/media/products/wide-leg-jeans/2.jpg",
        "width": 720,
        "height": 1280,
        "alt": "Wide-Leg Jeans, alternate view"
      }
    ],
    "mock": [
      "price",
      "availability"
    ]
  },
];
