import { FiMenu, FiBell, FiSearch } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

export default function TopHeader({ toggleSidebar }) {
  const { user } = useSelector(state => state.auth);
  const location = useLocation();
  
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard Overview';
      case '/products': return 'Product Management';
      default: return 'Urban Harvest';
    }
  };

  return (
    <header className="bg-white/70 backdrop-blur-md border-b border-gray-200 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 h-16 transition-all">
      <div className="flex items-center gap-3">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <FiMenu size={22} />
        </button>
        <h1 className="text-xl font-bold text-slate-800">{getPageTitle()}</h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden md:flex items-center bg-slate-50 border border-gray-200 rounded-full px-4 py-1.5 focus-within:ring-2 focus-within:ring-uh-green/20 focus-within:border-uh-green transition-all">
          <FiSearch className="text-gray-400 mr-2" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent border-none outline-none text-sm w-48 text-slate-700 placeholder-gray-400"
          />
        </div>
        
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
          <FiBell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-uh-orange rounded-full border border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-2 sm:pl-5 sm:border-l border-gray-200">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-slate-800 leading-tight">{user?.name || 'Admin User'}</p>
            <p className="text-xs text-gray-500 font-medium">Manager</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-uh-green to-uh-orange text-white flex items-center justify-center font-bold shadow-sm border-2 border-white cursor-pointer hover:scale-105 transition-transform">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
          </div>
        </div>
      </div>
    </header>
  );
}
