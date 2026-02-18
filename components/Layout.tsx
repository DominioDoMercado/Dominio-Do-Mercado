import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User as UserIcon, ShieldAlert, Menu, X, Wrench } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import GoldParticles from './GoldParticles';
import AdminDashboard from './AdminDashboard';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-neutral-950 text-yellow-100 font-sans relative flex flex-col">
      <GoldParticles />
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-yellow-600/30 shadow-lg shadow-yellow-900/10">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
             <div className="w-10 h-10 bg-gradient-to-br from-yellow-300 to-yellow-700 rounded flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                <span className="text-black font-serif font-black text-xl">D</span>
             </div>
             <div className="flex flex-col">
                <span className="text-xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 tracking-wide">
                  DOMÍNIO
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-yellow-500">Do Mercado</span>
             </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              to="/tools" 
              className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors ${isActive('/tools') ? 'text-yellow-400 drop-shadow-[0_0_5px_rgba(255,215,0,0.5)]' : 'text-neutral-400 hover:text-yellow-200'}`}
            >
              <Wrench size={16} /> Ferramentas VIP
            </Link>

            {user ? (
              <>
                 <span className="text-yellow-200/80 text-sm">Olá, <span className="font-bold text-yellow-400">{user.name}</span></span>
                 {isAdmin && (
                   <button 
                     onClick={() => setIsAdminOpen(true)}
                     className="flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-500/50 rounded hover:bg-red-900/50 text-red-300 transition-colors"
                   >
                     <ShieldAlert size={16} />
                     Painel Admin
                   </button>
                 )}
                 <button onClick={handleLogout} className="flex items-center gap-2 text-yellow-500 hover:text-white transition-colors">
                   <LogOut size={18} /> Sair
                 </button>
              </>
            ) : (
              <div className="flex gap-4">
                <Link to="/login" className="text-yellow-400 hover:text-white transition-colors">Login</Link>
                <Link to="/register" className="px-4 py-2 bg-yellow-600 text-black font-bold rounded hover:bg-yellow-500 transition-colors shadow-[0_0_10px_rgba(255,215,0,0.3)]">
                  Criar Conta
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-yellow-400" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-neutral-900 border-b border-yellow-800 p-4 flex flex-col gap-4">
             <Link to="/tools" className="text-yellow-400 block p-2 font-bold flex items-center gap-2"><Wrench size={16}/> Ferramentas VIP</Link>
             {user ? (
              <>
                 <div className="text-yellow-200">Olá, {user.name}</div>
                 {isAdmin && (
                   <button 
                     onClick={() => setIsAdminOpen(true)}
                     className="text-left text-red-400 font-bold"
                   >
                     Painel Admin
                   </button>
                 )}
                 <button onClick={handleLogout} className="text-left text-yellow-500">Sair</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-yellow-400 block p-2">Login</Link>
                <Link to="/register" className="text-yellow-400 block p-2">Criar Conta</Link>
              </>
            )}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8 relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-yellow-900/30 py-8 relative z-10">
        <div className="container mx-auto px-4 text-center text-yellow-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Domínio do Mercado. Todos os direitos reservados.</p>
          <p className="mt-2 text-xs text-neutral-500">Eduardo Lecardelli Cavalcante</p>
        </div>
      </footer>

      {/* Admin Modal */}
      {isAdmin && isAdminOpen && (
        <AdminDashboard onClose={() => setIsAdminOpen(false)} />
      )}
    </div>
  );
};

export default Layout;