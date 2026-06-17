import React, { createContext, useContext, useState } from 'react';
import { getPosts, savePosts } from '../services/storage';

const PostsContext = createContext();

export const usePosts = () => useContext(PostsContext);

export const PostsProvider = ({ children }) => {
  const [posts, setPostsState] = useState(getPosts());

  const createPost = (postData) => {
    const newPost = {
      ...postData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      comments: []
    };
    const updatedPosts = [newPost, ...posts];
    setPostsState(updatedPosts);
    savePosts(updatedPosts);
  };

  const updatePost = (id, updatedData) => {
    const updatedPosts = posts.map(post => 
      post.id === Number(id) ? { ...post, ...updatedData } : post
    );
    setPostsState(updatedPosts);
    savePosts(updatedPosts);
  };

  const deletePost = (id) => {
    const updatedPosts = posts.filter(post => post.id !== Number(id));
    setPostsState(updatedPosts);
    savePosts(updatedPosts);
  };

  const addComment = (postId, commentData) => {
    const updatedPosts = posts.map(post => {
      if (post.id === Number(postId)) {
        return {
          ...post,
          comments: [...(post.comments || []), { ...commentData, id: Date.now(), createdAt: new Date().toISOString() }]
        };
      }
      return post;
    });
    setPostsState(updatedPosts);
    savePosts(updatedPosts);
  };

  const getPostById = (id) => {
    return posts.find(post => post.id === Number(id));
  };

  return (
    <PostsContext.Provider value={{ posts, createPost, updatePost, deletePost, addComment, getPostById }}>
      {children}
    </PostsContext.Provider>
  );
};
