'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Activity, User, Moon, Sun, LogOut, LayoutDashboard, FileText } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useTheme } from 'next-themes';

export function Navbar() {
    const { user, isAuthenticated, checkAuth, logout } = useAuthStore();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        checkAuth();
    }, [checkAuth]);

    return (
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-lg border-b border-slate-200 dark:border-white/10 px-8 py-4 flex justify-between items-center relative z-10 transition-colors duration-300">
            <Link href="/" className="flex items-center gap-2 group">
                <div className="bg-blue-600 dark:bg-blue-500 p-2 rounded-lg shadow-lg shadow-blue-500/20 group-hover:bg-blue-500 dark:group-hover:bg-blue-400 transition-colors">
                    <Activity className="text-white" size={24} />
                </div>
                <span className="font-black text-2xl tracking-tight text-slate-800 dark:text-white drop-shadow-sm group-hover:text-blue-600 dark:group-hover:text-blue-100 transition-colors">AlgoView</span>
            </Link>
            
            <div className="flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300">
                <Link href="/blogs" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2">
                    <FileText size={16} />
                    Blogs
                </Link>
                
                {isAuthenticated ? (
                    <>
                        <Link href="/dashboard" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2">
                            <LayoutDashboard size={16} />
                            Dashboard
                        </Link>
                        <button 
                            onClick={() => logout()}
                            className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-white px-5 py-2 rounded-full transition-colors border border-slate-300 dark:border-slate-700"
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </>
                ) : (
                    <Link href="/login" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full transition-colors shadow-lg shadow-blue-600/30">
                        <User size={16} />
                        Login / Signup
                    </Link>
                )}
                
                {mounted && (
                    <button 
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
                        className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors text-slate-600 dark:text-slate-300"
                        aria-label="Toggle Dark Mode"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                )}
            </div>
        </header>
    );
}
