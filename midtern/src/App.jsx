import { useState } from 'react';
import './App.css';

function App() {
  // tạo các State
  const [semester1, setSemester1] = useState('');
  const [semester2, setSemester2] = useState('');
  const [year, setYear] = useState('1');
  const [summarise, setSummarise] = useState('');
  const [rank, setRank] = useState('');

  // hàm handleOK khi ấn nút tính toán
  const handleOK = () => {
    const s1 = Number(semester1);
    const s2 = Number(semester2);
    // ktr hợp lệ 
    if (isNaN(s1) || isNaN(s2) || s1 < 0 || s1 > 10 || s2 < 0 || s2 > 10) {
      alert('Vui lòng nhập điểm hợp lệ (0-10)');
      return;
    }
    
    // lưu kết quả 
    let result = 0;
    // xét điều kiện theo năm
      if (year === '1') {
        result = (s1 + s2) / 2;
      } else if (year === '2') {
        result = (s1 + s2) / 3;
      } else {
        result = (s1 + s2) / 2;
      }

      // cập nhật kết quả vào State
      setSummarise(result.toFixed(2)); 

      // xếp loại theo kết quả    
        if (result >= 8) {
          setRank('Hoc sinh gioi');
        } else if (result >= 6.5) {
          setRank('Hoc sinh kha');
        } else if (result >= 5) {
          setRank('Hoc sinh trung binh');
        } else {
          setRank('Hoc sinh yeu');
        }
    }

  // hàm Cancel để reset
  const handleCancel = () => {
    setSemester1('');
    setSemester2('');
    setYear('1');
    setSummarise('');
    setRank('');
  };

  // giao diện người dùng
  return (
    <div style={{ 
      backgroundColor: '#fdf5e6', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'Arial, sans-serif'}}>
    <div className="container" style={{ padding: '100px', maxWidth: '500px', margin: '0 auto' }}>
      
      <h1 style={{ fontWeight: '400', color: 'blue' }}>BANG DIEM CUA EM</h1>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'inline-block', width: '100px' }}>Semester1:</label>
        <input 
          type="number"
          value={semester1} 
          onChange={(e) => setSemester1(e.target.value)} 
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'inline-block', width: '100px' }}>Semester2:</label>
        <input 
          type="number"
          value={semester2} 
          onChange={(e) => setSemester2(e.target.value)} 
        />
      </div>

      <div style={{ marginBottom: '10px', marginRight: '140px' }}>
        <label style={{ display: 'inline-block', width: '100px', marginRight: '25px' }}>
          Year:
        </label>

        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="1">1</option>
          <option value="2">2</option>
        </select>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'inline-block', width: '100px' }}>Summarise:</label>
        <input type="text" readOnly value={summarise} />
      </div>

      {rank && (
        <div style={{ margin: '15px 0', fontWeight: 'bold', color: 'red' }}>
          Xếp loại: {rank}
        </div>
      )}

      <div style={{ marginTop: '15px' }}>
        <button onClick={handleOK} style={{ marginRight: '10px', padding: '10px 30px' }}>OK</button>
        <button onClick={handleCancel} style={{ padding: '10px 30px' }}>Cancel</button>
      </div>
    </div>
    </div>
  );
}

export default App;
