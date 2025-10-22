
import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";

export interface Post {
  id: number;
  title: string;
  author: string;
  date: string;
  category: string;
  thumbnail: string;
  content: string;
}

function App() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Khám phá ReactJS cơ bản",
      author: "Linh Bùi",
      date: "2025-10-01",
      category: "Công nghệ",
      thumbnail: "https://picsum.photos/300/200?random=1",
      content: "ReactJS là thư viện JavaScript mạnh mẽ giúp xây dựng giao diện người dùng một cách nhanh chóng và hiệu quả..."
    },
    {
      id: 2,
      title: "Ẩm thực đường phố Hà Nội",
      author: "Minh Đức",
      date: "2025-09-20",
      category: "Ẩm thực",
      thumbnail: "https://picsum.photos/300/200?random=2",
      content: "Ẩm thực Hà Nội luôn mang đậm bản sắc dân tộc, với hương vị truyền thống và cách chế biến tinh tế..."
    },
  ]);

  const addPost = (newPost: Omit<Post, "id" | "date">) => {
    const post: Post = {
      ...newPost,
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
    };
    setPosts([...posts, post]);
    alert("Đăng bài thành công!");
    navigate("/");
  };

  const updatePost = (updatedPost: Post) => {
    setPosts(posts.map((p) => (p.id === updatedPost.id ? updatedPost : p)));
    alert("Cập nhật thành công!");
    navigate(`/posts/${updatedPost.id}`);
  };

  const deletePost = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} onDelete={deletePost} />} />
        <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={deletePost} />} />
        <Route path="/create" element={<PostForm onSave={addPost} />} />
        <Route path="/posts/edit/:id" element={<PostForm posts={posts} onSave={updatePost} />} />
      </Routes>
    </div>
  );
}

export default App;
