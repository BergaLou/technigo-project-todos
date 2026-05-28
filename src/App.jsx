  import React, { useEffect } from 'react';
  import { Header } from './components/Header';
  import { TodoList } from './components/TodoList';
  import { TodoForm } from './components/TodoForm';
import { useTodoStore } from './Context/useTodoStore';
  
  export default function App() {
    const todos = useTodoStore((state) => state.todos);

    useEffect(() => {
      localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    return (
      <div className="min-h-screen bg-[#e9ddc4] flex justify-center py-10">
        <main className="max-w-sm mx-auto min-h-screen bg-[#faf1df] shadow-2xl">
          <Header />
          <div className="p-6">
          <TodoForm />
          <TodoList />
          </div>
        </main>
        </div>
    );
  };
