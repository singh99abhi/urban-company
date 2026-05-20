import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../store/authSlice';
import Button from '../components/Button';
import { FiMail, FiLock } from 'react-icons/fi';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      dispatch(login({ name: email.split('@')[0], email }));
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-uh-green/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-uh-orange/20 rounded-full blur-[100px]" />

      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white w-full max-w-md z-10 mx-4">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-uh-green to-uh-orange mx-auto flex items-center justify-center text-white font-bold text-3xl shadow-lg mb-4 transform -rotate-6 hover:rotate-0 transition-transform">U</div>
          <h2 className="text-2xl font-bold text-slate-800">Welcome to Urban<span className="text-uh-orange">Harvest</span></h2>
          <p className="text-gray-500 mt-2 font-medium">Sign in to manage your deliveries</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <FiMail className="text-gray-400" />
              </div>
              <input
                type="email"
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-uh-green/10 focus:border-uh-green outline-none transition-all text-slate-800 font-medium placeholder-gray-400"
                placeholder="admin@urbanharvest.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <FiLock className="text-gray-400" />
              </div>
              <input
                type="password"
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-uh-green/10 focus:border-uh-green outline-none transition-all text-slate-800 font-medium placeholder-gray-400"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-4.5 h-4.5 rounded text-uh-green border-gray-300 focus:ring-uh-green accent-uh-green" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">Remember me</span>
            </label>
            <a href="#" className="text-sm text-uh-green font-bold hover:text-uh-green-dark transition-colors">Forgot password?</a>
          </div>

          <Button variant="orange" type="submit" className="w-full mt-6 py-3.5 text-base shadow-lg shadow-uh-orange/20">
            Sign In to Dashboard
          </Button>
        </form>
      </div>
    </div>
  );
}
