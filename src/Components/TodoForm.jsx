import { useState } from 'react';

// Ekle işlemi
export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle('');
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Yeni görev yaz" aria-label="Yeni görev" />
      <button type="submit">Ekle</button>
    </form>
  );
}
