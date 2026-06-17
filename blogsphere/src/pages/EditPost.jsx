import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';

export default function EditPost() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const { getPostById, updatePost } = usePosts();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');
  
  const categories = ['Technology', 'Programming', 'Education', 'Lifestyle', 'Business', 'Others'];

  useEffect(() => {
    const post = getPostById(id);
    if (!post) {
      navigate('/', { replace: true });
      return;
    }
    if (post.authorId !== currentUser.id) {
      navigate('/', { replace: true });
      return;
    }
    
    setTitle(post.title);
    setCategory(post.category);
    setContent(post.content);
    setImageUrl(post.imageUrl || '');
  }, [id, currentUser.id, getPostById, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required.');
      return;
    }
    
    updatePost(id, {
      title: title.trim(),
      category,
      content: content.trim(),
      imageUrl: imageUrl.trim()
    });
    
    navigate('/dashboard');
  };

  if (!title) return null;

  return (
    <div className="max-w-4xl mx-auto bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-700/50">
        <h1 className="text-3xl font-extrabold text-white">Edit Post</h1>
        <Link to="/dashboard" className="text-slate-400 hover:text-white transition-colors">
          Cancel
        </Link>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-lg mb-6 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors text-lg font-medium"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Content</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows="15"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors resize-y font-mono text-sm leading-relaxed"
              />
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors appearance-none"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Cover Image URL (Optional)</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
              />
              {imageUrl && (
                <div className="mt-4 rounded-lg overflow-hidden border border-slate-700 h-32 relative">
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-700/50 flex justify-end">
          <button
            type="submit"
            className="bg-amber-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-amber-500 transition-colors shadow-lg shadow-amber-600/20"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
