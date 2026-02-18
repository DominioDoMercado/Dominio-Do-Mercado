
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import GoldButton from '../components/GoldButton';
import { Check, AlertCircle } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{type: 'success'|'error', text: string} | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    
    const result = await login(email, password);
    setLoading(false);
    
    if (result.success) {
      setFeedback({ type: 'success', text: 'Acesso Autorizado! Entrando...' });
      setTimeout(() => {
          navigate('/');
      }, 1500);
    } else {
      setFeedback({ type: 'error', text: result.message || 'Falha na autenticação.' });
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-yellow-600/50 rounded-3xl shadow-[0_0_100px_rgba(255,215,0,0.15)] relative overflow-hidden p-8 animate-float">
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent animate-shimmer-card" />
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-500/20 rounded-full blur-2xl" />
        
        <h2 className="text-4xl font-serif font-black text-center text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 to-yellow-600 mb-2">
          BEM-VINDO
        </h2>
        <p className="text-center text-yellow-100/50 text-sm mb-8">Faça login para acessar seu império</p>
        
        {/* Feedback Message */}
        {feedback && (
            <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-bold border ${feedback.type === 'success' ? 'bg-green-900/40 border-green-500/50 text-green-400' : 'bg-red-900/40 border-red-500/50 text-red-400'}`}>
                {feedback.type === 'success' ? <Check size={20} /> : <AlertCircle size={20} />}
                {feedback.text}
            </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-yellow-600 font-bold ml-1">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/60 border border-yellow-900/50 rounded-xl p-4 text-yellow-100 focus:border-yellow-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.2)] outline-none transition-all placeholder:text-neutral-700"
              placeholder="seu@email.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-yellow-600 font-bold ml-1">Senha</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/60 border border-yellow-900/50 rounded-xl p-4 text-yellow-100 focus:border-yellow-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.2)] outline-none transition-all placeholder:text-neutral-700"
              placeholder="••••••••"
            />
          </div>

          <div className="pt-4 space-y-4">
            <GoldButton type="submit" fullWidth disabled={loading}>
              {loading ? 'Autenticando...' : 'Entrar no Sistema'}
            </GoldButton>
          </div>
        </form>

        <div className="mt-8 text-center text-sm text-neutral-500">
          Ainda não é membro? <span onClick={() => navigate('/register')} className="text-yellow-500 cursor-pointer hover:underline font-bold">Solicitar Acesso</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
