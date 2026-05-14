import { useState } from 'react';

export function Form() {
  const [name, setName] = useState('');

  return (
    <div>
      {/* Sử dụng trực tiếp e.target.value bên trong thuộc tính onChange */}
      <input 
        type="text" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <p>Giá trị hiện tại: {name}</p>
    </div>
  );
}

export default Form;
