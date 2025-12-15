const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory array of posts
let posts = [
  // {
  //   id: "1",
  //   title: "Understanding Redux Toolkit",
  //   content:
  //     "Redux Toolkit simplifies Redux development by reducing boilerplate, providing good defaults, and encouraging best practices for managing global state in modern applications.",
  // },
  // {
  //   id: "2",
  //   title: "React Native Performance Tips",
  //   content:
  //     "Optimizing React Native apps involves memoization, avoiding unnecessary re-renders, using FlatList properly, and handling large data sets efficiently.",
  // },
  // {
  //   id: "3",
  //   title: "Why TypeScript Matters",
  //   content:
  //     "TypeScript adds static typing to JavaScript, helping catch bugs early, improving developer experience, and making large codebases easier to maintain.",
  // },
  // {
  //   id: "4",
  //   title: "Expo vs React Native CLI",
  //   content:
  //     "Expo offers a managed workflow with faster setup, while React Native CLI provides more control and flexibility when native customization is required.",
  // },
  // {
  //   id: "5",
  //   title: "Async Thunks Explained",
  //   content:
  //     "createAsyncThunk helps handle async logic in Redux by automatically generating pending, fulfilled, and rejected action types with less boilerplate.",
  // },
  // {
  //   id: "6",
  //   title: "Networking in Mobile Apps",
  //   content:
  //     "Handling network requests in mobile apps requires proper error handling, retries, loading indicators, and awareness of offline scenarios.",
  // },
]


// GET all posts
app.get('/posts', (req, res) => {
  console.log("****Req received")
  res.json(posts);
});

// POST a new post
app.post('/posts', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  const newPost = {
    id: posts.length ? posts[posts.length - 1].id + 1 : 1,
    title,
    content,
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// DELETE a post by ID
app.delete('/posts/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = posts.findIndex(post => post.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Post not found' });
  }

  const deletedPost = posts.splice(index, 1);
  res.json(deletedPost[0]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
