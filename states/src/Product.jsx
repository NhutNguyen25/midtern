function Product({ title, item }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Ten: {item.name}</p>
      <p>Loai: {item.type}</p>
      <p>Gia: {item.price}</p>
      <p>Kich co: {item.size}</p>
    </div>
  );
}

function Class({ title, item }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Ten: {item.name}</p>
      <p>Loai: {item.type}</p>
      <p>Gia: {item.price}</p>
      <p>Kich co: {item.size}</p>
    </div>
  );
}

export { Product, Class };