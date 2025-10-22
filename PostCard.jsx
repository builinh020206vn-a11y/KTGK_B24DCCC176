import React from "react";
import { useNavigate } from "react-router-dom";

function PostCard({ post, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="post-card">
      <img src={post.thumbnail} alt={post.title} />
      <h3>{post.title}</h3>
      <p className="post-info">✍️ {post.author} - 📅 {post.date}</p>
      <p>{post.content.slice(0, 100)}...</p>
      <div>
        <button className="btn-primary" onClick={() => navigate(`/posts/${post.id}`)}>Đọc thêm</button>
        <button className="btn-delete" onClick={() => onDelete(post.id)}>Xóa</button>
      </div>
    </div>
  );
}

export default PostCard;
