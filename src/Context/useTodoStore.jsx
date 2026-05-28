import { create } from 'zustand';
import dayjs from 'dayjs';

export const useTodoStore = create((set) => ({
    todos: JSON.parse(localStorage.getItem('todos')) ||[],

    addTodo: (text) => set ((state) => ({
        todos: [...state.todos, {
            id: Date.now(),
            text,
            isCompleted: false,
            createdAt: dayjs().format()
        }]
    })),

    toggleTodo: (id) => set((state) => ({
        todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    )
})),

    updateTodo: (id, newText) => set((state) => ({
        todos: state.todos.map((todo) =>
        todo.id === id ? {...todo, text: newText } : todo
        )
    })),

    deleteTodo: (id) => set((state) => ({
        todos: state.todos.filter((todo) => todo.id !== id)
    })),
}));