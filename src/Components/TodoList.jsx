import TodoItem from './TodoItem.jsx';

// Listeleme işlemi
export default function TodoList({ todos, onUpdate, onDelete }) {
  if (todos.length === 0) return <p className="empty">Henüz görev yok. Yukarıdan ilk görevini ekle.</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  );
}
