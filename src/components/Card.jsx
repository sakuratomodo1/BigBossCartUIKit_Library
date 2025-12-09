const Card = ({ children, className = "" }) => {
  return (
    <div className={`bg-white border border-slate-100 rounded-2xl shadow-sm ${className}`}>
      {children}
    </div>
  );
};

export default Card;