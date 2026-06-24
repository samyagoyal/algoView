'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '../../components/Navbar';
import { FileText, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

interface Blog {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    author: { email: string };
}

export default function BlogsPage() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useAuthStore();

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await fetch('http://localhost:3001/api/blogs');
                if (res.ok) {
                    const data = await res.json();
                    setBlogs(data.blogs);
                }
            } catch (error) {
                console.error('Failed to fetch blogs', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans flex flex-col relative overflow-x-hidden transition-colors duration-300">
            <div className="bubbles-container opacity-50 dark:opacity-100">
                <div className="bubble"></div><div className="bubble"></div>
            </div>
            
            <Navbar />

            <main className="flex-1 max-w-5xl w-full mx-auto p-8 relative z-10">
                <div className="flex justify-between items-end mb-12 border-b border-slate-300 dark:border-slate-800 pb-8 transition-colors">
                    <div>
                        <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight drop-shadow-md transition-colors">Community Blogs</h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 mt-3 max-w-2xl transition-colors">Read insights, tutorials, and deep dives written by other AlgoView engineers.</p>
                    </div>
                    {isAuthenticated && (
                        <Link href="/blogs/new" className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg transition-colors font-bold shadow-lg shadow-blue-600/30">
                            Write a Post
                        </Link>
                    )}
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
                        {[1, 2, 3, 4].map(n => (
                            <div key={n} className="bg-slate-200 dark:bg-slate-800/40 h-48 rounded-2xl border border-slate-300 dark:border-slate-700/50 transition-colors"></div>
                        ))}
                    </div>
                ) : blogs.length === 0 ? (
                    <div className="text-center py-20 bg-white/50 dark:bg-slate-800/30 rounded-3xl border border-slate-300 dark:border-slate-700/50 border-dashed transition-colors">
                        <FileText size={48} className="mx-auto text-slate-400 dark:text-slate-500 mb-4 transition-colors" />
                        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2 transition-colors">No blogs yet</h3>
                        <p className="text-slate-600 dark:text-slate-400 transition-colors">Be the first to share your knowledge with the community!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {blogs.map(blog => (
                            <Link href={`/blogs/${blog.id}`} key={blog.id} className="group flex flex-col bg-white/80 dark:bg-slate-800/60 backdrop-blur-sm border border-slate-200 dark:border-slate-700 rounded-2xl p-8 hover:border-blue-400 dark:hover:border-blue-500/50 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 shadow-xl shadow-slate-200/50 dark:shadow-xl hover:-translate-y-1">
                                <div className="flex-1">
                                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">{blog.title}</h2>
                                    <p className="text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-6 transition-colors">
                                        {blog.content.substring(0, 150)}...
                                    </p>
                                </div>
                                <div className="flex justify-between items-center pt-6 border-t border-slate-200 dark:border-slate-700/50 transition-colors">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors">By {blog.author.email.split('@')[0]}</span>
                                        <span className="text-xs text-slate-500 transition-colors">{new Date(blog.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors text-slate-400">
                                        <ChevronRight size={20} />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
