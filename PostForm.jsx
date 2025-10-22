import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function PostForm({ posts = [], onSave }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);

  const existingPost = posts.find(p => p.id === Number(id));
  const [form, setForm] = useState(
    existingPost || {
      title: "",
      author: "",
      thumbnail: "",
      content: "",
      category: "Công nghệ"
    }
  );

  useEffect(() => {
    if (existingPost) setForm(existingPost);
  }, [existingPost]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.length < 10) return alert("Tiêu đề phải ít nhất 10 ký tự!");
    if (form.author.length < 3) return alert("Tác giả phải ít nhất 3 ký tự!");
    if (form.content.length < 50) return alert("Nội dung phải ít nhất 50 ký tự!");
    onSave({ ...form, id: existingPost?.id || Date.now() });
  };

  return (
    <div className="container">
      <h2>{editing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Tiêu đề" value={form.title} onChange={handleChange} required />
        <input type="text" name="author" placeholder="Tác giả" value={form.author} onChange={handleChange} required />
        <input type="text" name="thumbnail" placeholder="URL ảnh thumbnail" value={form.thumbnail} onChange={handleChange} required />
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Công nghệ</option>
          <option>Du lịch</option>
          <option>Ẩm thực</option>
          <option>Đời sống</option>
          <option>Khác</option>
        </select>
        <textarea name="content" placeholder="Nội dung bài viết..." rows="10" value={form.content} onChange={handleChange} required />
        <button type="submit" className="btn-primary">{editing ? "Cập nhật" : "Đăng bài"}</button>
        <button type="button" onClick={() => navigate(-1)}>Hủy</button>
      </form>
    </div>
  );
}

export default PostForm;
