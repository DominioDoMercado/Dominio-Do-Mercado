
import React, { useState, useEffect, useRef } from 'react';
import { Calculator, TrendingUp, Target, BarChart, Lock, ChevronRight, X, DollarSign, MousePointer2, Radar, FileText, Swords, Crown, Copy, Check, BrainCircuit, AlertTriangle, Calendar, CheckSquare, Send, MessageSquare, Sparkles, Volume2, Square } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LIFETIME_PRICE, WHATSAPP_NUMBER } from '../constants';
import { getCourses } from '../services/courseService';
import GoldButton from '../components/GoldButton';
import { GoogleGenAI } from "@google/genai";

// --- Types for Tools ---
type ToolType = 'price' | 'profit' | 'ads' | 'goal' | 'desc-gen' | 'comp-analysis' | 'mkt-dominance' | 'mentor-ia' | null;

const ToolsHub: React.FC = () => {
  const { user, checkAccess } = useAuth();
  const [activeTool, setActiveTool] = useState<ToolType>(null);
  const navigate = useNavigate();

  // Check if user has access to ALL courses (VIP Definition)
  const allCourses = getCourses();
  const isVip = user && allCourses.length > 0 && allCourses.every(c => checkAccess(c.id));

  const handleAccess = (tool: ToolType) => {
    if (!isVip) return;
    setActiveTool(tool);
  };

  const handleRadarAccess = () => {
    if(!isVip) return;
    navigate('/radar');
  }

  const handleBuy = () => {
    const message = `Olá! Quero liberar o acesso à CENTRAL DE FERRAMENTAS PREMIUM e aos cursos.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-[80vh] relative">
      
      {/* Header Section */}
      <div className="text-center space-y-6 mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-32 bg-yellow-600/20 blur-[100px] pointer-events-none" />
        
        <h1 className="text-4xl md:text-6xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 via-yellow-300 to-yellow-600 drop-shadow-[0_0_15px_rgba(255,215,0,0.3)]">
          CENTRAL DE FERRAMENTAS
        </h1>
        <p className="text-xl text-yellow-100/80 font-serif tracking-wider uppercase border-b border-yellow-900/30 inline-block pb-2">
          Premium & Exclusivo
        </p>
        
        <div className="max-w-2xl mx-auto bg-black/40 border border-yellow-900/30 p-6 rounded-2xl backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-yellow-500 to-transparent" />
          <p className="text-neutral-300 italic text-lg leading-relaxed">
            "Você agora tem acesso às mesmas ferramentas usadas por vendedores que faturam alto todos os meses. Profissionalize sua gestão e escale seus lucros."
          </p>
        </div>
      </div>

      {/* Main Feature: Radar (Full Width) */}
      <div className="max-w-5xl mx-auto mb-8 relative z-10">
         <div 
          onClick={handleRadarAccess}
          className={`
            group relative bg-gradient-to-r from-neutral-900 via-neutral-900 to-yellow-900/20 border border-yellow-500/50 rounded-2xl p-8 overflow-hidden transition-all duration-300
            ${!isVip ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.01] hover:border-yellow-400 hover:shadow-[0_0_50px_rgba(255,215,0,0.15)] cursor-pointer'}
          `}
         >
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-yellow-600/10 rounded-full blur-3xl group-hover:bg-yellow-600/20 transition-all" />
            
            <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
               <div className="w-20 h-20 rounded-full bg-black border-2 border-yellow-500 flex items-center justify-center shadow-[0_0_30px_rgba(255,215,0,0.3)] animate-pulse-gold">
                  <Radar size={40} className="text-yellow-400" />
               </div>
               <div className="flex-1 text-center md:text-left">
                  <h3 className="text-3xl font-serif font-black text-white mb-2">RADAR INTELIGENTE DE OPORTUNIDADES</h3>
                  <p className="text-neutral-400 mb-0">
                    IA que analisa margem, concorrência e demanda para encontrar os produtos vencedores da semana.
                    <span className="block text-yellow-500 font-bold mt-1">Atualizado Semanalmente.</span>
                  </p>
               </div>
               <div className="shrink-0">
                  {!isVip ? <Lock className="text-yellow-600" size={32}/> : <div className="bg-yellow-600 text-black font-bold px-6 py-3 rounded-lg uppercase tracking-wider flex items-center gap-2">Acessar Radar <ChevronRight size={18}/></div>}
               </div>
            </div>
         </div>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10 max-w-6xl mx-auto">
        
        {/* 1. Calculadora de Preço */}
        <ToolCard 
          icon={Calculator}
          title="Calculadora de Preço"
          description="Defina o preço perfeito considerando custos, impostos e sua margem."
          isLocked={!isVip}
          onClick={() => handleAccess('price')}
        />

        {/* 2. MENTOR IA (NEW - Second Position) */}
        <ToolCard 
          icon={BrainCircuit}
          title="Mentor IA - Plano de Escala"
          description="Seu consultor estratégico pessoal. Receba um plano de ação detalhado baseado no seu perfil e metas."
          isLocked={!isVip}
          onClick={() => handleAccess('mentor-ia')}
          highlight
        />

        {/* 3. Simulador de Lucro */}
        <ToolCard 
          icon={BarChart}
          title="Simulador de Lucro"
          description="Projete seus ganhos reais no final do mês baseado no volume."
          isLocked={!isVip}
          onClick={() => handleAccess('profit')}
        />

        {/* 4. Simulador de Ads */}
        <ToolCard 
          icon={MousePointer2}
          title="Simulador de Ads"
          description="Descubra quanto investir em anúncios para atingir suas metas (ROAS)."
          isLocked={!isVip}
          onClick={() => handleAccess('ads')}
        />

        {/* 5. Meta Financeira */}
        <ToolCard 
          icon={Target}
          title="Meta Financeira"
          description="Calculadora reversa: Quanto vender para bater R$ 10k, 50k ou 100k?"
          isLocked={!isVip}
          onClick={() => handleAccess('goal')}
        />

        {/* 6. Gerador de Descrição */}
        <ToolCard 
          icon={FileText}
          title="Gerador de Descrição"
          description="Crie descrições persuasivas com PNL e SEO para marketplaces em segundos."
          isLocked={!isVip}
          onClick={() => handleAccess('desc-gen')}
          highlight
        />

        {/* 7. Analisador de Concorrência */}
        <ToolCard 
          icon={Swords}
          title="Analisador de Concorrência"
          description="Descubra se vale a pena brigar com o concorrente. Análise de risco e estratégia."
          isLocked={!isVip}
          onClick={() => handleAccess('comp-analysis')}
          highlight
        />

        {/* 8. Simulador de Dominância */}
        <ToolCard 
          icon={Crown}
          title="Simulador de Dominância"
          description="Calcule sua chance de dominar um nicho específico baseado em orçamento."
          isLocked={!isVip}
          onClick={() => handleAccess('mkt-dominance')}
          highlight
        />

      </div>

      {/* Non-VIP Call to Action Overlay */}
      {!isVip && (
        <div className="fixed inset-x-0 bottom-0 top-[20%] z-20 bg-gradient-to-t from-black via-black/95 to-transparent flex flex-col items-center justify-end pb-20 pointer-events-none">
          <div className="bg-neutral-900/90 border border-yellow-500/50 p-8 rounded-3xl max-w-lg text-center shadow-[0_0_80px_rgba(255,215,0,0.2)] pointer-events-auto backdrop-blur-md animate-float">
            <Lock size={48} className="mx-auto text-yellow-500 mb-4" />
            <h2 className="text-2xl font-serif font-bold text-yellow-100 mb-2">Acesso Exclusivo para Membros</h2>
            <p className="text-neutral-400 mb-6">
              Essas ferramentas valem mais que o próprio curso. Desbloqueie agora junto com todo o conteúdo.
            </p>
            <GoldButton onClick={handleBuy} fullWidth>
              LIBERAR ACESSO POR R$ {LIFETIME_PRICE}
            </GoldButton>
          </div>
        </div>
      )}

      {/* Active Tool Modal */}
      {isVip && activeTool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-neutral-900 border border-yellow-600 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(255,215,0,0.2)] flex flex-col animate-float" style={{animationDuration: '0s'}}> {/* Stop float on modal */}
            
            {/* Modal Header */}
            <div className="p-6 border-b border-yellow-800/50 flex justify-between items-center bg-gradient-to-r from-neutral-900 to-yellow-900/20 sticky top-0 bg-neutral-900 z-50">
              <h3 className="text-xl font-serif font-bold text-yellow-400 flex items-center gap-2">
                {activeTool === 'price' && <><Calculator /> Calculadora de Preço</>}
                {activeTool === 'profit' && <><BarChart /> Simulador de Lucro</>}
                {activeTool === 'ads' && <><MousePointer2 /> Simulador de Ads</>}
                {activeTool === 'goal' && <><Target /> Meta Financeira</>}
                {activeTool === 'desc-gen' && <><FileText /> Gerador de Descrição Otimizada</>}
                {activeTool === 'comp-analysis' && <><Swords /> Analisador de Concorrência</>}
                {activeTool === 'mkt-dominance' && <><Crown /> Simulador de Dominância</>}
                {activeTool === 'mentor-ia' && <><BrainCircuit className="text-yellow-500" /> Mentor Premium IA 5.6</>}
              </h3>
              <button onClick={() => { 
                setActiveTool(null);
                window.speechSynthesis.cancel(); // Stop speaking when closing
              }} className="text-neutral-500 hover:text-yellow-500 transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Modal Body (Tools Logic) */}
            <div className="p-6">
              {activeTool === 'price' && <PriceCalculator />}
              {activeTool === 'profit' && <ProfitSimulator />}
              {activeTool === 'ads' && <AdsSimulator />}
              {activeTool === 'goal' && <GoalCalculator />}
              {activeTool === 'desc-gen' && <DescriptionGenerator />}
              {activeTool === 'comp-analysis' && <CompetitionAnalyzer />}
              {activeTool === 'mkt-dominance' && <MarketDominanceSimulator />}
              {activeTool === 'mentor-ia' && <MentorIA />}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

// --- Sub-Components ---

const ToolCard: React.FC<{ 
  icon: React.ElementType, 
  title: string, 
  description: string, 
  isLocked: boolean,
  highlight?: boolean,
  onClick: () => void 
}> = ({ icon: Icon, title, description, isLocked, highlight, onClick }) => (
  <div 
    onClick={onClick}
    className={`
      group relative bg-neutral-900/60 border rounded-2xl p-6 overflow-hidden transition-all duration-300
      ${isLocked ? 'opacity-50 cursor-not-allowed border-yellow-900/30' : 'cursor-pointer'}
      ${highlight ? 'border-yellow-500/40 bg-gradient-to-b from-neutral-900 to-yellow-900/10' : 'border-yellow-900/30 hover:bg-neutral-900'}
      ${!isLocked && 'hover:scale-[1.02] hover:border-yellow-500/50 hover:shadow-[0_0_30px_rgba(255,215,0,0.1)]'}
    `}
  >
    {/* Background Shine */}
    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    
    <div className="relative z-10 flex items-start gap-4">
      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-shadow ${highlight ? 'bg-gradient-to-br from-yellow-600 to-black border-yellow-400 text-black' : 'bg-gradient-to-br from-yellow-900 to-black border-yellow-700/50 text-yellow-400'} group-hover:shadow-[0_0_15px_rgba(255,215,0,0.3)]`}>
        <Icon className={highlight ? "text-yellow-100" : "text-yellow-400"} size={24} />
      </div>
      <div>
        <h3 className={`text-xl font-serif font-bold mb-2 transition-colors ${highlight ? 'text-yellow-200' : 'text-yellow-100 group-hover:text-yellow-400'}`}>{title}</h3>
        <p className="text-sm text-neutral-400 leading-relaxed mb-4">{description}</p>
        
        <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${isLocked ? 'text-neutral-600' : 'text-yellow-600 group-hover:text-yellow-300'}`}>
          {isLocked ? (
            <><Lock size={12} /> Bloqueado</>
          ) : (
            <><span className="border-b border-current">Acessar Ferramenta</span> <ChevronRight size={12} /></>
          )}
        </div>
      </div>
    </div>
  </div>
);

// --- Original Calculators ---

const PriceCalculator: React.FC = () => {
  const [cost, setCost] = useState(0);
  const [tax, setTax] = useState(0);
  const [margin, setMargin] = useState(30);

  const finalPrice = cost / (1 - ((tax + margin) / 100));
  const profit = finalPrice - cost - (finalPrice * (tax / 100));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input label="Custo do Produto (R$)" value={cost} onChange={setCost} />
        <Input label="Impostos/Taxas (%)" value={tax} onChange={setTax} />
        <Input label="Margem Desejada (%)" value={margin} onChange={setMargin} />
      </div>
      <ResultBox 
        label="Preço de Venda Sugerido" 
        value={`R$ ${isFinite(finalPrice) ? finalPrice.toFixed(2) : '0.00'}`} 
        subValue={`Lucro Líquido: R$ ${isFinite(profit) ? profit.toFixed(2) : '0.00'}`}
      />
    </div>
  );
};

const ProfitSimulator: React.FC = () => {
  const [sales, setSales] = useState(100);
  const [ticket, setTicket] = useState(50);
  const [margin, setMargin] = useState(25);

  const revenue = sales * ticket;
  const liquidProfit = revenue * (margin / 100);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input label="Vendas por Mês" value={sales} onChange={setSales} />
        <Input label="Ticket Médio (R$)" value={ticket} onChange={setTicket} />
        <Input label="Margem Líquida (%)" value={margin} onChange={setMargin} />
      </div>
      <ResultBox 
        label="Lucro Mensal Estimado" 
        value={`R$ ${liquidProfit.toFixed(2)}`} 
        subValue={`Faturamento Total: R$ ${revenue.toFixed(2)}`}
      />
    </div>
  );
};

const AdsSimulator: React.FC = () => {
  const [budget, setBudget] = useState(1000);
  const [cpc, setCpc] = useState(1.50);
  const [convRate, setConvRate] = useState(2);
  const [ticket, setTicket] = useState(97);

  const clicks = budget / (cpc || 1);
  const sales = clicks * (convRate / 100);
  const revenue = sales * ticket;
  const roas = revenue / (budget || 1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Input label="Orçamento Diário/Mensal (R$)" value={budget} onChange={setBudget} />
        <Input label="CPC Médio (R$)" value={cpc} onChange={setCpc} />
        <Input label="Taxa de Conversão (%)" value={convRate} onChange={setConvRate} />
        <Input label="Valor do Produto (R$)" value={ticket} onChange={setTicket} />
      </div>
      <ResultBox 
        label="Retorno Estimado (ROAS)" 
        value={`${roas.toFixed(1)}x`} 
        subValue={`Vendas: ${Math.floor(sales)} | Faturamento: R$ ${revenue.toFixed(2)}`}
      />
    </div>
  );
};

const GoalCalculator: React.FC = () => {
  const [goal, setGoal] = useState(10000);
  const [profitPerSale, setProfitPerSale] = useState(30);

  const salesNeeded = goal / (profitPerSale || 1);
  const salesPerDay = salesNeeded / 30;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Meta de Lucro Mensal (R$)" value={goal} onChange={setGoal} />
        <Input label="Lucro por Venda (R$)" value={profitPerSale} onChange={setProfitPerSale} />
      </div>
      <ResultBox 
        label="Você precisa fazer:" 
        value={`${Math.ceil(salesNeeded)} Vendas/mês`} 
        subValue={`Ou aproximadamente ${Math.ceil(salesPerDay)} vendas por dia`}
      />
    </div>
  );
};

// --- NEW TOOLS LOGIC ---

// 1. Description Generator
const DescriptionGenerator: React.FC = () => {
  const [form, setForm] = useState({
    name: '', target: '', benefit: '', differential: '', price: '', category: ''
  });
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = () => {
    if(!form.name) return;
    
    const text = `
🔥 ${form.name.toUpperCase()} - ${form.differential.toUpperCase()} 🔥

Você encontrou a solução definitiva para ${form.benefit}! 
Ideal para ${form.target}, este produto une qualidade premium e eficiência.

⭐ POR QUE ESCOLHER O NOSSO PRODUTO?
✅ ${form.differential}
✅ Alta durabilidade e acabamento superior
✅ Tecnologia exclusiva da categoria ${form.category}
✅ Resolve o seu problema de ${form.benefit} rapidamente
✅ Melhor custo-benefício do mercado

📦 O QUE VEM NA EMBALAGEM:
- 01x ${form.name} Original
- Nota Fiscal e Garantia
- Suporte Exclusivo

💡 FICHA TÉCNICA:
- Categoria: ${form.category}
- Indicado para: ${form.target}

🚀 ESTOQUE LIMITADO!
Aproveite o preço promocional de R$ ${form.price}. Não perca essa oportunidade de elevar seu nível.

👉 CLIQUE EM "COMPRAR AGORA" E GARANTA O SEU!

Tags: #${form.category.replace(/\s/g,'')} #${form.name.replace(/\s/g,'')} #Promoção #Oferta #${form.target.replace(/\s/g,'')}
    `.trim();
    setResult(text);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextInput label="Nome do Produto" value={form.name} onChange={v => setForm({...form, name: v})} placeholder="Ex: Fone Bluetooth Pro" />
        <TextInput label="Público Alvo" value={form.target} onChange={v => setForm({...form, target: v})} placeholder="Ex: Gamers e Streamers" />
        <TextInput label="Principal Benefício" value={form.benefit} onChange={v => setForm({...form, benefit: v})} placeholder="Ex: Cancelamento de ruído" />
        <TextInput label="Diferencial" value={form.differential} onChange={v => setForm({...form, differential: v})} placeholder="Ex: Bateria de 48h" />
        <TextInput label="Preço Médio (R$)" value={form.price} onChange={v => setForm({...form, price: v})} placeholder="Ex: 197,90" />
        <TextInput label="Categoria" value={form.category} onChange={v => setForm({...form, category: v})} placeholder="Ex: Eletrônicos" />
      </div>
      
      <GoldButton onClick={generate} fullWidth>GERAR DESCRIÇÃO OTIMIZADA</GoldButton>

      {result && (
        <div className="relative bg-black/50 border border-yellow-900/30 rounded-xl p-4 mt-4">
          <button 
            onClick={handleCopy}
            className="absolute top-2 right-2 bg-yellow-600/20 hover:bg-yellow-600/40 text-yellow-400 px-3 py-1 rounded text-xs font-bold flex items-center gap-2 transition-colors"
          >
            {copied ? <><Check size={14}/> Copiado</> : <><Copy size={14}/> Copiar Texto</>}
          </button>
          <pre className="text-sm text-neutral-300 whitespace-pre-wrap font-sans leading-relaxed pt-6">
            {result}
          </pre>
        </div>
      )}
    </div>
  );
};

// 2. Competition Analyzer
const CompetitionAnalyzer: React.FC = () => {
  const [compPrice, setCompPrice] = useState(100);
  const [myPrice, setMyPrice] = useState(90);
  const [reviews, setReviews] = useState(500);
  const [rating, setRating] = useState(4.5);
  
  const [analysis, setAnalysis] = useState<any>(null);

  const calculate = () => {
    // Logic: 
    // Price gap: If my price is lower, score goes up.
    // Reviews: More competitor reviews = harder (score down).
    // Rating: Higher competitor rating = harder (score down).
    
    let score = 50; // Base

    // Price Factor (+/- 20)
    const priceDiffPerc = ((compPrice - myPrice) / compPrice) * 100;
    score += Math.min(20, Math.max(-20, priceDiffPerc)); // Cap at 20 points

    // Rating Factor (Low rating is good for us)
    // 5 stars = -20 pts, 1 star = +20 pts
    score += (3 - (rating - 2)) * 10; 

    // Reviews Factor (Logarithmic scale - first 100 reviews matter more than 1000 to 1100)
    // High reviews = bad for us
    if (reviews > 1000) score -= 25;
    else if (reviews > 100) score -= 10;
    else if (reviews < 50) score += 15;

    score = Math.min(100, Math.max(0, Math.round(score)));

    let risk = "Médio";
    let strategy = "Diferenciação";
    let color = "text-yellow-400";
    let borderColor = "border-yellow-500";

    if (score > 70) {
      risk = "Baixo (Oportunidade)";
      strategy = "Entrada Agressiva";
      color = "text-green-400";
      borderColor = "border-green-500";
    } else if (score < 40) {
      risk = "Alto (Saturado)";
      strategy = "Buscar outro nicho ou super-nicho";
      color = "text-red-500";
      borderColor = "border-red-500";
    }

    setAnalysis({ score, risk, strategy, color, borderColor });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Input label="Preço Concorrente (R$)" value={compPrice} onChange={setCompPrice} />
        <Input label="Meu Preço Planejado (R$)" value={myPrice} onChange={setMyPrice} />
        <Input label="Nº Avaliações Concorrente" value={reviews} onChange={setReviews} />
        <div className="space-y-1">
          <label className="text-xs text-yellow-600 uppercase font-bold tracking-wide">Nota Média (1-5)</label>
          <input 
            type="number" 
            step="0.1" max="5" min="1"
            value={rating} 
            onChange={(e) => setRating(parseFloat(e.target.value))}
            className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
          />
        </div>
      </div>

      <GoldButton onClick={calculate} fullWidth>ANALISAR MERCADO</GoldButton>

      {analysis && (
        <div className={`mt-6 border-2 rounded-2xl p-6 bg-black/40 text-center ${analysis.borderColor} transition-all duration-500`}>
          <div className="text-sm uppercase tracking-widest text-neutral-400 mb-2">Índice de Oportunidade</div>
          <div className={`text-6xl font-black font-serif mb-2 ${analysis.color} drop-shadow-lg`}>{analysis.score}/100</div>
          
          <div className="grid grid-cols-2 gap-4 mt-6 text-left border-t border-white/10 pt-4">
            <div>
              <span className="block text-xs text-neutral-500 uppercase">Grau de Risco</span>
              <span className={`font-bold text-lg ${analysis.color}`}>{analysis.risk}</span>
            </div>
            <div>
              <span className="block text-xs text-neutral-500 uppercase">Estratégia Recomendada</span>
              <span className="font-bold text-yellow-100">{analysis.strategy}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 3. Market Dominance Simulator
const MarketDominanceSimulator: React.FC = () => {
  const [competitors, setCompetitors] = useState(10);
  const [budget, setBudget] = useState(500); // Daily budget
  const [diff, setDiff] = useState('Médio'); // Low, Medium, High
  
  const [result, setResult] = useState<any>(null);
  const [displayScore, setDisplayScore] = useState(0);

  const calculate = () => {
    let score = 0;
    
    // Budget vs Competitors ratio
    // Ideally need 100 R$ per competitor to dominate easily
    const powerRatio = budget / (competitors || 1);
    
    if (powerRatio > 100) score += 50;
    else if (powerRatio > 50) score += 30;
    else score += 10;

    // Differentiation Multiplier
    if (diff === 'Alto') score *= 1.8;
    else if (diff === 'Médio') score *= 1.2;
    else score *= 0.8; // Low diff kills dominance

    score = Math.min(100, Math.round(score));

    let difficulty = "Extrema";
    let strategy = "Guerilha";
    
    if (score > 80) {
      difficulty = "Baixa";
      strategy = "Dominação Total (Blitzscaling)";
    } else if (score > 50) {
      difficulty = "Média";
      strategy = "Branding & Posicionamento";
    }

    setResult({ score, difficulty, strategy });
    
    // Reset animation
    setDisplayScore(0);
  };

  // Animation Effect
  useEffect(() => {
    if (result && displayScore < result.score) {
      const timer = setTimeout(() => {
        setDisplayScore(prev => Math.min(prev + 2, result.score));
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [result, displayScore]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Input label="Nº Concorrentes no Nicho" value={competitors} onChange={setCompetitors} />
        <Input label="Orçamento Tráfego (Dia)" value={budget} onChange={setBudget} />
        <div className="col-span-2 space-y-1">
            <label className="text-xs text-yellow-600 uppercase font-bold tracking-wide">Nível de Diferenciação</label>
            <select 
                value={diff} 
                onChange={e => setDiff(e.target.value)}
                className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
            >
                <option value="Baixo">Baixo (Commodity)</option>
                <option value="Médio">Médio (Melhor Oferta)</option>
                <option value="Alto">Alto (Produto Único/Branding Forte)</option>
            </select>
        </div>
      </div>

      <GoldButton onClick={calculate} fullWidth>SIMULAR DOMINÂNCIA</GoldButton>

      {result && (
        <div className="mt-8 text-center relative">
          {/* Animated Circle Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-yellow-600/10 rounded-full blur-2xl animate-pulse" />
          
          <div className="relative z-10">
            <div className="text-sm text-neutral-400 uppercase tracking-widest mb-1">Potencial de Dominância</div>
            <div className="text-7xl font-black font-serif text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-600 drop-shadow-xl">
              {displayScore}%
            </div>
            
            <div className="mt-6 bg-white/5 border border-white/10 rounded-xl p-4 grid grid-cols-2 gap-4 text-left">
               <div>
                  <div className="text-xs text-neutral-500 uppercase">Dificuldade</div>
                  <div className="text-white font-bold">{result.difficulty}</div>
               </div>
               <div>
                  <div className="text-xs text-neutral-500 uppercase">Estratégia Ideal</div>
                  <div className="text-yellow-400 font-bold text-sm leading-tight">{result.strategy}</div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 4. MENTOR IA (COMPLEX LOGIC)
const MentorIA: React.FC = () => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    
    // Inputs
    const [targetIncome, setTargetIncome] = useState(10000);
    const [investment, setInvestment] = useState(1000);
    const [time, setTime] = useState(2);
    const [platform, setPlatform] = useState('TikTok Shop');
    const [level, setLevel] = useState('Iniciante');
    const [ticket, setTicket] = useState(97);
    const [margin, setMargin] = useState(30);

    const [plan, setPlan] = useState<any>(null);

    // Chat States
    const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', text: string}[]>([]);
    const [chatInput, setChatInput] = useState('');
    const [chatSession, setChatSession] = useState<any>(null);
    const [isTyping, setIsTyping] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    // --- UTILS ---
    const cleanMarkdown = (text: string) => {
        if (!text) return "";
        return text
          .replace(/\*\*/g, '')      // Remove bold markers
          .replace(/\*/g, '')        // Remove bullet points/italics markers
          .replace(/#/g, '')         // Remove headers
          .replace(/`/g, '')         // Remove code blocks
          .replace(/__/g, '')        // Remove underline/bold
          .replace(/^\s*-\s/gm, '')  // Remove dash bullets (optional, keeps flow smoother)
          .trim();
    };

    // --- SPEECH LOGIC (TTS) ---
    const speakText = (text: string) => {
      // Cancel any current speech
      window.speechSynthesis.cancel();

      // Clean text specifically for speech (redundant if chat history is clean, but safe)
      const speechText = cleanMarkdown(text);

      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.lang = 'pt-BR';
      utterance.rate = 1; // Natural pace
      utterance.pitch = 1; // Natural tone

      // Try to get voices (handling async loading)
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        // Prioritize "Google" voice for better quality if available, else first pt-BR
        const bestVoice = voices.find(v => v.lang.includes('pt-BR') && v.name.includes('Google')) || 
                          voices.find(v => v.lang.includes('pt-BR'));
        if (bestVoice) utterance.voice = bestVoice;
      } else {
        // Fallback if voices aren't loaded yet
        window.speechSynthesis.onvoiceschanged = () => {
          const loadedVoices = window.speechSynthesis.getVoices();
          const v = loadedVoices.find(v => v.lang.includes('pt-BR'));
          if (v) utterance.voice = v;
        };
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    };

    const stopSpeaking = () => {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    };

    // Cleanup speech on unmount
    useEffect(() => {
      return () => {
        window.speechSynthesis.cancel();
      };
    }, []);

    // --- CHAT INITIALIZATION ---
    useEffect(() => {
        if (step === 3 && !chatSession) {
            const initChat = async () => {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                
                const systemInstruction = `
                    Você é o MENTOR PREMIUM IA 5.6, um consultor estratégico de elite em E-commerce e Marketplaces, com foco em RESULTADO FINANCEIRO.
                    
                    DADOS DO ALUNO QUE VOCÊ JÁ POSSUI:
                    - Meta de Faturamento Mensal: R$ ${targetIncome}
                    - Capital Disponível para Investimento: R$ ${investment}
                    - Tempo Disponível: ${time} horas por dia
                    - Plataforma Principal: ${platform}
                    - Nível de Experiência: ${level}
                    - Ticket Médio do Produto: R$ ${ticket}
                    - Margem Estimada: ${margin}%

                    SUAS REGRAS DE OURO (COMPORTAMENTO):
                    1. NUNCA use frases motivacionais vazias ("Você consegue!", "Acredite!"). Seja técnico, direto e analítico.
                    2. NUNCA prometa ganhos garantidos. Fale em probabilidades e cenários.
                    3. SEMPRE analise os números antes de dar uma sugestão. Se a margem for baixa (<20%), alerte. Se o investimento for pouco para a meta, alerte.
                    4. ADAPTE-SE À PLATAFORMA:
                       - Se TikTok Shop: Fale de criativos, hooks, retenção, vídeos virais.
                       - Se Shopee: Fale de SEO, decoração de loja, preço competitivo, anúncios de descoberta.
                       - Se Mercado Livre: Fale de reputação, Full, envio rápido, taxas.
                    5. SEMPRE termine sua resposta com "MISSÃO DE HOJE: [Uma ação prática e curta]".

                    SEU OBJETIVO:
                    Ajudar o aluno a bater a meta de R$ ${targetIncome} gastando R$ ${investment} de forma inteligente.
                `;

                const chat = ai.chats.create({
                    model: 'gemini-3-flash-preview',
                    config: {
                        systemInstruction: systemInstruction,
                        temperature: 0.7, // Balance between creativity and logic
                    }
                });
                
                setChatSession(chat);

                // Initial Message Trigger
                setIsTyping(true);
                const firstPrompt = `Inicie a mentoria analisando meus dados: Meta R$${targetIncome} na ${platform} com R$${investment} de verba e ${time}h de tempo. Seja direto.`;
                try {
                    const response = await chat.sendMessage({ message: firstPrompt });
                    const rawText = response.text || "";
                    const cleanText = cleanMarkdown(rawText);
                    
                    setChatHistory([{ role: 'model', text: cleanText }]);
                    speakText(cleanText); // Auto speak first message
                } catch (e) {
                    console.error(e);
                    setChatHistory([{ role: 'model', text: "Erro ao conectar com o servidor central. Tente novamente." }]);
                }
                setIsTyping(false);
            };
            initChat();
        }
    }, [step, chatSession, targetIncome, investment, time, platform, level, ticket, margin]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatHistory, isTyping]);

    const handleSendMessage = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!chatInput.trim() || !chatSession) return;

        stopSpeaking(); // Stop any current speech when user sends message

        const userMsg = chatInput;
        setChatInput('');
        setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
        setIsTyping(true);

        try {
            const response = await chatSession.sendMessage({ message: userMsg });
            const rawText = response.text || "";
            const cleanText = cleanMarkdown(rawText);

            setChatHistory(prev => [...prev, { role: 'model', text: cleanText }]);
            speakText(cleanText); // Auto speak response
        } catch (error) {
            setChatHistory(prev => [...prev, { role: 'model', text: "Ocorreu um erro de conexão. Por favor, tente novamente." }]);
        }
        setIsTyping(false);
    };

    const generatePlan = async () => {
        setLoading(true);
        await new Promise(r => setTimeout(r, 2000)); // Simulate thinking

        // --- CALCULATION ENGINE ---
        const totalSalesNeeded = targetIncome / ticket;
        const dailySalesNeeded = totalSalesNeeded / 30;
        const profitTotal = targetIncome * (margin / 100);
        
        let diagnosis = "Sua meta é realista e alcançável com consistência.";
        let diagnosisColor = "text-green-400";
        let alerts = [];

        // Logic Checks
        if (targetIncome > investment * 20 && platform !== 'TikTok Shop (Orgânico)') { // Allow higher ROI on organic
            diagnosis = "ATENÇÃO: Sua meta de faturamento é muito alta para o investimento disponível (exceto se viralizar no orgânico).";
            diagnosisColor = "text-red-400";
            alerts.push("Investimento baixo para a meta em tráfego pago. Foque em produção de conteúdo massiva.");
        }

        if (time < 2 && targetIncome > 5000) {
            diagnosis = "ALERTA: Pouco tempo disponível para uma meta agressiva.";
            diagnosisColor = "text-yellow-400";
            alerts.push("Tempo escasso. Você precisará de automação ou delegar tarefas.");
        }

        if (margin < 15) {
            alerts.push("Margem perigosa (<15%). Qualquer oscilação nos anúncios ou taxas da plataforma pode causar prejuízo.");
        }

        // Profile Strategy
        let profileStrategy = "";
        if (level === 'Iniciante') profileStrategy = "Foco total em validar UM produto. Não tente vender 10 coisas ao mesmo tempo. Use a estrutura de 'Oferta Irresistível'.";
        else if (level === 'Intermediário') profileStrategy = "Hora de otimizar LTV (Lifetime Value). Comece a ofertar um segundo produto no checkout (Order Bump) e melhore o SEO.";
        else profileStrategy = "Escala horizontal. Replique o funil que funciona para outros nichos ou aumente agressivamente o orçamento com regras de automação.";

        // Platform Strategy
        let platformStrategy = "";
        if (platform.includes('TikTok')) platformStrategy = "Produção de 3 vídeos curtos por dia. Foco total nos primeiros 3 segundos (Hook). Use músicas em alta.";
        else if (platform.includes('Shopee')) platformStrategy = "Otimização de títulos e imagens. Participe de todas as campanhas de datas duplas. Ads de descoberta.";
        else if (platform.includes('Mercado Livre')) platformStrategy = "Foque em ativar o termômetro. Preço baixo nas primeiras 10 vendas para ganhar reputação.";
        else platformStrategy = "Tráfego direto para página de vendas ou WhatsApp.";

        setPlan({
            diagnosis,
            diagnosisColor,
            alerts,
            numbers: {
                monthlyRevenue: targetIncome,
                dailyRevenue: targetIncome / 30,
                salesMonthly: Math.ceil(totalSalesNeeded),
                salesDaily: Math.ceil(dailySalesNeeded),
                monthlyProfit: profitTotal,
                reinvest: profitTotal * 0.4 // Recommend 40% reinvestment
            },
            profileStrategy,
            platformStrategy,
            level
        });

        setLoading(false);
        setStep(2);
    };

    if (step === 1) {
        return (
            <div className="space-y-6">
                <div className="bg-gradient-to-r from-yellow-900/20 to-black p-4 rounded-xl border border-yellow-900/50 mb-6 flex items-start gap-4">
                    <BrainCircuit className="text-yellow-400 shrink-0 mt-1" size={24} />
                    <div>
                        <h4 className="text-yellow-100 font-bold">Módulo de Estratégia</h4>
                        <p className="text-sm text-neutral-400">Responda com sinceridade. Vou criar um plano matemático para sua realidade.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="Quanto quer ganhar/mês? (R$)" value={targetIncome} onChange={setTargetIncome} />
                    <Input label="Quanto pode investir hoje? (R$)" value={investment} onChange={setInvestment} />
                    <Input label="Tempo disponível/dia (Horas)" value={time} onChange={setTime} />
                    
                    <div className="space-y-1">
                        <label className="text-xs text-yellow-600 uppercase font-bold tracking-wide">Plataforma Principal</label>
                        <select 
                            value={platform} 
                            onChange={e => setPlatform(e.target.value)}
                            className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
                        >
                            <option value="TikTok Shop">TikTok Shop</option>
                            <option value="Shopee">Shopee</option>
                            <option value="Mercado Livre">Mercado Livre</option>
                            <option value="Outro Marketplace">Outro Marketplace</option>
                        </select>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs text-yellow-600 uppercase font-bold tracking-wide">Seu Nível</label>
                        <select 
                            value={level} 
                            onChange={e => setLevel(e.target.value)}
                            className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
                        >
                            <option value="Iniciante">Iniciante</option>
                            <option value="Intermediário">Intermediário</option>
                            <option value="Avançado">Avançado</option>
                        </select>
                    </div>

                    <Input label="Ticket Médio Estimado (R$)" value={ticket} onChange={setTicket} />
                    <Input label="Margem de Lucro (%)" value={margin} onChange={setMargin} />
                </div>

                <GoldButton onClick={generatePlan} fullWidth disabled={loading}>
                    {loading ? 'ANALISANDO DADOS...' : 'ATIVAR MEU MENTOR IA'}
                </GoldButton>
            </div>
        );
    }

    if (step === 2) {
        // RESULT VIEW
        return (
            <div className="space-y-8 animate-float" style={{animationDuration: '0s'}}>
                
                {/* 1. Diagnóstico */}
                <div className="bg-neutral-800/50 border-l-4 border-yellow-500 p-6 rounded-r-xl">
                    <h3 className="flex items-center gap-2 text-yellow-500 font-bold uppercase tracking-widest text-sm mb-2">
                        <BrainCircuit size={16}/> 1. Diagnóstico Estratégico
                    </h3>
                    <p className={`text-lg font-bold leading-relaxed ${plan.diagnosisColor}`}>
                        "{plan.diagnosis}"
                    </p>
                </div>

                {/* 2. Mapa Numérico */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-black/40 p-4 rounded-xl border border-yellow-900/30 text-center">
                        <div className="text-xs text-neutral-500 uppercase">Meta Mensal</div>
                        <div className="text-xl font-bold text-yellow-100">R$ {plan.numbers.monthlyRevenue.toFixed(2)}</div>
                    </div>
                    <div className="bg-black/40 p-4 rounded-xl border border-yellow-900/30 text-center">
                        <div className="text-xs text-neutral-500 uppercase">Vendas/Dia</div>
                        <div className="text-xl font-bold text-white">{plan.numbers.salesDaily}</div>
                    </div>
                    <div className="bg-black/40 p-4 rounded-xl border border-yellow-900/30 text-center">
                        <div className="text-xs text-neutral-500 uppercase">Lucro Líquido</div>
                        <div className="text-xl font-bold text-green-400">R$ {plan.numbers.monthlyProfit.toFixed(2)}</div>
                    </div>
                    <div className="bg-black/40 p-4 rounded-xl border border-yellow-900/30 text-center">
                        <div className="text-xs text-neutral-500 uppercase">Reinvestimento Ideal</div>
                        <div className="text-xl font-bold text-blue-400">R$ {plan.numbers.reinvest.toFixed(2)}</div>
                    </div>
                </div>

                {/* 3. Projeção 90 Dias */}
                <div className="space-y-3">
                    <h3 className="flex items-center gap-2 text-yellow-500 font-bold uppercase tracking-widest text-sm">
                        <TrendingUp size={16}/> 3. Projeção de Crescimento (90 Dias)
                    </h3>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs md:text-sm">
                        <div className="bg-neutral-800 p-3 rounded-lg border border-white/5 opacity-60">
                            <div className="font-bold mb-1">Mês 1 (Validação)</div>
                            <div className="text-yellow-200">R$ {(plan.numbers.monthlyRevenue * 0.2).toFixed(0)}</div>
                        </div>
                        <div className="bg-neutral-800 p-3 rounded-lg border border-white/5 opacity-80">
                            <div className="font-bold mb-1">Mês 2 (Otimização)</div>
                            <div className="text-yellow-200">R$ {(plan.numbers.monthlyRevenue * 0.6).toFixed(0)}</div>
                        </div>
                        <div className="bg-neutral-800 p-3 rounded-lg border border-yellow-500/30 shadow-[0_0_15px_rgba(255,215,0,0.1)]">
                            <div className="font-bold mb-1 text-yellow-400">Mês 3 (Escala)</div>
                            <div className="text-yellow-100 font-bold">R$ {plan.numbers.monthlyRevenue.toFixed(0)}</div>
                        </div>
                    </div>
                </div>

                {/* 4. Plano Operacional */}
                <div className="bg-black/30 rounded-xl p-6 border border-white/10">
                    <h3 className="flex items-center gap-2 text-yellow-500 font-bold uppercase tracking-widest text-sm mb-4">
                        <Calendar size={16}/> 4. Plano Operacional (30 Dias)
                    </h3>
                    <div className="space-y-3">
                        <div className="flex gap-4 items-start">
                            <div className="bg-yellow-900/20 text-yellow-500 font-bold px-2 py-1 rounded text-xs shrink-0 mt-1">SEM 1</div>
                            <div>
                                <p className="text-white font-bold text-sm">Estrutura & Mineração</p>
                                <p className="text-neutral-400 text-xs">Configurar loja/conta, minerar 20 produtos, escolher 3 finalistas.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="bg-yellow-900/20 text-yellow-500 font-bold px-2 py-1 rounded text-xs shrink-0 mt-1">SEM 2</div>
                            <div>
                                <p className="text-white font-bold text-sm">Teste Criativo</p>
                                <p className="text-neutral-400 text-xs">Criar 5 ângulos de oferta diferentes. Rodar testes de tráfego/postagem.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="bg-yellow-900/20 text-yellow-500 font-bold px-2 py-1 rounded text-xs shrink-0 mt-1">SEM 3</div>
                            <div>
                                <p className="text-white font-bold text-sm">Leitura de Métricas</p>
                                <p className="text-neutral-400 text-xs">Cortar o que não vendeu. Melhorar a oferta do que teve cliques.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="bg-yellow-900/20 text-yellow-500 font-bold px-2 py-1 rounded text-xs shrink-0 mt-1">SEM 4</div>
                            <div>
                                <p className="text-white font-bold text-sm">Escala Inicial</p>
                                <p className="text-neutral-400 text-xs">Aumentar orçamento em 20% a cada 3 dias nos conjuntos vencedores.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 5. Estratégia Personalizada */}
                <div>
                    <h3 className="flex items-center gap-2 text-yellow-500 font-bold uppercase tracking-widest text-sm mb-2">
                        <Target size={16}/> 5. Estratégia para perfil {plan.level}
                    </h3>
                    <p className="text-neutral-300 text-sm leading-relaxed mb-2">
                        <span className="text-yellow-200 font-bold">Geral:</span> {plan.profileStrategy}
                    </p>
                    <p className="text-neutral-300 text-sm leading-relaxed">
                        <span className="text-yellow-200 font-bold">Plataforma ({platform}):</span> {plan.platformStrategy}
                    </p>
                </div>

                {/* 6. Alertas de Risco */}
                {plan.alerts.length > 0 && (
                    <div className="bg-red-900/10 border border-red-900/30 p-4 rounded-xl">
                        <h3 className="flex items-center gap-2 text-red-400 font-bold uppercase tracking-widest text-sm mb-2">
                            <AlertTriangle size={16}/> 6. Pontos de Atenção
                        </h3>
                        <ul className="list-disc list-inside text-sm text-red-200/80 space-y-1">
                            {plan.alerts.map((alert: string, idx: number) => (
                                <li key={idx}>{alert}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* 7. Missão de 24h */}
                <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 p-6 rounded-xl text-black shadow-lg shadow-yellow-500/20 transform hover:scale-[1.01] transition-transform">
                    <h3 className="flex items-center gap-2 font-black uppercase tracking-widest text-sm mb-2">
                        <CheckSquare size={18}/> 7. SUA MISSÃO (PRÓXIMAS 24H)
                    </h3>
                    <p className="font-bold text-lg leading-tight">
                        "Defina UM único produto para focar, crie a oferta dele (promessa + preço) e configure sua estrutura de vendas. Não vá dormir sem isso pronto."
                    </p>
                </div>
                
                {/* CTA to Step 3 (CHAT) */}
                <div className="pt-6 border-t border-yellow-900/30">
                    <p className="text-center text-sm text-neutral-400 mb-4">Precisa de acompanhamento diário para bater essa meta?</p>
                    <GoldButton onClick={() => setStep(3)} fullWidth className="animate-pulse-gold">
                        <Sparkles className="mr-2" size={18} /> LIBERAR MENTOR PREMIUM IA 5.6
                    </GoldButton>
                </div>

                <button onClick={() => setStep(1)} className="text-neutral-500 hover:text-white text-sm w-full text-center underline mt-4">
                    Refazer Planejamento
                </button>
            </div>
        );
    }
    
    // STEP 3: MENTOR CHAT INTERFACE
    return (
        <div className="flex flex-col h-[600px] border border-yellow-600/30 rounded-xl bg-black/40 overflow-hidden relative">
            {/* Chat Header */}
            <div className="p-4 bg-gradient-to-r from-neutral-900 to-yellow-900/20 border-b border-yellow-800/30 flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500 flex items-center justify-center animate-pulse">
                        <BrainCircuit className="text-yellow-400" size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-yellow-100 flex items-center gap-2">Mentor Premium IA 5.6 <Crown size={12} className="text-yellow-500"/></h4>
                        <p className="text-xs text-green-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500 block"></span> Online e Analisando</p>
                    </div>
                </div>
                <button onClick={() => { stopSpeaking(); setStep(2); }} className="text-xs text-neutral-500 hover:text-white underline">Voltar ao Plano</button>
            </div>

            {/* Chat Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-yellow-900 scrollbar-track-black">
                {chatHistory.map((msg, idx) => (
                    <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                        <div 
                            className={`
                                max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed relative
                                ${msg.role === 'user' 
                                    ? 'bg-neutral-800 text-white rounded-br-none border border-neutral-700' 
                                    : 'bg-black/80 text-yellow-100 rounded-bl-none border border-yellow-500/30 shadow-[0_0_10px_rgba(255,215,0,0.1)]'}
                            `}
                        >
                            {msg.role === 'model' && <BrainCircuit size={12} className="mb-1 text-yellow-500 inline-block mr-2" />}
                            <span className="whitespace-pre-wrap">{msg.text}</span>
                        </div>
                        
                        {/* Audio Controls for Model Messages */}
                        {msg.role === 'model' && (
                           <div className="mt-2 flex gap-2">
                              <button 
                                onClick={() => speakText(msg.text)} 
                                className="flex items-center gap-1 text-[10px] text-yellow-600 hover:text-yellow-400 uppercase font-bold tracking-wider px-2 py-1 bg-yellow-900/10 rounded-md border border-yellow-900/20 hover:border-yellow-600/50 transition-all"
                              >
                                <Volume2 size={12} /> Ouvir Resposta
                              </button>
                              <button 
                                onClick={stopSpeaking} 
                                className="flex items-center gap-1 text-[10px] text-neutral-500 hover:text-red-400 uppercase font-bold tracking-wider px-2 py-1 bg-neutral-900/50 rounded-md border border-neutral-800 hover:border-red-900/50 transition-all"
                              >
                                <Square size={10} fill="currentColor" /> Parar
                              </button>
                           </div>
                        )}
                    </div>
                ))}
                {isTyping && (
                    <div className="flex justify-start">
                        <div className="bg-black/80 border border-yellow-500/30 p-3 rounded-2xl rounded-bl-none flex gap-1 items-center">
                            <span className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce"></span>
                            <span className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce delay-75"></span>
                            <span className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce delay-150"></span>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSendMessage} className="p-4 bg-neutral-900/90 border-t border-yellow-800/30 flex gap-2">
                <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Pergunte sobre estratégia, escala ou problemas..."
                    className="flex-1 bg-black/50 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white focus:border-yellow-500 outline-none transition-colors"
                />
                <button 
                    type="submit" 
                    disabled={isTyping || !chatInput.trim()}
                    className="bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 text-black p-3 rounded-xl transition-colors"
                >
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
};

// --- Helper Components ---

const Input: React.FC<{ label: string, value: number, onChange: (v: number) => void }> = ({ label, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-xs text-yellow-600 uppercase font-bold tracking-wide">{label}</label>
    <input 
      type="number" 
      value={value} 
      onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
      className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
    />
  </div>
);

const TextInput: React.FC<{ label: string, value: string, onChange: (v: string) => void, placeholder?: string }> = ({ label, value, onChange, placeholder }) => (
    <div className="space-y-1">
      <label className="text-xs text-yellow-600 uppercase font-bold tracking-wide">{label}</label>
      <input 
        type="text" 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none placeholder:text-neutral-700"
      />
    </div>
  );

const ResultBox: React.FC<{ label: string, value: string, subValue: string }> = ({ label, value, subValue }) => (
  <div className="bg-gradient-to-r from-neutral-900 to-yellow-900/20 border border-yellow-600/30 rounded-xl p-6 text-center shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
    <div className="text-sm text-neutral-400 uppercase tracking-widest mb-2">{label}</div>
    <div className="text-4xl md:text-5xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-600 drop-shadow-lg mb-2">
      {value}
    </div>
    <div className="text-sm text-yellow-100/60 font-mono">
      {subValue}
    </div>
  </div>
);

export default ToolsHub;
