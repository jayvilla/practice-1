import { Item } from '@/types/item';

interface ItemCardProps {
  item: Item;
}

export default function ItemCard({ item }: ItemCardProps) {
  // TODO: Render item details (title, description, etc.)
  // TODO: Add link/navigation to item detail page
  return (
    <div>
      {/* TODO: Display item.title */}
      {/* TODO: Display item.description */}
      {/* TODO: Add navigation link to /items/{item.id} */}
    </div>
  );
}
