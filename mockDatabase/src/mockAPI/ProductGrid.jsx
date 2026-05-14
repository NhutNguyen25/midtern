import { formatCurrency } from './format';

export default function ProductGrid({ products, categories }) {
  const getCategoryById = (categoryId) => 
    categories.find((category) => category.id === categoryId);

  return (
    <section className="product-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Products</p>
          <h2>San pham noi bat</h2>
        </div>
        <span>{products.length} ket qua</span>
      </div>
      <div className="product-grid">
        {products.map((product) => {
          const category = getCategoryById(product.categoryId);
          return (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                {product.isHot && <span className="badge">Hot</span>}
              </div>
              <div className="product-content">
                <p className="category-name">
                  {category ? category.name : 'Chua phan loai'}
                </p>
                <h3>{product.name}</h3>
                <div className="product-meta">
                  <span>{product.rating} sao</span>
                  <span>Da ban {product.sold}</span>
                </div>
                <div className="product-footer">
                  <div>
                    <strong>{formatCurrency(product.price)}</strong>
                    {product.oldPrice > 0 && (
                      <del>{formatCurrency(product.oldPrice)}</del>
                    )}
                  </div>
                  <button type="button">Dat hoa</button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
