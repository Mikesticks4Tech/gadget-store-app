export type Category =
  | "All"
  | "Audio"
  | "Wearables"
  | "PC Gear"
  | "Power"
  | "VR";

export type Product = {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: Category;
  description: string;
  specs: string[];
  badge?: string;
};
