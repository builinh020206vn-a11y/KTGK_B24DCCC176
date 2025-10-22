import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostCard from "./PostCard";

function PostList({ posts, onDelete }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredPosts = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Tổng số bài viết: {filteredPosts.length}</h2>
      <input
        type="text"
        placeholder="Tìm kiếm theo tiêu đề..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "100%", margin: "10px 0" }}
      />
      <button className="btn-primary" onClick={() => navigate("/create")}>
        + Viết bài mới
      </button>

      <div className="post-list">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}

export default PostList;
