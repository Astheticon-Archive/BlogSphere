import { getUsers, saveUsers, getPosts, savePosts, isSeeded, markSeeded } from './storage'

const seedUsers = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@blogsphere.com',
    password: 'alice123',
    createdAt: '2024-01-15T10:00:00.000Z'
  },
  {
    id: 2,
    name: 'Bob Martinez',
    email: 'bob@blogsphere.com',
    password: 'bob123',
    createdAt: '2024-01-20T09:00:00.000Z'
  }
]

const seedPosts = [
  {
    id: 1,
    title: 'Getting Started with React in 2024',
    content: `React continues to be one of the most popular frontend frameworks in the world. In this post, we explore the core concepts that every React developer should know.\n\nComponents are the building blocks of any React application. They let you split the UI into independent, reusable pieces. React 18 introduced concurrent features that make apps feel faster and more responsive.\n\nHooks like useState and useEffect have completely changed how we write React components. Instead of class-based components, we now write clean functional components that are easier to read and test.\n\nThe ecosystem around React is massive — from state management solutions like Redux and Zustand, to routing with React Router, to full-stack frameworks like Next.js. Picking the right tools for your project is an important skill.\n\nStart small, build something real, and keep iterating. That is the React way.`,
    category: 'Programming',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    authorId: 1,
    authorName: 'Alice Johnson',
    createdAt: '2024-02-01T08:00:00.000Z',
    comments: [
      {
        id: 1,
        userId: 2,
        username: 'Bob Martinez',
        text: 'Great introduction! The section on hooks really clarified things for me.',
        createdAt: '2024-02-02T10:00:00.000Z'
      }
    ]
  },
  {
    id: 2,
    title: 'Why Tailwind CSS Changed How I Design',
    content: `Before Tailwind, I spent a lot of time switching between HTML and CSS files, trying to remember class names and managing specificity wars. Tailwind CSS changed all of that.\n\nThe utility-first approach means you style elements directly in your markup. At first it looks chaotic — long strings of class names everywhere. But once you get past that initial shock, the speed at which you can build interfaces is remarkable.\n\nResponsive design becomes intuitive. Instead of writing media queries, you just prefix classes with breakpoints: sm:, md:, lg:. It clicks quickly.\n\nThe design system constraints are a hidden superpower. Because you are working within a predefined scale for spacing, typography, and color, your UI naturally becomes more consistent without extra effort.\n\nTailwind is not for every project, but for component-driven frontend work it is hard to beat.`,
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab19836100?w=800',
    authorId: 2,
    authorName: 'Bob Martinez',
    createdAt: '2024-02-10T14:00:00.000Z',
    comments: []
  },
  {
    id: 3,
    title: 'How to Build Better Study Habits as a Developer',
    content: `Learning to code is a marathon, not a sprint. The developers who grow fastest are not necessarily the most talented — they are the most consistent.\n\nSpaced repetition is your best friend. Instead of cramming a topic for eight hours one day and forgetting it by the next week, study in shorter focused sessions spread across several days. Your brain consolidates knowledge during sleep and rest.\n\nBuild things you actually care about. Tutorial projects are fine for learning syntax, but real retention comes from solving problems you personally want to solve. The motivation to push through bugs is much stronger when the project matters to you.\n\nTeach what you learn. Writing blog posts, making notes, or explaining concepts to a friend forces you to confront gaps in your understanding. You cannot fake clarity when you are the one explaining.\n\nTrack your progress visibly. A simple log of what you studied each day creates momentum and makes it easier to see how far you have come.`,
    category: 'Education',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800',
    authorId: 1,
    authorName: 'Alice Johnson',
    createdAt: '2024-02-18T11:00:00.000Z',
    comments: [
      {
        id: 1,
        userId: 2,
        username: 'Bob Martinez',
        text: 'The spaced repetition tip is underrated. Changed my study game completely.',
        createdAt: '2024-02-19T09:00:00.000Z'
      }
    ]
  }
]

export const seedDatabase = () => {
  if (isSeeded()) return
  saveUsers(seedUsers)
  savePosts(seedPosts)
  markSeeded()
}
