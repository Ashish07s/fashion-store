export interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  category: string;
  shopifyUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export interface ShopifyProduct {
  node: {
    id: string;
    title: string;
    description: string;
    handle: string;
    onlineStoreUrl: string;
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    images: {
      edges: Array<{
        node: {
          url: string;
          altText: string | null;
        };
      }>;
    };
    collections: {
      edges: Array<{
        node: {
          title: string;
        };
      }>;
    };
  };
}

export interface ShopifyResponse {
  data: {
    products: {
      edges: ShopifyProduct[];
    };
  };
}
