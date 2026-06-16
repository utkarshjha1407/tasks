// In-memory store to persist created/edited/deleted posts across navigation
let localPosts = null
let nextId = 1000

export const store = {
  seed(posts) {
    if (localPosts) return
    localPosts = [...posts]
    const max = posts.reduce((m, p) => Math.max(m, p.id), 0)
    nextId = max + 1
  },
  getAll() { return localPosts ?? [] },
  get(id)  { return (localPosts ?? []).find(p => p.id === Number(id)) ?? null },
  create(data) {
    const post = { ...data, id: nextId++, userId: 1 }
    localPosts = [post, ...(localPosts ?? [])]
    return post
  },
  update(id, data) {
    localPosts = (localPosts ?? []).map(p => p.id === Number(id) ? { ...p, ...data } : p)
    return store.get(id)
  },
  delete(id) { localPosts = (localPosts ?? []).filter(p => p.id !== Number(id)) },
  isSeeded() { return localPosts !== null },
}
