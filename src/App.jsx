import { useState } from "react";
import Cart from "./components/Cart.jsx";
import Button from "./components/Button.jsx";

// 1. Dữ liệu giả lập
const PRODUCTS = [
  {
    id: "1",
    name: "iPhone 15 Pro Max Titanium",
    price: 1200,
    image: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg",
    description: "Titanium tự nhiên, 256GB"
  },
  {
    id: "2",
    name: "MacBook Air M2 15 inch",
    price: 1499,
    image: "https://cdn.tgdd.vn/Products/Images/44/282827/macbook-air-m2-2022-gray-600x600.jpg",
    description: "Chip M2, 8GB/256GB, Màu xám"
  },
  {
    id: "3",
    name: "AirPods Pro Gen 2",
    price: 249,
    image: "https://cdn.tgdd.vn/Products/Images/54/289663/airpods-pro-2-thumb-600x600.jpg",
    description: "Chống ồn chủ động, USB-C"
  },
  {
    id: "4",
    name: "Samsung Galaxy S24 Ultra",
    price: 1100,
    image: "https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg",
    description: "AI Camera, S-Pen, 512GB"
  },
  {
    id: "5",
    name: "Bàn phím Keychron K2",
    price: 99,
    image: "https://cdn.tgdd.vn/Products/Images/54/236026/ban-phim-co-keychron-k2-v2-1-600x600.jpg",
    description: "Cơ quang học, Led RGB"
  },
  {
    id: "6",
    name: "Chuột Logitech MX Master 3S",
    price: 105,
    image: "https://cdn.tgdd.vn/Products/Images/86/282298/chuot-khong-day-logitech-mx-master-3s-1-600x600.jpg",
    description: "Yên tĩnh, cuộn siêu tốc"
  }
];

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // --- LOGIC ---
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = (selectedItems) => {
    const totalAmount = selectedItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    alert(`🎉 THANH TOÁN THÀNH CÔNG!\n\nBạn đã mua ${selectedItems.length} món hàng.\nTổng thiệt hại: $${totalAmount.toLocaleString()}`);
    console.log("Server Payload:", selectedItems);
    const boughtIds = selectedItems.map(item => item.id);
    setCartItems(prev => prev.filter(item => !boughtIds.includes(item.id)));
    setIsCartOpen(false);
  };

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-700">

      {/* --- HEADER --- */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-indigo-50 sticky top-0 z-40 transition-all">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <span className="text-4xl filter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">🛍️</span>
            <div className="flex flex-col">
              <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 tracking-tight">
                Big Boss
              </h1>
              <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">E-Commerce</span>
            </div>
          </div>

          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-3 rounded-xl hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 transition-all duration-200 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg"
                 className="h-7 w-7 transition-transform group-hover:scale-110" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>

            {totalItemsCount > 0 && (
              <span
                className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm animate-bounce">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="container mx-auto px-6 py-10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-800">Sản phẩm nổi bật</h2>
            <p className="text-slate-500 mt-1">Lựa chọn tốt nhất dành cho Big Boss</p>
          </div>
          <span className="bg-white px-4 py-2 rounded-xl text-slate-600 text-sm font-semibold border border-slate-200 shadow-sm">
            {PRODUCTS.length} sản phẩm
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {PRODUCTS.map(product => (
            <div key={product.id}
                 className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-300 flex flex-col group">

              {/* Image Area */}
              <div className="h-64 overflow-hidden bg-slate-50 relative p-6 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay Button */}
                <div
                  className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold shadow-lg shadow-indigo-500/20 hover:bg-indigo-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 flex items-center gap-2"
                  >
                    <span>+</span> Thêm nhanh
                  </button>
                </div>
              </div>

              {/* Info Area */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-slate-800 mb-2 leading-tight min-h-[3rem]"
                    title={product.name}>{product.name}</h3>
                <p className="text-slate-500 text-sm mb-6 line-clamp-2 flex-1">{product.description}</p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                  {/* GIÁ TIỀN MÀU ĐỎ */}
                  <span className="text-2xl font-extrabold text-red-600">${product.price.toLocaleString()}</span>
                  <Button
                    onClick={() => handleAddToCart(product)}
                    variant="outline"
                    className="!py-2 !px-4 text-sm !border-2 !font-bold"
                  >
                    Mua ngay
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- CART DRAWER --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          ></div>

          {/* Drawer Content */}
          <div
            className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-[slideIn_0.3s_cubic-bezier(0.16,1,0.3,1)]">

            {/* Đã XÓA nút đóng ở đây để chuyển vào bên trong Cart.jsx */}

            <div className="flex-1 h-full overflow-hidden">
              <Cart
                items={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onCheckout={handleCheckout}
                onClose={() => setIsCartOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;