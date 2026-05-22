import { createContext, useState, useContext } from "react";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
    const [todos, setTodos] = useState([
        { id: 1, text: "Make your todo!", isCompleted: false, createdAt: new Date() },
    ]);

    const toggleTodo = (id) => {
        setTodos(
            todos.map((todo) => {
                if (todo.id === id) {
                    return { ...todo, isCompleted: !todo.isCompleted };
                }
                return todo;
            })
        );
    }

const addTask = (text) => {
    const newTask = {
        id: Date.now(),
        text: text,
        isCompleted: false,
        createdAt: new Date(),
    };
        setTodos([...todos, newTask]);
    };

    const removeTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    return (
        <TodoContext.Provider value={{ todos, addTask, toggleTodo, removeTodo }}>
            {children}
        </TodoContext.Provider>
    );
}

export default TodoProvider;