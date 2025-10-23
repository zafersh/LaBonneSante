export type Product = {
  id: string;
  title: string;
  description?: string;
  price: number;
  image?: string;
};

export type CartItem = Product & { quantity: number };