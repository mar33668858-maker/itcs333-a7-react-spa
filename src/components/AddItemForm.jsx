import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setValidationError('Name is required.');
      return;
    }

    setValidationError('');
    setSubmitting(true);
    try {
      await onAdd({ name: trimmed });
      setName('');
    } catch (err) {
      setValidationError(err?.message || 'Failed to add item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add'}
      </button>
      {validationError && <p role="alert">{validationError}</p>}
    </form>
  );
}