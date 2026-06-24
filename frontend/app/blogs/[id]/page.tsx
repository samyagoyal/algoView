'use client';

import React, { useEffect, useState } from 'react';
import { Navbar } from '../../../components/Navbar';
import Link from 'next/link';
import { ArrowLeft, User, Calendar } from 'lucide-react';

interface Blog {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    author: { email: string };
}

export default function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params);
    const [blog, setBlog] = useState<Blog | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await fetch(`http://localhost:3001/api/blogs/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setBlog(data.blog);
                }
            } catch (error) {
                console.error('Failed to fetch blog', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans flex flex-col relative overflow-x-hidden transition-colors duration-300">
            <Navbar />

            <main className="flex-1 max-w-4xl w-full mx-auto p-8 relative z-10">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 font-semibold mb-8 transition-colors">
                    <ArrowLeft size={16} />
                    Back to all blogs
                </Link>

                {loading ? (
                    <div className="animate-pulse">
                        <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded-lg w-3/4 mb-6"></div>
                        <div className="flex gap-4 mb-10">
                            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-32"></div>
                            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-32"></div>
                        </div>
                        <div className="space-y-4">
                            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
                            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
                            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
                        </div>
                    </div>
                ) : !blog ? (
                    <div className="text-center py-20">
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">Blog not found</h1>
                        <p className="text-slate-600 dark:text-slate-400 transition-colors">The blog post you're looking for doesn't exist or was deleted.</p>
                    </div>
                ) : (
                    <article className="bg-white/80 dark:bg-slate-800/40 p-8 md:p-12 rounded-3xl border border-slate-200 dark:border-slate-700/50 shadow-2xl transition-colors duration-300">
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 leading-tight tracking-tight transition-colors">
                            {blog.title}
                        </h1>
                        
                        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-400 mb-12 pb-8 border-b border-slate-200 dark:border-slate-700/50 transition-colors">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200 dark:border-blue-500/30 transition-colors">
                                    <User size={14} />
                                </div>
                                <span className="font-semibold text-slate-800 dark:text-slate-300 transition-colors">{blog.author.email.split('@')[0]}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar size={16} />
                                <span>{new Date(blog.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                            </div>
                        </div>

                        <div className="prose prose-slate dark:prose-invert max-w-none prose-p:leading-relaxed prose-p:text-lg">
                            {blog.content.split('\n').map((paragraph, idx) => (
                                <p key={idx} className="mb-6 whitespace-pre-wrap font-serif text-slate-800 dark:text-slate-300 transition-colors">{paragraph}</p>
                            ))}
                        </div>
                    </article>
                )}
            </main>
        </div>
    );
}
