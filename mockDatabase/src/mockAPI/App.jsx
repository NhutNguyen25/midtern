import '../App.css';
import { mockDatabase } from './mockData';
import CategoryPanel from './CategoryPanel';
import ProductGrid from './ProductGrid';

// Tạo ra biến mới hotProducts, chứa danh sách các sản phẩm nổi bật.
function App() {
  const { categories, products } = mockDatabase;
  const hotProducts = products.filter((product) => product.isHot);

  return (
    <main className="shop-page">
      <section className="shop-hero">
        <div>
          <p className="eyebrow">Flower API mock</p>
          <h1>Danh sach san pham hoa</h1>
          <p className="hero-text">
            Du lieu duoc tao tu mock database gom bang categories va products, sau do render bang React map.
          </p>
        </div>
        <div className="hero-stats" aria-label="Thong ke cua hang">
          <span>
            <strong>{products.length}</strong> San pham
          </span>
          <span>
            <strong>{categories.length}</strong> Danh muc
          </span>
          <span>
            <strong>{hotProducts.length}</strong> Dang hot
          </span>
        </div>
      </section>

      <section className="shop-layout">
        {/* Truyền dữ liệu sang component Danh mục */}
        <CategoryPanel categories={categories} products={products} />
        
        {/* Truyền dữ liệu sang lưới sản phẩm */}
        <ProductGrid products={products} categories={categories} />
      </section>
    </main>
  );
}

export default App;
