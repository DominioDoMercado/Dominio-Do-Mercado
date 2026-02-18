import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Radar, Plus, Save, Trash2, Edit2, X, TrendingUp, AlertCircle, CheckCircle, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ADMIN_EMAIL } from '../constants';
import { Product, CompetitionLevel } from '../types';
import { getProducts, saveProduct, deleteProduct } from '../services/productService';
import { getCourses } from '../services/courseService';
import GoldButton from '../components/GoldButton';

// --- Algorithm Logic ---
const calculateOpportunityScore = (p: Partial<Product>): number => {
  let score = 0;
  
  // 1. Margin (Max 40 pts)
  if (p.margin && p.margin >= 60) score += 40;
  else if (p.margin && p.margin >= 40) score += 30;
  else if (p.margin && p.margin >= 20) score += 15;
  
  // 2. Competition (Max 30 pts)
  if (p.competition === 'Baixa') score += 30;
  else if (p.competition === 'Média') score += 15;
  
  // 3. Solves Problem (Max 20 pts)
  if (p.solvesProblem) score += 20;

  // 4. Price "Sweet Spot" (Max 10 pts)
  // Products between 40 and 200 BRL are easiest to sell impulse
  if (p.price && p.price >= 40 && p.price <= 200) score += 10;

  return Math.min(100, score);
};

