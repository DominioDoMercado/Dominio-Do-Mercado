
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import GoldButton from '../components/GoldButton';
import { Check, AlertCircle } from 'lucide-react';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{type: 'success'|'error', text: string} | null>(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    
    const result = await register(name, email, password);
    setLoading(false);
    
    if (result.success) {
      setFeedback({ type: 'success', text: 'Conta criada com sucesso! Redirecionando...' });
      setTimeout(() => {
          navigate('/');
      }, 1500);
    } else {
      setFeedback({ type: 'error', text: result.message || 'Erro ao criar conta.' });
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-yellow-600/50 rounded-3xl shadow-[0_0_100px_rgba(255,215,0,0.15)] relative overflow-hidden p-8 animate-float">
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent animate-shimmer-card" />
        
        <h2 className="text-3xl font-serif font-black text-center text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 to-yellow-600 mb-2">
          NOVA CONTA
        </h2>
        <p className="text-center text-yellow-100/50 text-sm mb-8">Inicie sua jornada para o topo</p>

        {/* Feedback Message */}
        {feedback && (
            <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-bold border ${feedback.type === 'success' ? 'bg-green-900/40 border-green-500/50 text-green-400' : 'bg-red-900/40 border-red-500/50 text-red-400'}`}>
                {feedback.type === 'success' ? <Check size={20} /> : <AlertCircle size={20} />}
                {feedback.text}
            </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-yellow-600 font-bold ml-1">Nome Completo</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/60 border border-yellow-900/50 rounded-xl p-3 text-yellow-100 focus:border-yellow-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.2)] outline-none transition-all placeholder:text-neutral-700"
              placeholder="Seu nome de sucesso"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-yellow-600 font-bold ml-1">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/60 border border-yellow-900/50 rounded-xl p-3 text-yellow-100 focus:border-yellow-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.2)] outline-none transition-all placeholder:text-neutral-700"
              placeholder="seu@email.com"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-yellow-600 font-bold ml-1">Senha</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/60 border border-yellow-900/50 rounded-xl p-3 text-yellow-100 focus:border-yellow-500 focus:shadow-[0_0_20px_rgba(255,215,0,0.2)] outline-none transition-all placeholder:text-neutral-700"
              placeholder="••••••••"
            />
          </div>

          <div className="pt-4 space-y-4">
            <GoldButton type="submit" fullWidth disabled={loading}>
              {loading ? 'Processando...' : 'Criar Acesso VIP'}
            </GoldButton>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-neutral-500">
          Já possui acesso? <span onClick={() => navigate('/login')} className="text-yellow-500 cursor-pointer hover:underline font-bold">Fazer Login</span>
        </div>
      </div>
    </div>
  );
};

export default Register;
