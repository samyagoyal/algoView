'use client';

import React from 'react';
import Link from 'next/link';
import { Activity, Moon, User } from 'lucide-react';
import { Navbar } from '../components/Navbar';

const ALGORITHMS = [
    {
        category: 'Sorting Algorithms',
        items: [
            { id: 'bubble-sort', name: 'Bubble Sort', desc: 'A simple comparison-based sorting algorithm.', color: 'from-orange-500 to-red-500' },
            { id: 'selection-sort', name: 'Selection Sort', desc: 'Sort by repeatedly finding the minimum element.', color: 'from-yellow-500 to-orange-500' },
            { id: 'insertion-sort', name: 'Insertion Sort', desc: 'Build the sorted array one element at a time.', color: 'from-amber-500 to-yellow-600' }
        ]
    },
    {
        category: 'Searching Algorithms',
        items: [
            { id: 'linear-search', name: 'Linear Search', desc: 'Check every element sequentially.', color: 'from-blue-500 to-cyan-500' },
            { id: 'binary-search', name: 'Binary Search', desc: 'Efficiently search a sorted array by halving.', color: 'from-sky-400 to-blue-600' }
        ]
    },
    {
        category: 'Graph Algorithms',
        items: [
            { id: 'bfs', name: 'Breadth First Search', desc: 'Explore nodes level by level using a queue.', color: 'from-emerald-500 to-teal-500' },
            { id: 'dfs', name: 'Depth First Search', desc: 'Explore as far as possible along each branch.', color: 'from-green-500 to-emerald-600' },
            { id: 'dijkstra', name: "Dijkstra's Algorithm", desc: 'Find the shortest paths between nodes in a graph.', color: 'from-teal-400 to-cyan-600' }
        ]
    },
    {
        category: 'Dynamic Programming',
        items: [
            { id: 'knapsack', name: '0/1 Knapsack', desc: 'Maximize value within a weight limit.', color: 'from-purple-500 to-indigo-500' }
        ]
    },
    {
        category: 'Tree Algorithms',
        items: [
            { id: 'bst', name: 'BST Insertion', desc: 'Insert values into a Binary Search Tree.', color: 'from-pink-500 to-rose-500' }
        ]
    },
];

export default function AlgorithmDirectory() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans relative overflow-x-hidden transition-colors duration-300">
            
            {/* Bubble Background */}
            <div className="bubbles-container opacity-50 dark:opacity-100">
                <div className="bubble"></div><div className="bubble"></div><div className="bubble"></div><div className="bubble"></div>
                <div className="bubble"></div><div className="bubble"></div><div className="bubble"></div><div className="bubble"></div>
            </div>

            <Navbar />

            {/* Hero Section */}
            <section className="pt-24 pb-12 px-8 text-center relative z-10">
                <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tight drop-shadow-md transition-colors">
                    Visualize <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 dark:from-blue-400 dark:to-cyan-300">Algorithms</span> in Action
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed transition-colors">
                    Select an algorithm below to enter the interactive sandbox. Edit the real C++ code, execute it locally, and watch the data structures come to life line by line.
                </p>
            </section>

            {/* Directory Grid */}
            <main className="max-w-6xl mx-auto px-8 pb-24 relative z-10">
                <div className="flex flex-col gap-16">
                    {ALGORITHMS.map((category, idx) => (
                        <div key={idx} className="flex flex-col gap-6">
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-white border-b border-slate-300 dark:border-slate-700 pb-2 transition-colors">{category.category}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {category.items.map((algo: any) => (
                                    <Link href={`/visualizer/${algo.id}`} key={algo.id} className="group">
                                        <div className={`h-full bg-white/60 dark:bg-slate-800/60 backdrop-blur-md rounded-xl p-6 border ${algo.custom ? 'border-blue-500/50 shadow-blue-500/20 shadow-lg' : 'border-slate-200 dark:border-white/5 shadow-xl'} hover:border-slate-400 dark:hover:border-white/20 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden relative`}>
                                            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${algo.color}`}></div>
                                            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{algo.name}</h3>
                                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed transition-colors">{algo.desc}</p>
                                            <div className="mt-6 flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:text-blue-500 dark:group-hover:text-blue-300 transition-colors">
                                                {algo.custom ? 'Enter Sandbox →' : 'View Visualization →'}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
