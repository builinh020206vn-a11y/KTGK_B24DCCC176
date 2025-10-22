import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function PostDetail({ posts, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <h2>Bài viết không tồn tại!</h2>;

  return (
    <div className="container">
      <img src={post.thumbnail} alt={post.title} style={{ width: "100%", borderRadius: "10px" }} />
      <h2>{post.title}</h2>
      <p className="post-info">✍️ {post.author} - 📅 {post.date}</p>
      <p><b>Thể loại:</b> {post.category}</p>
      <p>{post.content}</p>

      <button className="btn-primary" onClick={() => navigate("/")}>⬅ Quay lại</button>
      <button className="btn-primary" onClick={() => navigate(`/posts/edit/${post.id}`)}>✏ Chỉnh sửa</button>
      <button className="btn-delete" onClick={() => onDelete(post.id)}>🗑 Xóa</button>
    </div>
  );
}

export default PostDetail;
