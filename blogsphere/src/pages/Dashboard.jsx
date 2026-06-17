import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';

export default function Dashboard() {
  const { currentUser } = useAuth();
  const { posts, deletePost } = usePosts();

  const userPosts = posts.filter(post => post.authorId === currentUser.id);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(id);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Your Dashboard</h1>
          <p className="text-slate-400 mt-2">Manage your published articles</p>
        </div>
        <Link 
          to="/create-post" 
          className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-2.5 px-6 rounded-lg transition-colors shadow-lg shadow-amber-600/20"
        >
          + Write New Post
        </Link>
      </div>

      {userPosts.length > 0 ? (
        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-xl">
          <div className="divide-y divide-slate-700/50">
            {userPosts.map(post => (
              <div key={post.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-750 transition-colors">
                <div className="flex-grow mb-4 sm:mb-0 sm:pr-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="bg-slate-900 text-amber-500 text-xs font-bold px-2.5 py-1 rounded-md border border-slate-700">
                      {post.category}
                    </span>
                    <span className="text-slate-500 text-sm">
                      {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <Link to={`/blog/${post.id}`} className="text-xl font-bold text-white hover:text-amber-400 transition-colors line-clamp-1 block mb-2">
                    {post.title}
                  </Link>
                  <p className="text-slate-400 text-sm">
                    {post.comments?.length || 0} {(post.comments?.length === 1) ? 'comment' : 'comments'}
                  </p>
                </div>
                <div className="flex items-center space-x-3 flex-shrink-0">
                  <Link 
                    to={`/edit-post/${post.id}`}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg transition-colors"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(post.id)}
                    className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 font-medium rounded-lg transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-800/50 rounded-2xl border border-slate-700 border-dashed">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No posts yet</h3>
          <p className="text-slate-400 max-w-sm mx-auto mb-6">
            You haven't written any articles. Start sharing your ideas with the BlogSphere community!
          </p>
          <Link 
            to="/create-post" 
            className="inline-block bg-amber-600 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-amber-500 transition-colors"
          >
            Create Your First Post
          </Link>
        </div>
      )}
    </div>
  );
}
