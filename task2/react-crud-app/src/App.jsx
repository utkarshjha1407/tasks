import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import PostList from './components/PostList'
import PostDetail from './components/PostDetail'
import PostForm from './components/PostForm'

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 780, margin: '2rem auto', padding: '0 1rem' }}>
        <Routes>
          <Route path="/"               element={<PostList />} />
          <Route path="/posts/new"      element={<PostForm />} />
          <Route path="/posts/:id"      element={<PostDetail />} />
          <Route path="/posts/:id/edit" element={<PostForm />} />
        </Routes>
      </main>
    </>
  )
}
