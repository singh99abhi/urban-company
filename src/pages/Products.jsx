import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FiPlus, FiSearch, FiX, FiCheck } from 'react-icons/fi';
import { setSearchTerm, setFilterStatus, addProduct, toggleProductStatus } from '../store/productsSlice';
import Button from '../components/Button';
import Badge from '../components/Badge';

export default function Products() {
  const dispatch = useDispatch();
  const { items, searchTerm, filterStatus } = useSelector(state => state.products);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newProduct, setNewProduct] = useState({ name: '', category: '', price: '', stock: '', image: '📦' });

  const filteredProducts = items.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || product.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleAddProduct = (e) => {
    e.preventDefault();
    const product = {
      ...newProduct,
      id: Date.now(),
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock),
      status: parseInt(newProduct.stock) > 0 ? 'Available' : 'Out of Stock',
    };
    dispatch(addProduct(product));
    setIsModalOpen(false);
    setNewProduct({ name: '', category: '', price: '', stock: '', image: '📦' });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto bg-white border border-gray-200 rounded-2xl px-4 py-2.5 shadow-sm focus-within:ring-4 focus-within:ring-uh-green/10 focus-within:border-uh-green transition-all">
          <FiSearch className="text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="bg-transparent border-none outline-none text-sm w-full sm:w-64 text-slate-800 font-medium placeholder-gray-400"
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          />
        </div>
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <select 
            className="w-full sm:w-auto bg-white border border-gray-200 rounded-2xl px-4 py-2.5 text-sm font-semibold text-slate-700 outline-none focus:ring-4 focus:ring-uh-green/10 focus:border-uh-green shadow-sm cursor-pointer"
            value={filterStatus}
            onChange={(e) => dispatch(setFilterStatus(e.target.value))}
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
          
          <Button variant="orange" onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto whitespace-nowrap !rounded-2xl">
            <FiPlus size={18} /> Add Product
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-300 group flex flex-col relative overflow-hidden">
            {/* Status Indicator Bar */}
            <div className={`absolute top-0 left-0 w-full h-1 ${product.status === 'Available' ? 'bg-uh-green' : 'bg-red-400'}`}></div>
            
            <div className="flex items-start justify-between mb-5 mt-2">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-gray-100 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
                {product.image}
              </div>
              <Badge text={product.status} type={product.status} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-uh-orange font-bold uppercase tracking-wider mb-1.5">{product.category}</p>
              <h3 className="text-lg font-bold text-slate-800 leading-tight mb-2 group-hover:text-uh-green transition-colors">{product.name}</h3>
              <p className="text-2xl font-black text-slate-800 mb-1">${product.price.toFixed(2)}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-sm text-gray-500 font-semibold">Stock: <span className={`px-2 py-0.5 rounded-md ${product.stock > 0 ? 'bg-slate-100 text-slate-700' : 'bg-red-50 text-red-600'}`}>{product.stock}</span></span>
              <button 
                onClick={() => dispatch(toggleProductStatus(product.id))}
                className="text-xs font-bold text-gray-500 hover:text-uh-green transition-colors flex items-center gap-1 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg hover:bg-green-50 hover:border-green-100"
              >
                Toggle
              </button>
            </div>
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white rounded-3xl border-2 border-gray-100 border-dashed">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">No products found</h3>
            <p className="text-gray-500 font-medium">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-white">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800">Add New Product</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-full transition-colors">
                <FiX size={20} />
              </button>
            </div>
            <form onSubmit={handleAddProduct} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Product Name</label>
                <input required type="text" placeholder="e.g. Fresh Apples" className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-uh-green/10 focus:border-uh-green outline-none font-medium text-slate-800 transition-all" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Category</label>
                  <input required type="text" placeholder="Produce" className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-uh-green/10 focus:border-uh-green outline-none font-medium text-slate-800 transition-all" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Emoji (Icon)</label>
                  <input required type="text" placeholder="🍎" className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-uh-green/10 focus:border-uh-green outline-none font-medium text-slate-800 transition-all text-center text-xl" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Price ($)</label>
                  <input required type="number" step="0.01" min="0" placeholder="0.00" className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-uh-green/10 focus:border-uh-green outline-none font-medium text-slate-800 transition-all" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Stock</label>
                  <input required type="number" min="0" placeholder="0" className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-uh-green/10 focus:border-uh-green outline-none font-medium text-slate-800 transition-all" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} />
                </div>
              </div>
              <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-end gap-3">
                <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button type="submit"><FiCheck /> Save Product</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
