export default function CategoryPanel({ categories, products }) {
  return (
    <aside className="category-panel">
      <h2>Danh muc</h2>
      <div className="category-list">
        {categories.map((category) => {
          const productCount = products.filter(
            (product) => product.categoryId === category.id,
          ).length;
          
          return (
            <article className="category-item" key={category.id}>
              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
              <strong>{productCount}</strong>
            </article>
          );
        })}
      </div>
    </aside>
  );
}
