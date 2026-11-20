export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  { id: 'notebook', categoryId: 'lecture', name: 'Grid Notebook', price: 119, quantity: '120 pages', image: 'notebook' },
  { id: 'pens', categoryId: 'lecture', name: 'Gel Pen Set', price: 89, quantity: 'Pack of 3', image: 'pens' },
  { id: 'trail-mix', categoryId: 'snacks', name: 'Cocoa Trail Mix', price: 69, quantity: '60 g pouch', image: 'trail-mix' },
  { id: 'crackers', categoryId: 'snacks', name: 'Sesame Rice Crackers', price: 49, quantity: '45 g pack', image: 'crackers' },
  { id: 'lamp', categoryId: 'study', name: 'Clip-On Reading Lamp', price: 349, quantity: '1 lamp', image: 'lamp' },
  { id: 'timer', categoryId: 'study', name: 'Focus Timer', price: 249, quantity: '1 timer', image: 'timer' },
  { id: 'steel-bottle', categoryId: 'bottles', name: 'Steel Water Bottle', price: 399, quantity: '750 mL', image: 'steel-bottle' },
  { id: 'tumbler', categoryId: 'bottles', name: 'Iced Coffee Tumbler', price: 259, quantity: '450 mL', image: 'tumbler' },
];
