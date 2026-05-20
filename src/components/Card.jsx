export default function Card({ title, value, icon, trend }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 flex items-center justify-between group hover:-translate-y-1">
      <div>
        <p className="text-sm text-gray-500 font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-uh-green transition-colors">{value}</h3>
        {trend && (
          <p className={`text-xs mt-2 font-medium flex items-center gap-1 ${trend.isPositive ? 'text-uh-green' : 'text-red-500'}`}>
            <span className="text-base">{trend.isPositive ? '↑' : '↓'}</span> 
            {trend.value}% from last month
          </p>
        )}
      </div>
      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-gray-400 group-hover:bg-uh-orange/10 group-hover:text-uh-orange text-2xl transition-all duration-300">
        {icon}
      </div>
    </div>
  );
}
