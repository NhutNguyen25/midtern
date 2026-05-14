import './App.css'

const mockDatabase = {
  categories: [
    {
      id: 1,
      name: 'Hoa sinh nhat',
      description: 'Nhung bo hoa tuoi sang, de tang ban be va nguoi than.',
    },
    {
      id: 2,
      name: 'Hoa khai truong',
      description: 'Ke hoa va gio hoa co tong mau noi bat cho ngay mo ban.',
    },
    {
      id: 3,
      name: 'Hoa tinh yeu',
      description: 'Hoa hong, tulip va cac mau hoa lang man.',
    },
  ],
  products: [
    {
      id: 1,
      name: 'Bo hong pastel',
      price: 350000,
      oldPrice: 420000,
      categoryId: 1,
      image:
        'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      sold: 126,
      isHot: true,
    },
    {
      id: 2,
      name: 'Gio lan vang',
      price: 1200000,
      oldPrice: 1350000,
      categoryId: 2,
      image:
        'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      sold: 54,
      isHot: false,
    },
    {
      id: 3,
      name: 'Hop hoa baby',
      price: 420000,
      oldPrice: 0,
      categoryId: 1,
      image:
        'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      sold: 98,
      isHot: false,
    },
    {
      id: 4,
      name: 'Bo tulip do',
      price: 690000,
      oldPrice: 760000,
      categoryId: 3,
      image:
        'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80',
      rating: 5,
      sold: 143,
      isHot: true,
    },
    {
      id: 5,
      name: 'Ke hoa khai truong',
      price: 1650000,
      oldPrice: 0,
      categoryId: 2,
      image:
        'https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=800&q=80',
      rating: 4.6,
      sold: 37,
      isHot: false,
    },
    {
      id: 6,
      name: 'Bo lavender',
      price: 580000,
      oldPrice: 650000,
      categoryId: 3,
      image:
        'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      sold: 81,
      isHot: false,
    },
  ],
}

// Ham dinh dang tien te VND
const formatCurrency = (value) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(value)

function App() {
  // Lấy ra hai thuộc tính tên là categories (danh mục) và products (sản phẩm) từ một đối tượng có tên là mockDatabase.
  const { categories, products } = mockDatabase

  // Định nghĩa một hàm (arrow function) tên là getCategoryById. Hàm này nhận vào một tham số categoryId.
  const getCategoryById = (categoryId) =>
    categories.find((category) => category.id === categoryId)

  // Tạo ra một biến mới tên là hotProducts, chứa danh sách các sản phẩm nổi bật.
  const hotProducts = products.filter((product) => product.isHot)

  return (
    <main className="shop-page">
      <section className="shop-hero">
        <div>
          <p className="eyebrow">Flower API mock</p>
          <h1>Danh sach san pham hoa</h1>
          <p className="hero-text">
            Du lieu duoc tao tu mock database gom bang categories va products,
            sau do render bang React map.
          </p>
        </div>

        <div className="hero-stats" aria-label="Thong ke cua hang">
          <span>
             {/* .length hiển thị tổng số lượng */}
            <strong>{products.length}</strong>
            San pham
          </span>
          <span>
            <strong>{categories.length}</strong>
            Danh muc
          </span>
          <span>
            <strong>{hotProducts.length}</strong>
            Dang hot
          </span>
        </div>
      </section>

      <section className="shop-layout">
        <aside className="category-panel">
          <h2>Danh muc</h2>
          <div className="category-list">

               {/* Sử dụng phương thức map để duyệt qua mảng products và để đếm xem có bao nhiêu sản phẩm thuộc về danh mục */}
            {categories.map((category) => {
              const productCount = products.filter(
                (product) => product.categoryId === category.id,
              ).length

              return (
                <article className="category-item" key={category.id}>
                  <div>
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>
                  <strong>{productCount}</strong>
                </article>
              )
            })}
          </div>
        </aside>

        <section className="product-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Products</p>
              <h2>San pham noi bat</h2>
            </div>
            <span>{products.length} ket qua</span>
          </div>

          <div className="product-grid">
            
            {/* xuất toàn bộ sản phẩm ra màn hình dưới dạng thẻ (product-card) */}
            {products.map((product) => {
              const category = getCategoryById(product.categoryId)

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
              )
            })}
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
