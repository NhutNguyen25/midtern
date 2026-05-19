import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

// Khai báo hằng số chứa đường dẫn URL của API
const API_URL = 'https://6a028fdd0d92f63dd253c2cc.mockapi.io/api/v1/fechAPI';
const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  image: '',
};

// Component ProductList: Hiển thị danh sách sản phẩm
const ProductList = () => {
  // Khai báo và sử dụng State 
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingProductId, setEditingProductId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingProductId, setDeletingProductId] = useState(null);
  const isEditing = Boolean(editingProductId);

  // Gọi API để lấy dữ liệu với useEffect
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Khong lay duoc du lieu san pham');
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData(EMPTY_FORM);
    setEditingProductId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    const productPayload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: formData.price,
      image: formData.image.trim(),
    };

    try {
      const response = await fetch(
        isEditing ? `${API_URL}/${editingProductId}` : API_URL,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(productPayload),
        },
      );

      if (!response.ok) {
        throw new Error(isEditing ? 'Khong cap nhat duoc san pham' : 'Khong them duoc san pham');
      }

      const savedProduct = await response.json();

      setProducts((currentProducts) => {
        if (isEditing) {
          return currentProducts.map((product) =>
            product.id === editingProductId ? savedProduct : product,
          );
        }

        return [savedProduct, ...currentProducts];
      });

      resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProductId(product.id);
    setFormData({
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      image: product.image || product.avatar || product.img || '',
    });
  };

  const handleDeleteProduct = async (productId) => {
    const shouldDelete = window.confirm('Ban co chac chan muon xoa san pham nay?');

    if (!shouldDelete) {
      return;
    }

    setDeletingProductId(productId);
    setError('');

    try {
      const response = await fetch(`${API_URL}/${productId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Khong xoa duoc san pham');
      }

      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.id !== productId),
      );

      if (editingProductId === productId) {
        resetForm();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingProductId(null);
    }
  };

  if (loading) {
    return <h2 className="status-text">Dang tai san pham...</h2>;
  }

  return (
    <main className="shop-page">
      <h1>Flower Shop</h1>

      <form className="product-form" onSubmit={handleSubmit}>
        <h2>{isEditing ? 'Cap nhat san pham' : 'Them san pham moi'}</h2>

        <div className="form-grid">
          <label>
            Ten san pham
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Nhap ten san pham"
              required
            />
          </label>

          <label>
            Gia
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="Nhap gia san pham"
              min="0"
              required
            />
          </label>

          <label>
            Link anh
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="https://..."
            />
          </label>

          <label>
            Mo ta
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Nhap mo ta san pham"
              rows="3"
            />
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={submitting}>
            {submitting ? 'Dang luu...' : isEditing ? 'Cap nhat' : 'Them san pham'}
          </button>

          {isEditing && (
            <button type="button" className="cancel-btn" onClick={resetForm}>
              Huy
            </button>
          )}
        </div>
      </form>

      {error && <p className="error-text">{error}</p>}

      <section className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
            isDeleting={deletingProductId === product.id}
          />
        ))}
      </section>
    </main>
  );
};

export default ProductList;
