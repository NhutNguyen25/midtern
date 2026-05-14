import { useState } from 'react';

export function FullName() {
  // 1. Dùng Object để quản lý nhiều trường dữ liệu trong 1 State
  const [formData, setFormData] = useState({
    username: '',
    email: '',
  });

  // 2. Hàm xử lý chung cho tất cả các ô input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // 3. Hiển thị kết quả
  return (
    <div style={{ padding: '20px' }}>
      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <label>Tên đăng nhập: </label>
          <input 
            type="text" 
            name="username" // Name phải trùng với key trong State
            value={formData.username} 
            onChange={handleChange} 
            placeholder="Nhập tên..." 
          />
        </div>

        <div style={{ marginTop: '10px' }}>
          <label>Email: </label>
          <input 
            type="email" 
            name="email" // Name phải trùng với key trong State
            value={formData.email} 
            onChange={handleChange} 
            placeholder="Nhập email..." 
          />
        </div>

        <div style={{ marginTop: '20px', borderTop: '1px solid #ccc' }}>
          <p><strong>Kết quả hiển thị:</strong></p>
          <p>Tên: {formData.username || "(Chưa nhập)"}</p>
          <p>Email: {formData.email || "(Chưa nhập)"}</p>
        </div>
      </form>
    </div>
  );
}

export default FullName; // Sửa lỗi export sai tên
