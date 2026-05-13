import {
  get,
  onValue,
  orderByChild,
  push,
  query,
  ref,
  remove,
  set,
  update,
} from "firebase/database";
import { database } from "./firebase";

const blogsRef = ref(database, "blogs");

export function subscribeToBlogs(callback, onError) {
  const blogsQuery = query(blogsRef, orderByChild("createdAt"));

  return onValue(
    blogsQuery,
    (snapshot) => {
      const value = snapshot.val() || {};
      const blogs = Object.values(value).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      callback(blogs);
    },
    onError
  );
}

export async function getBlogById(id) {
  const snapshot = await get(ref(database, `blogs/${id}`));
  return snapshot.exists() ? snapshot.val() : null;
}

export async function createBlog(blog) {
  const createdAt = Date.now();
  const newRef = push(blogsRef);
  const payload = {
    ...blog,
    id: newRef.key,
    createdAt,
    updatedAt: createdAt,
  };
  await set(newRef, payload);
  return payload;
}

export async function updateBlog(id, blog) {
  const payload = {
    ...blog,
    id,
    updatedAt: Date.now(),
  };
  await update(ref(database, `blogs/${id}`), payload);
  return payload;
}

export async function deleteBlog(id) {
  await remove(ref(database, `blogs/${id}`));
}
