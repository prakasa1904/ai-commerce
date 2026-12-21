export type ProductCategory =
  | 'vegetables'
  | 'fruits'
  | 'grains'
  | 'dairy'
  | 'livestock'
  | 'organic'
  | 'supplies';

export const ALL_CATEGORIES: readonly ProductCategory[] = [
  'vegetables',
  'fruits',
  'grains',
  'dairy',
  'livestock',
  'organic',
  'supplies',
];
export const categoryLabels: Record<ProductCategory, string> = {
  vegetables: 'Vegetables',
  fruits: 'Fruits',
  grains: 'Grains',
  dairy: 'Dairy',
  livestock: 'Livestock',
  organic: 'Certified Organic',
  supplies: 'Farm Supplies',
};
export const categoryCopy: Record<ProductCategory, string> = {
  vegetables: 'Picked daily — tomatoes, peppers, greens.',
  fruits: 'Ripened on the branch, gathered by hand.',
  grains: 'Harvested and bagged this morning.',
  dairy: 'Churned and bottled the old way.',
  livestock: 'Raised on open pasture.',
  organic: 'No chemicals, no shortcuts — certified.',
  supplies: 'Everything you need for the field.',
};

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrl: string | null;
  category: ProductCategory;
  wholesale: boolean;
};

export type ProductApiResponse = {
  count: number;
  products: Product[];
};
