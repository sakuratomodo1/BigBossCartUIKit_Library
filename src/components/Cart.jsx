import { useState } from 'react';
import Button from './Button';
import Card from './Card';
import Modal from './Modal';

// Thêm prop onClose vào đây để xử lý đóng Cart từ bên trong
const Cart = ({ items = [], onRemoveItem, onUpdateQuantity, onCheckout, onClose }) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  // Logic Derived State
  const validSelectedIds = selectedIds.filter(id => items.some(item => item.id === id));

  const handleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(itemId => itemId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(items.map(item => item.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      onRemoveItem(deleteId);
      setSelectedIds(selectedIds.filter(id => id !== deleteId));
      setModalOpen(false);
      setDeleteId(null);
    }
  };

  const selectedItems = items.filter(item => validSelectedIds.includes(item.id));
  const total = selectedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (items.length === 0) {
    return (
      <div className="flex flex-col h-full bg-white relative">
        {/* Nút đóng cho trường hợp Cart trống */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col items-center justify-center flex-1 p-10 text-center space-y-4">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-4xl">
            🛒
          </div>
          <p className="text-slate-500 font-medium text-lg">Giỏ hàng của bạn đang trống!</p>
          <p className="text-slate-400 text-sm">Hãy quay lại và thêm vài món đồ xịn sò nhé.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white font-sans">

      {/* HEADER: Đã sửa layout để không bị đè */}
      <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Giỏ hàng <span className="text-red-600 text-lg ml-1">({items.length})</span>
          </h2>
        </div>

        {/* Cụm bên phải: Chọn tất cả + Nút đóng */}
        <div className="flex items-center gap-4">
          <label className="text-sm font-semibold text-indigo-600 cursor-pointer flex items-center gap-2 hover:bg-indigo-50 px-2 py-1.5 rounded-lg transition-colors select-none">
            <input
              type="checkbox"
              className="w-5 h-5 rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all"
              checked={items.length > 0 && validSelectedIds.length === items.length}
              onChange={handleSelectAll}
            />
            <span className="hidden sm:inline">Chọn tất cả</span>
          </label>

          {/* Nút Đóng (X) đưa vào đây */}
          <button
            onClick={onClose}
            className="p-2 bg-slate-100 text-slate-500 rounded-full hover:bg-red-100 hover:text-red-500 transition-all"
            title="Đóng giỏ hàng"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* BODY */}
      <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-slate-50">
        {items.map(item => (
          <Card key={item.id} className="flex gap-5 p-4 group hover:shadow-indigo-500/10 hover:border-indigo-100 transition-all duration-300 !bg-white !rounded-2xl border-transparent">
            {/* Checkbox */}
            <div className="flex items-center justify-center">
              <input
                type="checkbox"
                checked={selectedIds.includes(item.id)}
                onChange={() => handleSelect(item.id)}
                className="w-5 h-5 cursor-pointer rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all"
              />
            </div>

            {/* Image */}
            <div className="h-24 w-24 flex-shrink-0 border border-slate-100 rounded-xl overflow-hidden bg-white p-2">
              <img src={item.image} alt={item.name} className="h-full w-full object-contain mix-blend-multiply" />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-between py-1">
              <div className="flex justify-between items-start gap-3">
                <h4 className="font-bold text-slate-800 text-base leading-snug line-clamp-2 hover:text-indigo-600 transition-colors cursor-pointer">{item.name}</h4>
                {/* GIÁ TIỀN MÀU ĐỎ */}
                <p className="font-extrabold text-red-600 text-lg">${item.price.toLocaleString()}</p>
              </div>

              <div className="flex justify-between items-end mt-2">
                {/* Quantity Control */}
                <div className="flex items-center bg-slate-100 rounded-xl p-1 space-x-1">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm hover:text-indigo-600 disabled:opacity-50 transition-colors font-bold"
                  >-</button>
                  <span className="text-sm font-bold w-8 text-center text-slate-800">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm hover:text-indigo-600 transition-colors font-bold"
                  >+</button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => handleDeleteClick(item.id)}
                  className="text-sm font-medium text-slate-400 hover:text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all"
                >
                  Xóa
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* FOOTER */}
      <div className="p-6 border-t border-slate-100 bg-white z-20 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        <div className="flex justify-between items-end mb-5">
          <div>
            <span className="text-slate-400 text-sm font-medium block mb-1">Đã chọn</span>
            <span className="font-bold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg text-sm">{validSelectedIds.length} sản phẩm</span>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Tổng thanh toán</span>
            {/* TỔNG TIỀN MÀU ĐỎ */}
            <div className="text-3xl font-extrabold text-red-600 leading-none mt-1">
              ${total.toLocaleString()}
            </div>
          </div>
        </div>

        <Button
          onClick={() => onCheckout(selectedItems)}
          variant="primary"
          className={`w-full py-4 text-lg font-bold flex justify-center items-center gap-3 rounded-2xl ${validSelectedIds.length === 0 ? 'opacity-50 grayscale cursor-not-allowed shadow-none' : 'shadow-indigo-500/40 hover:shadow-indigo-500/60 hover:-translate-y-0.5'}`}
          disabled={validSelectedIds.length === 0}
        >
          <span>Thanh toán ngay</span>
          {validSelectedIds.length > 0 && (
            <span className="bg-white/20 px-2.5 py-0.5 rounded-md text-sm font-semibold">
              ${total.toLocaleString()}
            </span>
          )}
        </Button>
      </div>

      <Modal isOpen={isModalOpen} title="Xóa sản phẩm?" onCancel={() => setModalOpen(false)} onConfirm={confirmDelete}>
        <p>Bạn có chắc chắn muốn bỏ sản phẩm này ra khỏi giỏ hàng không?</p>
      </Modal>
    </div>
  );
};

export default Cart;