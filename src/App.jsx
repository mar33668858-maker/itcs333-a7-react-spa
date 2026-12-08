// ITCS333 A7 starter — root component.
// Build your app here (or split into components in src/components/).
// The API base is /api/items (mocked in tests and in dev via src/mocks).
import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchItems() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/items');
      if (!res.ok) {
        throw new Error('Failed to load items.');
      }
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data.items ?? []);
      setItems(list);
    } catch (err) {
      setError(err?.message || 'Error loading items.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  async function handleAddItem(payload) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error('Failed to create item.');
    }
    const created = await res.json().catch(() => null);
    if (created && created.id !== undefined && created.name) {
      setItems((prev) => [...prev, created]);
    } else {
      await fetchItems();
    }
  }

  return (
    <div>
      <h1>Items</h1>
      {/* list view, detail view, add-form, loading & error states */}
      <AddItemForm onAdd={handleAddItem} />
      {loading && <p>Loading...</p>}
      {!loading && error && <p role="alert">{error}</p>}
      {!loading && !error && (
        <>
          <ItemList
            items={items}
            selectedId={selectedItem?.id ?? null}
            onSelect={(item) => setSelectedItem(item)}
          />
          <ItemDetail item={selectedItem} />
        </>
      )}
    </div>
  );
}