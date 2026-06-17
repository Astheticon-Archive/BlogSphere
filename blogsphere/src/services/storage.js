// USER operations
export const getUsers = () => JSON.parse(localStorage.getItem('users') || '[]')
export const saveUsers = (users) => localStorage.setItem('users', JSON.stringify(users))
export const getCurrentUser = () => JSON.parse(localStorage.getItem('currentUser') || 'null')
export const saveCurrentUser = (user) => localStorage.setItem('currentUser', JSON.stringify(user))
export const removeCurrentUser = () => localStorage.removeItem('currentUser')

// POST operations
export const getPosts = () => JSON.parse(localStorage.getItem('posts') || '[]')
export const savePosts = (posts) => localStorage.setItem('posts', JSON.stringify(posts))

// SEED check
export const isSeeded = () => localStorage.getItem('seeded') === 'true'
export const markSeeded = () => localStorage.setItem('seeded', 'true')
