import React, { useContext, useState } from "react";
import { TodoContext } from "../Context/TodoContext";

export const TodoForm = () => {
    const [inputValue, setInputValue] = useState("");
    const { addTask } = useContext(TodoContext);

    const handleSubmit = (e) => {
        e.preventDefault();
        addTask(inputValue);
        setInputValue("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                />
                <button type="submit">Add Task</button>
        </form>
    );
}

export default TodoForm;