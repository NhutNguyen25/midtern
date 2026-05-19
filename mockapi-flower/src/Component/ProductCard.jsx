const formatPrice = (price) => {
  const numberPrice = Number(price);

  if (Number.isNaN(numberPrice)) {
    return price;
  }

  return numberPrice.toLocaleString('vi-VN') + ' VND';
};

const ProductCard = ({ product, onEdit, onDelete, isDeleting }) => {
  const imageUrl = product.image || product.avatar || product.img;

  return (
    <article className="product-card">
      {imageUrl && <img src={imageUrl} alt={product.name} />}

      <div className="product-info">
        <h2>{product.name}</h2>
        {product.description && <p>{product.description}</p>}
        {product.price && <strong>{formatPrice(product.price)}</strong>}

        <div className="product-actions">
          <button type="button" className="edit-btn" onClick={() => onEdit(product)}>
            Sua
          </button>
          <button
            type="button"
            className="delete-btn"
            onClick={() => onDelete(product.id)}
            disabled={isDeleting}
          >
            {isDeleting ? 'Dang xoa...' : 'Xoa'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
