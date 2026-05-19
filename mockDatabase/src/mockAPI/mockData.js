export const mockDatabase = {
  categories: [
    { id: 1, name: 'Hoa sinh nhat', description: 'Nhung bo hoa tuoi sang, de tang ban be va nguoi than.' },
    { id: 2, name: 'Hoa khai truong', description: 'Ke hoa va gio hoa co tong mau noi bat cho ngay mo ban.' },
    { id: 3, name: 'Hoa tinh yeu', description: 'Hoa hong, tulip va cac mau hoa lang man.' },   
  ],
  products: [
    { id: 1, name: 'Bo hong pastel', price: 350000, oldPrice: 420000, categoryId: 1, image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=800&q=80', rating: 4.8, sold: 126, isHot: true },
    { id: 2, name: 'Gio lan vang', price: 1200000, oldPrice: 1350000, categoryId: 2, image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80', rating: 4.7, sold: 54, isHot: false },
    { id: 3, name: 'Hop hoa baby', price: 420000, oldPrice: 0, categoryId: 1, image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=800&q=80', rating: 4.9, sold: 98, isHot: false },
    { id: 4, name: 'Bo tulip do', price: 690000, oldPrice: 760000, categoryId: 3, image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80', rating: 5, sold: 143, isHot: true },
    { id: 5, name: 'Ke hoa khai truong', price: 1650000, oldPrice: 0, categoryId: 2, image: 'https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=800&q=80', rating: 4.6, sold: 37, isHot: false },
    { id: 6, name: 'Bo lavender', price: 580000, oldPrice: 650000, categoryId: 3, image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80', rating: 4.8, sold: 81, isHot: false },
  ],
};
 