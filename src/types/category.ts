export type Category = {
  id: string;
  name: string;
  image: string;
};

export type CategoryRow = Omit<Category, 'id'> & { id: number };

export function normalizeCategory(row: CategoryRow): Category {
  return { ...row, id: String(row.id) };
}
