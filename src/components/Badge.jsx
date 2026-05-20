export default function Badge({ text, type }) {
  const baseClasses = "px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap border";
  const typeClasses = {
    Available: "bg-green-50 text-green-700 border-green-200",
    'Out of Stock': "bg-red-50 text-red-700 border-red-200",
    Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Pending: "bg-orange-50 text-orange-700 border-orange-200",
    Processing: "bg-blue-50 text-blue-700 border-blue-200",
    Cancelled: "bg-gray-50 text-gray-700 border-gray-200"
  };
  return <span className={`${baseClasses} ${typeClasses[type] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>{text}</span>;
}
