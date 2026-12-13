import { useState } from 'react';

// Güncelle ve Sil işlemleri
export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const startEdit = () => {
    setTitle(todo.title);
    setEditing(true);
  };

  const save = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onUpdate(todo.id, { title: title.trim() });
    setEditing(false);
  };

  return (
    <li className={todo.done ? 'item done' : 'item'}>
      <input type="checkbox" checked={todo.done} onChange={() => onUpdate(todo.id, { done: !todo.done })} aria-label="Tamamlandı" />
      {editing ? (
        <form className="edit" onSubmit={save}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} autoFocus aria-label="Görevi düzenle" />
          <button type="submit">Kaydet</button>
        </form>
      ) : (
        <>
          <span>{todo.title}</span>
          <button className="ghost" onClick={startEdit}>Düzenle</button>
        </>
      )}
      <button className="ghost danger" onClick={() => onDelete(todo.id)}>Sil</button>
    </li>
  );
}