const RadarPage: React.FC = () => {
  const { user, checkAccess } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editProduct, setEditProduct] = useState<Partial<Product>>({});
  const [searchTerm, setSearchTerm] = useState('');

  const isAdmin = user?.email === ADMIN_EMAIL;
  
  const allCourses = getCourses();
  const isVip = user && allCourses.length > 0 && allCourses.every(c => checkAccess(c.id));

  useEffect(() => {
    // Load products and sort by score desc
    const loaded = getProducts().map(p => ({
      ...p,
      opportunityScore: calculateOpportunityScore(p)
    })).sort((a, b) => (b.opportunityScore || 0) - (a.opportunityScore || 0));
    setProducts(loaded);
  }, []);

  if (!user) return <Navigate to="/login" />;
  if (!isVip) return <Navigate to="/tools" />; // Must come from tools hub or have access

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProduct.name || !editProduct.price) return;

    const newProduct: Product = {
      id: editProduct.id || Date.now().toString(),
      name: editProduct.name!,
      category: editProduct.category || 'Geral',
      price: Number(editProduct.price),
      margin: Number(editProduct.margin || 0),
      competition: (editProduct.competition as CompetitionLevel) || 'Média',
      solvesProblem: !!editProduct.solvesProblem,
      imageUrl: editProduct.imageUrl || 'https://via.placeholder.com/300?text=Produto',
      description: editProduct.description || ''
    };

    saveProduct(newProduct);
    
    // Reload
    const loaded = getProducts().map(p => ({
        ...p,
        opportunityScore: calculateOpportunityScore(p)
    })).sort((a, b) => (b.opportunityScore || 0) - (a.opportunityScore || 0));
    setProducts(loaded);
    
    setIsEditing(false);
    setEditProduct({});
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este produto do radar?')) {
      deleteProduct(id);
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleEdit = (product: Product) => {
    setEditProduct(product);
    setIsEditing(true);
  };

  return (
    <div className="min-h-screen pb-20">
       
      {/* Header */}
      <div className="relative py-12 text-center border-b border-yellow-900/30 bg-gradient-to-b from-neutral-900/50 to-transparent">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
             <div className="absolute top-[-50%] left-[20%] w-[500px] h-[500px] bg-yellow-600/10 rounded-full blur-[100px]" />
        </div>
        
        <div className="inline-flex items-center justify-center p-4 bg-black/40 border border-yellow-500 rounded-full shadow-[0_0_30px_rgba(255,215,0,0.3)] mb-6 animate-pulse-gold">
            <Radar size={48} className="text-yellow-400" />
        </div>
        <h1 className="text-4xl md:text-6xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-200 drop-shadow-sm mb-4">
            RADAR INTELIGENTE
        </h1>
        <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            Monitoramento em tempo real das maiores oportunidades de lucro do mercado.
        </p>
      </div>

      <div className="container mx-auto px-4 mt-8">
        
        {/* Admin Bar */}
        {isAdmin && (
            <div className="mb-8 p-4 bg-neutral-900/80 border border-yellow-600/50 rounded-xl flex justify-between items-center shadow-lg">
                <span className="text-yellow-500 font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/> Modo Administrador Ativo
                </span>
                <button 
                  onClick={() => { setEditProduct({}); setIsEditing(true); }}
                  className="bg-yellow-600 hover:bg-yellow-500 text-black px-4 py-2 rounded font-bold flex items-center gap-2 transition-colors"
                >
                    <Plus size={18} /> Adicionar Produto
                </button>
            </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, idx) => {
                const score = product.opportunityScore || 0;
                let statusColor = "text-neutral-400";
                let statusIcon = <AlertCircle size={20} />;
                let statusText = "Saturado";
                let glowClass = "shadow-none border-neutral-800";

                if (score >= 80) {
                    statusColor = "text-red-500";
                    statusIcon = <Flame size={20} fill="currentColor" className="animate-pulse" />;
                    statusText = "ALTA OPORTUNIDADE";
                    glowClass = "shadow-[0_0_30px_rgba(255,215,0,0.15)] border-yellow-500/60";
                } else if (score >= 50) {
                    statusColor = "text-yellow-400";
                    statusIcon = <TrendingUp size={20} />;
                    statusText = "Boa Oportunidade";
                    glowClass = "shadow-[0_0_15px_rgba(255,215,0,0.05)] border-yellow-500/30";
                }

                return (
                    <div key={product.id} className={`bg-black/60 backdrop-blur-sm border rounded-2xl overflow-hidden flex flex-col transition-all hover:-translate-y-2 duration-300 ${glowClass}`}>
                        {/* Image */}
                        <div className="h-48 relative overflow-hidden group">
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute top-2 right-2 bg-black/80 backdrop-blur border border-yellow-500/30 rounded-lg px-3 py-1 text-xs font-bold text-yellow-100">
                                {product.category}
                            </div>
                            {/* Score Badge */}
                            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-4 pt-10 flex items-end justify-between">
                                <div className={`flex items-center gap-2 font-black italic tracking-tighter text-xl ${statusColor} drop-shadow-md`}>
                                    {statusIcon}
                                    {score}/100
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-yellow-100 mb-1 leading-tight">{product.name}</h3>
                            <div className={`text-xs font-bold tracking-widest uppercase mb-4 ${statusColor}`}>{statusText}</div>
                            
                            <p className="text-sm text-neutral-400 mb-4 line-clamp-2 flex-grow">{product.description}</p>
                            
                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-2 text-xs mb-4 bg-white/5 p-3 rounded-lg border border-white/5">
                                <div>
                                    <span className="text-neutral-500 block">Preço Médio</span>
                                    <span className="text-yellow-200 font-mono text-sm">R$ {product.price.toFixed(2)}</span>
                                </div>
                                <div>
                                    <span className="text-neutral-500 block">Margem Est.</span>
                                    <span className="text-green-400 font-mono text-sm">{product.margin}%</span>
                                </div>
                                <div>
                                    <span className="text-neutral-500 block">Concorrência</span>
                                    <span className={`font-bold ${product.competition === 'Baixa' ? 'text-green-400' : product.competition === 'Alta' ? 'text-red-400' : 'text-yellow-200'}`}>
                                        {product.competition}
                                    </span>
                                </div>
                                <div>
                                    <span className="text-neutral-500 block">Resolve Dor?</span>
                                    <span className="text-white">{product.solvesProblem ? 'SIM' : 'NÃO'}</span>
                                </div>
                            </div>

                            {/* Admin Actions */}
                            {isAdmin && (
                                <div className="flex gap-2 mt-auto pt-4 border-t border-white/10">
                                    <button onClick={() => handleEdit(product)} className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-white py-2 rounded text-xs font-bold flex items-center justify-center gap-1 transition-colors">
                                        <Edit2 size={12} /> Editar
                                    </button>
                                    <button onClick={() => handleDelete(product.id)} className="bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-800/50 px-3 rounded flex items-center justify-center transition-colors">
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
      </div>

      {/* Admin Modal Form */}
      {isEditing && (
        <div className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-neutral-900 border border-yellow-500 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-float" style={{animationDuration: '0s'}}>
                <div className="p-6 border-b border-yellow-800 flex justify-between items-center bg-gradient-to-r from-neutral-900 to-yellow-900/20">
                    <h2 className="text-xl font-bold text-yellow-400 flex items-center gap-2">
                       {editProduct.id ? <Edit2 size={20}/> : <Plus size={20}/>} 
                       {editProduct.id ? 'Editar Produto' : 'Novo Produto Radar'}
                    </h2>
                    <button onClick={() => setIsEditing(false)} className="text-neutral-500 hover:text-white"><X size={24}/></button>
                </div>
                
                <form onSubmit={handleSave} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Nome do Produto" value={editProduct.name || ''} onChange={v => setEditProduct({...editProduct, name: v})} required />
                        <Input label="Categoria" value={editProduct.category || ''} onChange={v => setEditProduct({...editProduct, category: v})} />
                        <Input label="Preço Médio (R$)" type="number" value={editProduct.price || ''} onChange={v => setEditProduct({...editProduct, price: v})} required />
                        <Input label="Margem Estimada (%)" type="number" value={editProduct.margin || ''} onChange={v => setEditProduct({...editProduct, margin: v})} />
                        <Input label="URL da Imagem" value={editProduct.imageUrl || ''} onChange={v => setEditProduct({...editProduct, imageUrl: v})} />
                        
                        <div className="space-y-1">
                            <label className="text-xs text-yellow-600 uppercase font-bold tracking-wide">Concorrência</label>
                            <select 
                                value={editProduct.competition || 'Média'} 
                                onChange={e => setEditProduct({...editProduct, competition: e.target.value as CompetitionLevel})}
                                className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
                            >
                                <option value="Baixa">Baixa</option>
                                <option value="Média">Média</option>
                                <option value="Alta">Alta</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
                        <input 
                            type="checkbox" 
                            id="solvesProblem"
                            checked={!!editProduct.solvesProblem} 
                            onChange={e => setEditProduct({...editProduct, solvesProblem: e.target.checked})}
                            className="w-5 h-5 accent-yellow-500"
                        />
                        <label htmlFor="solvesProblem" className="text-neutral-300 font-bold cursor-pointer">
                            Este produto resolve uma dor forte? (Aumenta pontuação)
                        </label>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs text-yellow-600 uppercase font-bold tracking-wide">Análise Estratégica (Descrição)</label>
                        <textarea 
                            value={editProduct.description || ''} 
                            onChange={e => setEditProduct({...editProduct, description: e.target.value})}
                            className="w-full h-24 bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none resize-none"
                            placeholder="Por que este produto é uma boa oportunidade?"
                        />
                    </div>

                    <div className="pt-4 flex justify-end gap-4">
                         <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2 text-neutral-400 hover:text-white transition-colors">Cancelar</button>
                         <GoldButton type="submit">Salvar Produto</GoldButton>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

// Helper Input Component
const Input: React.FC<{ label: string, value: string | number, onChange: (v: any) => void, type?: string, required?: boolean }> = ({ label, value, onChange, type = "text", required }) => (
  <div className="space-y-1">
    <label className="text-xs text-yellow-600 uppercase font-bold tracking-wide">{label}</label>
    <input 
      type={type}
      required={required}
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
    />
  </div>
);

export default RadarPage;