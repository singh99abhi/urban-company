import { FiShoppingBag, FiDollarSign, FiUsers, FiClock } from 'react-icons/fi';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { mockStats, mockOrders } from '../utils/mockData';

export default function Dashboard() {
  const statCards = [
    { title: 'Total Orders', value: mockStats.totalOrders.toLocaleString(), icon: <FiShoppingBag />, trend: { value: 12, isPositive: true } },
    { title: 'Total Revenue', value: `$${mockStats.revenue.toLocaleString()}`, icon: <FiDollarSign />, trend: { value: 8.5, isPositive: true } },
    { title: 'Active Users', value: mockStats.activeUsers.toLocaleString(), icon: <FiUsers />, trend: { value: 2.4, isPositive: true } },
    { title: 'Pending Deliveries', value: mockStats.pendingDeliveries, icon: <FiClock />, trend: { value: 1.2, isPositive: false } },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card key={index} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">Recent Orders</h2>
          <button className="text-sm font-semibold text-uh-orange hover:text-uh-orange-dark transition-colors bg-uh-orange/10 px-3 py-1.5 rounded-lg">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">{order.id}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-600">{order.customer}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-400">{order.date}</td>
                  <td className="px-6 py-4 text-sm font-black text-slate-800">${order.total.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm">
                    <Badge text={order.status} type={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
