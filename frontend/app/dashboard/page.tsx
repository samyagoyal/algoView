'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../store/useAuthStore';
import { Navbar } from '../../components/Navbar';
import { FileText, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';

interface Blog {
    id: string;
    title: string;
    content: string;
    createdAt: string;
}

export default function DashboardPage() {
    const { user, token, isAuthenticated, checkAuth } = useAuthStore();
    const router = useRouter();
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth().then(() => {
            if (!localStorage.getItem('algo_token')) {
                router.push('/login');
            }
        });
    }, [checkAuth, router]);

    useEffect(() => {
        if (isAuthenticated && token) {
            fetchBlogs();
        }
    }, [isAuthenticated, token]);

    const fetchBlogs = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/blogs/user/me', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setBlogs(data.blogs);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this blog?')) return;
        
        try {
            const res = await fetch(`http://localhost:3001/api/blogs/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            
            if (res.ok) {
                setBlogs(blogs.filter(b => b.id !== id));
            }
        } catch (error) {
            console.error(error);
        }
    };

    if (loading && !user) {
        return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans flex flex-col relative overflow-x-hidden transition-colors duration-300">
            <div className="bubbles-container opacity-50 dark:opacity-100">
                <div className="bubble"></div><div className="bubble"></div><div className="bubble"></div>
            </div>
            
            <Navbar />

            <main className="flex-1 max-w-6xl w-full mx-auto p-8 relative z-10">
                <div className="flex justify-between items-center mb-10 border-b border-slate-300 dark:border-slate-800 pb-6 transition-colors">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight transition-colors">Dashboard</h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2 transition-colors">Welcome back, {user?.email}</p>
                    </div>
                    <Link href="/blogs/new" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg transition-colors font-semibold shadow-lg shadow-blue-600/20">
                        <Plus size={18} />
                        New Blog Post
                    </Link>
                </div>

                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2 transition-colors">
                        <FileText className="text-blue-600 dark:text-blue-400" /> 
                        Your Published Blogs
                    </h2>
                </div>

                {loading ? (
                    <div className="text-slate-500 dark:text-slate-400">Loading your blogs...</div>
                ) : blogs.length === 0 ? (
                    <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 border-dashed rounded-2xl p-12 text-center transition-colors">
                        <FileText size={48} className="mx-auto text-slate-400 dark:text-slate-500 mb-4" />
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 transition-colors">No blogs yet</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-6 transition-colors">Share your algorithmic discoveries with the world!</p>
                        <Link href="/blogs/new" className="inline-flex items-center gap-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white px-5 py-2 rounded-lg transition-colors">
                            Write your first post
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {blogs.map(blog => (
                            <div key={blog.id} className="bg-white/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl p-6 hover:border-slate-400 dark:hover:border-slate-500 transition-colors flex flex-col shadow-lg shadow-slate-200/50 dark:shadow-none">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 transition-colors">{blog.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-500 mb-4 flex-1 transition-colors">Published on {new Date(blog.createdAt).toLocaleDateString()}</p>
                                <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-700/50 transition-colors">
                                    <Link href={`/blogs/${blog.id}`} className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 font-semibold text-sm transition-colors">
                                        Read Post →
                                    </Link>
                                    <button onClick={() => handleDelete(blog.id)} className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 p-2 hover:bg-red-50 dark:hover:bg-red-400/10 rounded-lg transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
