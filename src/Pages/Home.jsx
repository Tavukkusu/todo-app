import { useEffect, useState } from 'react';
import TodoForm from '../Components/TodoForm.jsx';
import TodoList from '../Components/TodoList.jsx';
import { createTodo } from '../Interfaces/Todo.js';

const KEY = 'todos';

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

export default function Home() {
  const [todos, setTodos] = useState(load);

  // Her değişiklikte LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title) => setTodos([createTodo(title), ...todos]);
  const updateTodo = (id, changes) => setTodos(todos.map((t) => (t.id === id ? { ...t, ...changes } : t)));
  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const left = todos.filter((t) => !t.done).length;

  return (
    <main>
      <header>
        <h1>Yapılacaklar</h1>
        <p>{left} görev bekliyor</p>
      </header>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onUpdate={updateTodo} onDelete={deleteTodo} />
    </main>
  );
}
