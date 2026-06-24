'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../../store/useAuthStore';
import { Navbar } from '../../../components/Navbar';

export default function NewBlogPage() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();
    const { isAuthenticated, token, checkAuth } = useAuthStore();

    useEffect(() => {
        checkAuth().then(() => {
            if (!localStorage.getItem('algo_token')) {
                router.push('/login');
            }
        });
    }, [checkAuth, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('http://localhost:3001/api/blogs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title, content })
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed to create blog');
            }

            router.push('/dashboard');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (!isAuthenticated) return null;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans flex flex-col relative overflow-x-hidden transition-colors duration-300">
            <Navbar />

            <main className="flex-1 max-w-4xl w-full mx-auto p-8 relative z-10">
                <div className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-700 p-8 shadow-2xl transition-colors duration-300">
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-6 transition-colors">Write a New Blog Post</h1>

                    {error && (
                        <div className="bg-red-100 dark:bg-red-500/20 border border-red-300 dark:border-red-500/50 text-red-600 dark:text-red-200 p-3 rounded-lg mb-6 transition-colors">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors">Title</label>
                            <input 
                                type="text" 
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="bg-slate-50 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors text-xl font-bold"
                                placeholder="My Awesome Algorithm Discovery"
                            />
                        </div>
                        
                        <div className="flex flex-col gap-2 flex-1 min-h-[400px]">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors">Content (Markdown supported soon)</label>
                            <textarea 
                                required
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                className="bg-slate-50 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors flex-1 resize-none font-mono text-sm leading-relaxed"
                                placeholder="Write your thoughts here..."
                            />
                        </div>

                        <div className="flex justify-end gap-4 mt-4">
                            <button 
                                type="button" 
                                onClick={() => router.back()}
                                className="px-6 py-3 rounded-lg font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                disabled={loading || !title || !content}
                                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-lg transition-colors disabled:opacity-50 shadow-lg shadow-blue-600/20"
                            >
                                {loading ? 'Publishing...' : 'Publish Post'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}
