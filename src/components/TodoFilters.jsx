import { FaSortAmountUp, FaSortAmountDown } from "react-icons/fa";

export const TodoFilters = ({ filter, setFilter, sortOrder, setSortOrder }) => {
    return (
    <div className="flex justify-center gap-4 my-4 text-[#00524b]">
    <button 
    className={filter === 'all' ? 'font-bold underline' : ''}
    onClick={() => setFilter('all')}
    >
        All
    </button>
    <button
    className={filter === 'active' ? 'font-bold underline' : ''}
    onClick={() => setFilter('active')}
    >
        Active
    </button>
    <button
    className={filter === 'completed' ? 'font-bold underline' : ''}
    onClick={() => setFilter('completed')}
    >
        Completed
    </button>

    <button 
    onClick={() => setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest')}>
        {sortOrder === 'newest' ? <FaSortAmountDown /> : <FaSortAmountUp />}
    </button>    
    </div>
    )
}