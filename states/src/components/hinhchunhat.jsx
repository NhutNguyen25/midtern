import { useState } from "react";

export function RectangleForm() {
  // 1. State lưu giá trị nhập vào từ input
  const [canhhcn, setRect] = useState({ length: 0, width: 0 });

  // 2. State lưu kết quả sau khi nhấn nút "Tính toán"
  const [result, setResult] = useState(null);

  // Hàm xử lý khi nhập số
  const handleChange = (e) => {
    const { name, value } = e.target;
    setRect({
      ...canhhcn,
      [name]: value === "" ? "" : Number(value),
    });
  };

  // 3. Hàm xử lý khi Click vào Button
  const handleCalculate = () => {
    const { length, width } = canhhcn;

    // Kiểm tra tính hợp lệ
    if (length <= 0 || width <= 0) {
      alert("Vui lòng nhập số dương!");
      return;
    }

    // Tính toán và lưu vào state result
    setResult({
      perimeter: 2 * (length + width),
      area: length * width,
    });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", fontFamily: "Arial" }}>
      <h2>Tính Chu vi & Diện tích HCN</h2>
      
      <div style={{ marginBottom: "15px" }}>
        <input
          name="length"
          type="number"
          placeholder="Chiều dài"
          value={canhhcn.length}
          onChange={handleChange}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <input
          name="width"
          type="number"
          placeholder="Chiều rộng"
          value={canhhcn.width}
          onChange={handleChange}
          style={{ padding: "8px" }}
        />
        <button 
          onClick={handleCalculate} 
          style={{ marginLeft: '10px', padding: "8px 15px", cursor: "pointer", background: "#007bff", color: "white", border: "none", borderRadius: "4px" }}
        >
          Tính toán
        </button>
      </div>

      {/* 4. Hiển thị kết quả (Chỉ hiện khi result không còn là null) */}
      {result && (
        <div style={{ marginTop: "20px", background: "#f0fdf4", padding: "15px", border: "1px solid #bbf7d0", borderRadius: "8px" }}>
          <h3 style={{ margin: "0 0 10px 0", color: "#166534" }}>Kết quả trả về:</h3>
          <p><b>Chu vi:</b> {result.perimeter}</p>
          <p><b>Diện tích:</b> {result.area}</p>
        </div>
      )}
    </div>
  );
}

export default RectangleForm;
