import shoe1 from "@/assets/shoe-1.jpg";
import shoe2 from "@/assets/shoe-2.jpg";
import shoe3 from "@/assets/shoe-3.jpg";
import shoe4 from "@/assets/shoe-4.jpg";
import shoe5 from "@/assets/shoe-5.jpg";
import shoe6 from "@/assets/shoe-6.jpg";

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  sizes: number[];
  colors: string[];
  image: string;
  category: string;
  inStock: boolean;
};

export const products: Product[] = [
  { id: "1", name: "Adidas Ultra Boost 22", brand: "Adidas", price: 189.99, sizes: [40,41,42,43,44], colors: ["Blanc","Noir"], image: shoe1, category: "Running", inStock: true },
  { id: "2", name: "ASICS Gel-Kayano 29", brand: "ASICS", price: 159.99, oldPrice: 199.99, sizes: [39,40,41,42,43,44], colors: ["Noir"], image: shoe2, category: "Running", inStock: true },
  { id: "3", name: "Air Jordan Retro", brand: "Nike", price: 219.99, oldPrice: 279.99, sizes: [40,41,42,43,44,45], colors: ["Rouge","Blanc"], image: shoe3, category: "Basketball", inStock: true },
  { id: "4", name: "Nike Air Zoom 270", brand: "Nike", price: 149.99, sizes: [38,39,40,41,42,43], colors: ["Bleu"], image: shoe4, category: "Running", inStock: true },
  { id: "5", name: "Converse Chuck Taylor", brand: "Converse", price: 69.99, sizes: [36,37,38,39,40,41,42], colors: ["Vert","Blanc"], image: shoe5, category: "Lifestyle", inStock: true },
  { id: "6", name: "Reebok Classic Leather", brand: "Reebok", price: 94.99, oldPrice: 119.99, sizes: [40,41,42,43,44], colors: ["Gris"], image: shoe6, category: "Lifestyle", inStock: true },
];
