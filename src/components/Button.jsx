export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
  const baseClasses = "px-4 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 active:scale-95";
  const variants = {
    primary: "bg-uh-green hover:bg-uh-green-dark text-white shadow-sm hover:shadow-md",
    secondary: "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 shadow-sm",
    danger: "bg-red-50 hover:bg-red-100 text-red-600 border border-red-100",
    orange: "bg-uh-orange hover:bg-uh-orange-dark text-white shadow-sm hover:shadow-md"
  };
  return (
    <button onClick={onClick} className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
