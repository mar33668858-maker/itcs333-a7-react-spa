export default function ItemDetail({ item }) {
  if (!item) {
    return <p>Select an item to view details.</p>;
  }

  return (
    <section aria-label="Item details">
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      {item.price !== undefined && item.price !== null && (
        <p>Price: ${item.price}</p>
      )}
      {item.description && <p>{item.description}</p>}
      {item.category && <p>Category: {item.category}</p>}
    </section>
  );
}