import React, { useState } from "react";
import { useTodoStore } from "../Context/useTodoStore";
import { FiCornerDownLeft } from "react-icons/fi";

export const TodoForm = () => {
    const [inputValue, setInputValue] = useState("");
    const addTodo = useTodoStore((state) => state.addTodo);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;
        addTodo(inputValue);
        setInputValue("");
    };

    return (
        <section className="bg-[#FDFBF7] p-6 rounded-3xl shadow-md my-4">
            <h2 className="text-[#00524b] text-lg font-bold mb-4">My tasks</h2>
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="border-b border-orange-200 p-2 grow focus:outline-none"
                placeholder="Add task"
                />
                <button type="submit"
                className="p-3 bg-orange-400 text-white rounded-full hover:bg-orange-500 transition-all shadow-md"
                >
                    <FiCornerDownLeft size={20}/>
                </button>
        </form>
        </section>
    );
}
