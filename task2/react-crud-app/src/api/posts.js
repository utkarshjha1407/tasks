import axios from 'axios'

const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com' })

export const getPosts   = ()          => api.get('/posts?_limit=20')
export const getPost    = (id)        => api.get(`/posts/${id}`)
export const createPost = (data)      => api.post('/posts', data)
export const updatePost = (id, data)  => api.put(`/posts/${id}`, data)
export const deletePost = (id)        => api.delete(`/posts/${id}`)
