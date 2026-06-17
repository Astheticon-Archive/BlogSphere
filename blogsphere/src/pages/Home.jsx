import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { posts } = usePosts();
  const { currentUser } = useAuth();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Technology', 'Programming', 'Education', 'Lifestyle', 'Business', 'Others'];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="text-center py-16 px-4 bg-slate-800/50 rounded-2xl border border-slate-800 mt-6 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-20 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-amber-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white leading-tight">
            Create, Share, and Discuss <br className="hidden md:block" />
            <span className="text-amber-500">Ideas in One Place.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Join BlogSphere to explore insightful stories, expand your knowledge, and connect with a community of passionate writers.
          </p>
          <Link 
            to={currentUser ? '/create-post' : '/register'}
            className="inline-block bg-amber-600 text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-amber-500 hover:-translate-y-1 transition-all duration-300 shadow-[0_0_20px_rgba(217,119,6,0.3)] hover:shadow-[0_0_30px_rgba(217,119,6,0.5)]"
          >
            Start Writing
          </Link>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="space-y-8">
        <div className="relative max-w-2xl mx-auto group">
          <input 
            type="text" 
            placeholder="Search articles by title or content..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800/80 text-white border border-slate-700 rounded-full py-4 px-6 pl-14 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all shadow-inner"
          />
          <svg className="absolute left-5 top-4 h-6 w-6 text-slate-400 group-focus-within:text-amber-500 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                selectedCategory === cat 
                  ? 'bg-amber-600 text-white shadow-[0_4px_14px_0_rgba(217,119,6,0.39)] translate-y-[-2px]' 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Posts Grid */}
      <section>
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map(post => (
              <Link to={`/blog/${post.id}`} key={post.id} className="group flex flex-col bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-amber-500/50 hover:-translate-y-1.5 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-900/10">
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  {post.imageUrl ? (
                    <img src={post.imageUrl} alt={post.title} onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/800x400/1e293b/94a3b8?text=No+Image'; }} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-600 font-medium">No Image</div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-slate-900/80 backdrop-blur-md text-amber-400 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-amber-500/30">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-amber-400 transition-colors line-clamp-2 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-grow leading-relaxed">
                    {post.content.length > 120 ? post.content.substring(0, 120) + '...' : post.content}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-700/50">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-amber-500 font-bold text-sm shadow-inner">
                        {post.authorName.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-slate-300">{post.authorName}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-800/40 rounded-3xl border border-slate-700 border-dashed">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <svg className="w-10 h-10 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-200 mb-2">No matches found</h3>
            <p className="text-slate-400 max-w-md mx-auto text-lg">
              We couldn't find any articles matching your search or category filters.
            </p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-8 px-6 py-2 bg-slate-700 text-white rounded-full hover:bg-slate-600 transition-colors font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
