import React, { useContext } from "react";
import { TodoContext } from "../Context/TodoContext";

const TodoList = () => {
    const { todos, toggleTodo, removeTodo } = useContext(TodoContext);

    const uncompletedCount = todos.filter(t => !t.isCompleted).length;
    
    return (
        <div>
        <p>{uncompletedCount} tasks left</p>
        <ul>
            {todos.map((todo) => (
                <li key={todo.id} style={{ textDecoration: todo.isCompleted ? 'line-through' : 'none'}}>
                    <input
                        type="checkbox"
                        checked={todo.isCompleted}
                        onChange={() => toggleTodo(todo.id)}
                    />
                      {todo.text}

                    <span>{todo.createdAt.toLocaleString()}</span>

                    <button onClick={() => removeTodo(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>
        </div>
    );
};

export default TodoList;
