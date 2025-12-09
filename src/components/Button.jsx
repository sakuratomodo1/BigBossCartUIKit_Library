const Button = ({ onClick, children, variant = "primary", className = "" }) => {
  // Base styles: Bo góc lớn (rounded-xl), font đậm vừa phải
  const baseClasses = "px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95";

  // Variant styles: Màu sắc Indigo chủ đạo
  const variants = {
    primary: "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 hover:shadow-indigo-500/50 focus:ring-indigo-500",
    danger: "bg-red-500 text-white shadow-lg shadow-red-500/30 hover:bg-red-600 focus:ring-red-500",
    success: "bg-emerald-600 text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-700 focus:ring-emerald-500",
    outline: "border-2 border-slate-200 text-slate-700 hover:border-indigo-600 hover:text-indigo-600 hover:bg-indigo-50 focus:ring-slate-500"
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;