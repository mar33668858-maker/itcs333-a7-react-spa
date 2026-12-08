export default function ItemList({ items, selectedId, onSelect }) {
  if (!Array.isArray(items) || items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <ul>
      {items.map((item) => {
        const isSelected = selectedId === item.id;
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item)}
              aria-pressed={isSelected}
            >
              {item.name}
            </button>
          </li>
        );
      })}
    </ul>
  );
}