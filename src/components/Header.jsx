import { useTodoStore } from "../Context/useTodoStore";

export const Header = () => {
    const todos = useTodoStore((state) => state.todos);
    const total = todos.length;
    const completed = todos.filter(t => t.isCompleted).length;
    const percentage = total === 0 ? 0 : (completed / total) * 100;
    const radius = 35;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const incompleteCount = todos.filter((todo) => !todo.isCompleted).length;

    return (
        <section className="bg-orange-300 p-6 rounded-b-3xl flex items-center gap-6">
            <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="absolute w-full h-full -rotate-90">
                    <circle
                    cx="40" cy="40" r={radius}
                    stroke="white"
                    strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-500 ease-out"
                    />
                    </svg>
            <img 
            src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix" 
            alt="Profilbild" 
            className="w-16 h-16 rounded-full border-2 border-white" />
            </div>

            <div className="text-[#00524b] flex flex-col">
                <h2 className="text-xl font-bold">Jane Doe</h2>
                <p>App Developer</p>
                <p>You have {incompleteCount} left to do</p>
                <p className="text-sm font-semibold">{Math.round(percentage)}% check</p>
            </div>
        </section>
    )
}