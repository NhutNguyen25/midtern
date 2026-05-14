import { useState } from 'react';

function Counter() {
  // count: giá trị hiện tại
  // setCount: hàm để cập nhật giá trị
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Bạn đã bấm {count} lần</p>
      <button onClick={() => setCount(count + 1)}>Bấm vào đây</button>
    </div>
  );
}

export default Counter;