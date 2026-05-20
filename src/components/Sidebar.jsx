import { NavLink } from 'react-router-dom';
import { FiHome, FiBox, FiLogOut, FiX } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

export default function Sidebar({ isOpen, setIsOpen }) {
  const dispatch = useDispatch();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <FiHome /> },
    { name: 'Products', path: '/products', icon: <FiBox /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity" onClick={() => setIsOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 px-6 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-uh-green to-uh-orange flex items-center justify-center text-white font-bold text-lg shadow-sm">U</div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">Urban<span className="text-uh-orange">Harvest</span></span>
          </div>
          <button className="lg:hidden text-gray-400 hover:text-gray-600 p-1" onClick={() => setIsOpen(false)}>
            <FiX size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                  isActive 
                    ? 'bg-uh-green/10 text-uh-green-dark shadow-sm border-l-4 border-uh-orange' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent'
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={() => dispatch(logout())}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all font-medium"
          >
            <FiLogOut className="text-xl" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
