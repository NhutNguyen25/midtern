import { useEffect, useState } from 'react';
import './App.css';

// 1. THAY URL THẬT CỦA BẠN VÀO ĐÂY
const API_URL = 'https://mockapi.io';

function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCateId, setSelectedCateId] = useState(null); // State để lọc

  useEffect(() => {
    async function getData() {
      try {
        const [categoriesRes, productsRes] = await Promise.all([
          fetch(`${API_URL}/categories`),
          fetch(`${API_URL}/products`),
        ]);
        const categoriesData = await categoriesRes.json();
        const productsData = await productsRes.json();

        setCategories(categoriesData);
        setProducts(productsData);
      } catch (error) {
        console.error("Lỗi lấy dữ liệu:", error);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, []);

  // Hàm tìm tên danh mục
  const getCategoryName = (categoryId) => {
    const category = categories.find((item) => item.id === String(categoryId));
    return category ? category.name : 'Chưa phân loại';
  };

  // Logic Lọc sản phẩm
  const displayedProducts = selectedCateId
    ? products.filter((p) => p.categoryId === selectedCateId)
    : products;

  if (loading) return <div className="loading">Đang tải tiệm hoa...</div>;

  return (
    <main className="shop-page">
      <header>
        <h1>Tiệm Hoa Tươi MockAPI</h1>
        <button onClick={() => setSelectedCateId(null)}>Xem tất cả</button>
      </header>

      <section className="shop-layout" style={{ display: 'flex', gap: '20px' }}>
        {/* CỘT BÊN TRÁI: DANH MỤC */}
        <aside className="category-panel" style={{ width: '250px' }}>
          <h2>Danh mục</h2>
          {categories.map((category) => (
            <div 
              key={category.id} 
              className={`cate-item ${selectedCateId === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCateId(category.id)}
              style={{ cursor: 'pointer', padding: '10px', border: '1px solid #ddd', marginBottom: '5px' }}
            >
              <h3>{category.name}</h3>
              <small>{products.filter(p => p.categoryId === category.id).length} sản phẩm</small>
            </div>
          ))}
        </aside>

        {/* CỘT BÊN PHẢI: SẢN PHẨM */}
        <section className="product-grid" style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
          {displayedProducts.map((product) => (
            <article className="product-card" key={product.id} style={{ border: '1px solid #eee', padding: '10px' }}>
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
              {product.isHot && <span style={{ background: 'red', color: '#fff' }}>HOT</span>}
              <p style={{ color: 'gray' }}>{getCategoryName(product.categoryId)}</p>
              <h3>{product.name}</h3>
              <p>⭐ {product.rating} - Đã bán {product.sold}</p>
              <strong style={{ color: 'green' }}>
                {Number(product.price).toLocaleString('vi-VN')} đ
              </strong>
              <br />
              <button>Đặt hoa ngay</button>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}

export default App;
