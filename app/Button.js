"use client"

import { useState } from "react"
import createTodo, { deleteTodo, editTodo } from "./action";

export default function Button({ arr }) {
    const [input, setinput] = useState("");
    const [isSubmit, setisSubmit] = useState(true);
    const [id, setId] = useState();

    return (
        <div className="max-w-2xl mx-auto w-full px-4 py-12 sm:py-20 flex flex-col gap-8">
            
            {/* Header Area */}
            <div className="text-center sm:text-left flex flex-col sm:flex-row sm:items-end sm:justify-between border-b border-zinc-800 pb-6 gap-4">
                <div>
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400">
                        TaskFlow
                    </h1>
                    <p className="mt-2 text-zinc-400 text-sm sm:text-base">
                        A premium, minimal dashboard to organize your daily schedule.
                    </p>
                </div>
                <div className="flex items-center justify-center sm:justify-end gap-2">
                    <span className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-semibold rounded-full shadow-sm">
                        {arr.length} {arr.length === 1 ? 'Task' : 'Tasks'}
                    </span>
                    {arr.length > 0 && (
                        <span className="px-3 py-1 bg-violet-950/30 border border-violet-900/40 text-violet-400 text-xs font-semibold rounded-full shadow-sm">
                            Active
                        </span>
                    )}
                </div>
            </div>

            {/* Input Form Area */}
            <div className="bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
                {/* Background micro-glow */}
                <div className="absolute -top-20 -left-20 w-40 h-40 bg-violet-500/5 rounded-full blur-3xl pointer-events-none select-none" />
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none select-none" />

                <form className="flex flex-col sm:flex-row gap-3 relative z-10">
                    <div className="relative flex-1">
                        <input 
                            type="text"
                            value={input}
                            onChange={(e) => {
                                setinput(e.target.value)
                            }}
                            placeholder="What would you like to achieve today?" 
                            className="w-full px-4 py-3.5 bg-zinc-950/60 border border-zinc-800/80 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/80 transition-all duration-200 shadow-inner text-sm"
                        />
                    </div>
                    <button 
                        type="submit"
                        onClick={(e) => {
                            e.preventDefault();
                            if (isSubmit) {
                                createTodo(input);
                                setinput("");
                            } else {
                                editTodo(id, input);
                                setisSubmit(true);
                                setinput("");
                            }
                        }}
                        className={`px-5 py-3.5 text-white font-semibold rounded-xl text-sm transition-all duration-250 cursor-pointer flex items-center justify-center gap-2 ${
                            isSubmit 
                            ? "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-[0_4px_16px_rgba(124,58,237,0.25)] hover:shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:scale-[1.01] active:scale-[0.99]" 
                            : "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 shadow-[0_4px_16px_rgba(217,119,6,0.25)] hover:shadow-[0_4px_20px_rgba(217,119,6,0.4)] hover:scale-[1.01] active:scale-[0.99]"
                        }`}
                    >
                        {isSubmit ? (
                            <>
                                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                <span>Add Task</span>
                            </>
                        ) : (
                            <>
                                <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                                <span>Update Task</span>
                            </>
                        )}
                    </button>
                </form>
            </div>

            {/* Todo List Area */}
            <div className="flex flex-col gap-3">
                {arr.length === 0 ? (
                    /* Elegant Empty State */
                    <div className="text-center py-12 px-4 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/10 flex flex-col items-center justify-center gap-3">
                        <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-full text-zinc-500">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-.621-.504-1.125-1.125-1.125H9.75M8.25 21h8.25c1.24 0 2.25-1.01 2.25-2.25V5.25c0-1.24-1.01-2.25-2.25-2.25H8.25C7.01 3 6 4.01 6 5.25v13.5C6 19.99 7.01 21 8.25 21z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-zinc-300 font-medium text-sm">No tasks created yet</p>
                            <p className="text-zinc-500 text-xs mt-1">Your flow is clear. Add a task above to begin.</p>
                        </div>
                    </div>
                ) : (
                    /* Tasks Render */
                    <div className="flex flex-col gap-3.5">
                        {arr.map((item) => {
                            return (
                                <div 
                                    key={item.id}
                                    className="group flex items-center justify-between p-4 bg-zinc-900/20 hover:bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/60 rounded-xl transition-all duration-200 shadow-sm"
                                >
                                    <div className="flex items-center gap-3 flex-1 min-w-0 pr-4">
                                        {/* Status Dot decoration */}
                                        <span className="w-2 h-2 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 shadow-[0_0_8px_rgba(124,58,237,0.5)] group-hover:scale-125 transition-transform duration-300 shrink-0" />
                                        <p className="text-zinc-200 group-hover:text-white text-sm font-medium transition-colors duration-150 truncate">
                                            {item.text}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <button 
                                            onClick={() => {
                                                setinput(item.text)
                                                setisSubmit(false);
                                                setId(item.id)
                                            }}
                                            className="px-2.5 py-1.5 text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-zinc-100 rounded-lg transition-all duration-150 cursor-pointer flex items-center gap-1"
                                            title="Edit Task"
                                        >
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                                            </svg>
                                            <span className="hidden sm:inline">Edit</span>
                                        </button>
                                        <button 
                                            onClick={() => {
                                                deleteTodo(item.id)
                                            }}
                                            className="px-2.5 py-1.5 text-xs font-semibold bg-red-950/10 hover:bg-red-950/30 border border-red-900/20 hover:border-red-900/50 text-red-400/80 hover:text-red-300 rounded-lg transition-all duration-150 cursor-pointer flex items-center gap-1"
                                            title="Delete Task"
                                        >
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                            </svg>
                                            <span className="hidden sm:inline">Delete</span>
                                        </button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>

            {/* Footer Credits */}
            <div className="text-center text-xs text-zinc-600 mt-4">
                Designed by Antigravity • Press Enter or click action button to submit.
            </div>

        </div>
    )
}
