import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/DAISY FLOWER VASE.png";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  customizable: boolean;
}

export const products: Product[] = [
  { id: 1, name: "Dreamy Lavender Bouquet", price: 800, image: product1, category: "Gift Sets", customizable: true },
  { id: 2, name: "Blossom Pot – Purple & Blue Daisy Mix", price: 650, image: product2, category: "Flower Pots", customizable: true },
  { id: 3, name: "Rose Blush Mini Bouquet", price: 950, image: product3, category: "Gift Sets", customizable: true },
  { id: 4, name: "Sunshine Sunflower Box", price: 1200, image: product4, category: "Gift Sets", customizable: true },
  { id: 5, name: "Pastel Tulip Vase", price: 1100, image: product5, category: "Flower Pots", customizable: false },
  { id: 6, name: "Daisy Jar Delight", price: 750, image: product6, category: "Flower Pots", customizable: true },
];
