const Modal = ({ isOpen, title, children, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden transform transition-all animate-[fadeIn_0.2s_ease-out]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-800">{title}</h3>
        </div>

        {/* Body */}
        <div className="px-6 py-6 text-slate-600 leading-relaxed">
          {children}
        </div>

        {/* Footer */}
        <div className="px-6 py-5 bg-slate-50 flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-5 py-2.5 text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 font-semibold transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2.5 text-white bg-red-500 shadow-lg shadow-red-500/30 rounded-xl hover:bg-red-600 font-semibold transition-all"
          >
            Đồng ý
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;