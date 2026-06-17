import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';

export default function BlogDetail() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const { getPostById, addComment } = usePosts();
  
  const [commentText, setCommentText] = useState('');

  const post = getPostById(id);

  if (!post) {
    return (
      <div className="text-center py-20 bg-slate-800/30 rounded-2xl border border-slate-700 max-w-2xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-white mb-4">Post Not Found</h2>
        <p className="text-slate-400 mb-8">The article you're looking for doesn't exist or has been removed.</p>
        <Link to="/" className="bg-amber-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-amber-500 transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    addComment(post.id, {
      userId: currentUser.id,
      username: currentUser.name,
      text: commentText.trim()
    });
    setCommentText('');
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      {/* Post Header */}
      <header className="mb-10 text-center">
        <div className="mb-4">
          <span className="bg-amber-500/10 text-amber-500 font-bold px-4 py-1.5 rounded-full border border-amber-500/20 text-sm">
            {post.category}
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">{post.title}</h1>
        <div className="flex items-center justify-center space-x-4 text-slate-400">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-amber-500 font-bold">
              {post.authorName.charAt(0)}
            </div>
            <span className="font-medium text-slate-300">{post.authorName}</span>
          </div>
          <span>•</span>
          <time>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
        </div>
      </header>

      {/* Hero Image */}
      {post.imageUrl && (
        <div className="w-full h-64 md:h-[400px] rounded-2xl overflow-hidden mb-12 shadow-2xl shadow-black/50 border border-slate-700">
          <img src={post.imageUrl} alt={post.title} onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/1200x600/1e293b/94a3b8?text=No+Image'; }} className="w-full h-full object-cover" />
        </div>
      )}

      {/* Content */}
      <article className="prose prose-invert prose-amber max-w-none mb-16">
        <div className="text-slate-300 text-lg leading-relaxed whitespace-pre-wrap font-serif">
          {post.content}
        </div>
      </article>

      {/* Comments Section */}
      <section className="border-t border-slate-700 pt-10">
        <h3 className="text-2xl font-bold text-white mb-8">
          Comments ({post.comments?.length || 0})
        </h3>

        {currentUser ? (
          <form onSubmit={handleCommentSubmit} className="mb-10 bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-inner">
            <label className="block text-sm font-medium text-slate-300 mb-2">Leave a comment as {currentUser.name}</label>
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows="3"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors resize-y mb-4"
              placeholder="What are your thoughts?"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!commentText.trim()}
                className="bg-amber-600 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-amber-500 transition-colors"
              >
                Post Comment
              </button>
            </div>
          </form>
        ) : (
          <div className="mb-10 bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-center">
            <p className="text-slate-400 mb-4">You must be logged in to leave a comment.</p>
            <Link to="/login" className="text-amber-500 hover:text-amber-400 font-semibold border border-amber-500/50 hover:border-amber-400 px-6 py-2 rounded-lg transition-colors">
              Log In
            </Link>
          </div>
        )}

        <div className="space-y-6">
          {post.comments && post.comments.length > 0 ? (
            post.comments.map(comment => (
              <div key={comment.id} className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-amber-500 font-bold text-xs">
                      {comment.username.charAt(0)}
                    </div>
                    <span className="font-bold text-slate-200">{comment.username}</span>
                  </div>
                  <span className="text-xs text-slate-500">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-slate-300 ml-10 whitespace-pre-wrap">{comment.text}</p>
              </div>
            ))
          ) : (
            <p className="text-slate-500 italic text-center py-8">No comments yet. Be the first to share your thoughts!</p>
          )}
        </div>
      </section>
    </div>
  );
}
