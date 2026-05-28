import { useState } from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useTodoStore } from '../Context/useTodoStore';
import { TodoFilters } from './TodoFilters';
import { FaDeleteLeft } from "react-icons/fa6";
import { FiCircle, FiCheckCircle } from "react-icons/fi";
import { ImCool2 } from "react-icons/im";
import { MdModeEdit } from "react-icons/md";
import { motion, AnimatePresence } from 'framer-motion';

dayjs.extend(relativeTime);

export const TodoList = () => {
const todos = useTodoStore((state) => state.todos);
const toggleTodo = useTodoStore((state) => state.toggleTodo);
const updateTodo = useTodoStore((state) => state.updateTodo);
const deleteTodo = useTodoStore((state) => state.deleteTodo);

const [editingId, setEditingId] = useState(null);
const [filter, setFilter] = useState('all');
const [sortOrder, setSortOrder] = useState('newest');

const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
})
.sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);

    return sortOrder === 'newest'
    ? dateB - dateA
    : dateA - dateB;
});

return (
    <>
    <TodoFilters
    filter={filter}
    setFilter={setFilter}
    sortOrder={sortOrder}
    setSortOrder={setSortOrder}
    />
    
    <ul className="mt-4 px-6">
        <AnimatePresence>
        {todos.length === 0 && (
            <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-16 text-[#00524b] flex flex-col items-center"
            >
                <div className="text-6xl mb-4 opacity-50"><ImCool2 /></div>
            <p className="text-xl font-semibold">All caught up! </p>
            <p className="text-sm mt-1">
                {filter ==='all'
                ? "You have no tasks yet. Add one to get started!"
            : `No ${filter} tasks to show.`}
            </p>
            </motion.div>
        )}
        {filteredTodos.map((todo) => (
            <motion.li
            key={todo.id} 
            layout
            initial={{ opacity: 0, y: 10}}
            animate={{ opacity: 1,y: 0}}
            exit={{ opacity: 0, x: -50 }}
            className="group flex items-center justify-between p-4 border-b border-orange-100">
                {editingId === todo.id ? (
                    <input
                    defaultValue={todo.text}
                    onBlur={(e) => {
                        updateTodo(todo.id, e.target.value);
                        setEditingId(null);
                    }}
                    />
                ) : (
                <div className="flex items-center gap-3">
                    <button onClick={() => toggleTodo(todo.id)} className="text-orange-400">
                        {todo.isCompleted ? <FiCheckCircle size={22} /> : <FiCircle size={22} />}
                    </button>
                
            <span 
            onClick={() => toggleTodo(todo.id)}
            className={`cursor-pointer transition-all ${todo.isCompleted ? 'line-through text-gray-400' : 'text-[#00524b]'}`}>
                {todo.text}
            </span>
            </div>
        )}

            <div className="flex justify-between gap-4">
            <small className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {dayjs(todo.createdAt).fromNow()}
            </small>

            <button onClick={() => setEditingId(todo.id)} className="text-orange-400 hover:text-[#00524b]"><MdModeEdit /></button>

            <button onClick={() => deleteTodo(todo.id)}className="text-orange-400 hover:text-[#00524b]">
            <FaDeleteLeft size={20}/>
            </button>
            </div>
        </motion.li>
    ))}
    </AnimatePresence>
    </ul>
    </>
    );
}