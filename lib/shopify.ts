import { ShopifyResponse, Product } from "@/types";

const SHOPIFY_STORE_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "";
const SHOPIFY_STOREFRONT_TOKEN =
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || "";

const SHOPIFY_API_URL = `https://${SHOPIFY_STORE_DOMAIN}/api/2024-01/graphql.json`;

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          description
          handle
          onlineStoreUrl
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 1) {
            edges {
              node {
                url
                altText
              }
            }
          }
          collections(first: 1) {
            edges {
              node {
                title
              }
            }
          }
        }
      }
    }
  }
`;

export async function fetchShopifyProducts(count = 20): Promise<Product[]> {
  // If no Shopify credentials, return mock data
  if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_TOKEN) {
    return getMockProducts();
  }

  try {
    const response = await fetch(SHOPIFY_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({
        query: PRODUCTS_QUERY,
        variables: { first: count },
      }),
    });

    if (!response.ok) throw new Error("Shopify API error");

    const json: ShopifyResponse = await response.json();
    return json.data.products.edges.map(({ node }) => ({
      id: node.id,
      title: node.title,
      description: node.description,
      price: parseFloat(node.priceRange.minVariantPrice.amount).toFixed(2),
      image: node.images.edges[0]?.node.url || "/placeholder.jpg",
      category: node.collections.edges[0]?.node.title || "Uncategorized",
      shopifyUrl:
        node.onlineStoreUrl ||
        `https://${SHOPIFY_STORE_DOMAIN}/products/${node.handle}`,
    }));
  } catch (error) {
    console.error("Failed to fetch from Shopify:", error);
    return getMockProducts();
  }
}

export function getMockProducts(): Product[] {
  return [
    {
      id: "1",
      title: "Silk Slip Dress",
      description:
        "A luxurious silk slip dress with a bias cut that drapes beautifully. Perfect for evening occasions or dressed down with a blazer. Features adjustable spaghetti straps and a subtle V-neckline.",
      price: "189.00",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
      category: "Dresses",
      shopifyUrl: "#",
    },
    {
      id: "2",
      title: "Tailored Wool Blazer",
      description:
        "A structured wool blazer with a modern slim fit. Crafted from premium Italian wool with a notched lapel and single-button closure. A wardrobe staple that elevates any look.",
      price: "340.00",
      image:
        "https://images.unsplash.com/photo-1594938298603-c8148c4b4d4a?w=600&q=80",
      category: "Jackets",
      shopifyUrl: "#",
    },
    {
      id: "3",
      title: "Wide-Leg Linen Trousers",
      description:
        "Effortlessly chic wide-leg trousers in breathable linen. Features a high-rise waist, side pockets, and a relaxed silhouette. Available in natural, ivory, and sage.",
      price: "145.00",
      image:
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
      category: "Trousers",
      shopifyUrl: "#",
    },
    {
      id: "4",
      title: "Merino Turtleneck",
      description:
        "Ultra-soft merino wool turtleneck with a slim fit profile. Ribbed at neck, cuffs, and hem for a polished finish. A versatile layer for transitional dressing.",
      price: "120.00",
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
      category: "Knitwear",
      shopifyUrl: "#",
    },
    {
      id: "5",
      title: "Leather Midi Skirt",
      description:
        "A sleek midi skirt in soft lambskin leather with a straight cut and side zip. Pairs effortlessly with knitwear or crisp white shirts. A bold statement piece.",
      price: "295.00",
      image:
        "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80",
      category: "Skirts",
      shopifyUrl: "#",
    },
    {
      id: "6",
      title: "Cashmere Wrap Coat",
      description:
        "An elegant wrap coat in pure cashmere with a generous drape. Features a belted waist and deep pockets. Timeless outerwear that will last for years.",
      price: "520.00",
      image:
        "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
      category: "Jackets",
      shopifyUrl: "#",
    },
    {
      id: "7",
      title: "Broderie Anglaise Blouse",
      description:
        "A romantic cotton blouse with intricate broderie anglaise detail. Features a smocked neckline and voluminous sleeves. A beautiful blend of feminine and modern.",
      price: "98.00",
      image:
        "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&q=80",
      category: "Tops",
      shopifyUrl: "#",
    },
    {
      id: "8",
      title: "Satin Wrap Dress",
      description:
        "A fluid satin wrap dress that adjusts to your silhouette. Deep V-neckline, midi length, and long sleeves make this both versatile and refined. Ideal for any occasion.",
      price: "210.00",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
      category: "Dresses",
      shopifyUrl: "#",
    },
  ];
}
