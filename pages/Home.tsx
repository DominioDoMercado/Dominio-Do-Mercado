
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, Star, ShoppingBag, Truck, Check, Lock, Gem, BrainCircuit, Radar, MousePointer2, FileText, Swords, Crown, Calculator, Target, Zap, Plus, Edit2, X, Save, Video, List, Clock, Link as LinkIcon } from 'lucide-react';
import { WHATSAPP_NUMBER, LIFETIME_PRICE } from '../constants';
import { useAuth } from '../context/AuthContext';
import { getCourses, saveCourse } from '../services/courseService';
import { getSettings } from '../services/settingsService';
import { Course, Module, Lesson } from '../types';
import GoldButton from '../components/GoldButton';

const Home: React.FC = () => {
  const { user, checkAccess, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [homeVideoUrl, setHomeVideoUrl] = useState('');
  
  // Admin State
  const [isEditing, setIsEditing] = useState(false);
  const [currentCourse, setCurrentCourse] = useState<Partial<Course>>({});
  const [activeTab, setActiveTab] = useState<'details' | 'curriculum'>('details');

  useEffect(() => {
    setCourses(getCourses());
    // Load video from settings
    const settings = getSettings();
    setHomeVideoUrl(settings.homeVideoUrl);
  }, []);

  const refreshCourses = () => {
    setCourses(getCourses());
  };

  const handleBuyLifetime = () => {
    const message = `Olá! Quero garantir meu ACESSO VITALÍCIO a todos os cursos do Domínio do Mercado por R$ ${LIFETIME_PRICE}. Como prossigo?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleAccess = (courseId: string) => {
    navigate(`/course/${courseId}`);
  };

  // --- Admin Functions ---

  const handleCreateCourse = () => {
    setCurrentCourse({
        id: Date.now().toString(),
        title: '',
        description: '',
        thumbnail: '',
        thumbnailType: 'image',
        price: 0,
        modules: []
    });
    setActiveTab('details');
    setIsEditing(true);
  };

  const handleEditCourse = (e: React.MouseEvent, course: Course) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentCourse({ ...course });
    setActiveTab('details');
    setIsEditing(true);
  };

  const handleSaveCourse = () => {
    if(!currentCourse.title || !currentCourse.description) {
        alert("Preencha o título e descrição.");
        return;
    }
    
    // Ensure ID exists
    const courseToSave = {
        ...currentCourse,
        id: currentCourse.id || Date.now().toString(),
        modules: currentCourse.modules || []
    } as Course;

    saveCourse(courseToSave);
    refreshCourses();
    setIsEditing(false);
  };

  // --- Module/Lesson Management inside Modal ---

  const addModule = () => {
    const newModule: Module = {
        id: `mod-${Date.now()}`,
        title: "Novo Módulo",
        lessons: []
    };
    setCurrentCourse(prev => ({
        ...prev,
        modules: [...(prev.modules || []), newModule]
    }));
  };

  const updateModuleTitle = (modIndex: number, newTitle: string) => {
    const updatedModules = [...(currentCourse.modules || [])];
    updatedModules[modIndex].title = newTitle;
    setCurrentCourse(prev => ({ ...prev, modules: updatedModules }));
  };

  const deleteModule = (modIndex: number) => {
    if(!confirm("Apagar módulo?")) return;
    const updatedModules = [...(currentCourse.modules || [])];
    updatedModules.splice(modIndex, 1);
    setCurrentCourse(prev => ({ ...prev, modules: updatedModules }));
  };

  const addLesson = (modIndex: number) => {
    const newLesson: Lesson = {
        id: `les-${Date.now()}`,
        title: "Nova Aula",
        videoUrl: "",
        duration: "00:00"
    };
    const updatedModules = [...(currentCourse.modules || [])];
    updatedModules[modIndex].lessons.push(newLesson);
    setCurrentCourse(prev => ({ ...prev, modules: updatedModules }));
  };

  const updateLesson = (modIndex: number, lessonIndex: number, field: keyof Lesson, value: string) => {
    const updatedModules = [...(currentCourse.modules || [])];
    // @ts-ignore
    updatedModules[modIndex].lessons[lessonIndex][field] = value;
    setCurrentCourse(prev => ({ ...prev, modules: updatedModules }));
  };

  const deleteLesson = (modIndex: number, lessonIndex: number) => {
    const updatedModules = [...(currentCourse.modules || [])];
    updatedModules[modIndex].lessons.splice(lessonIndex, 1);
    setCurrentCourse(prev => ({ ...prev, modules: updatedModules }));
  };

  // ---

  const isVipMember = user && courses.length > 0 && courses.every(c => checkAccess(c.id));

  const TOOLS_SHOWCASE = [
    {
      icon: BrainCircuit,
      title: "Mentor IA 5.6",
      desc: "Sua inteligência artificial estratégica pessoal. Cria planos de ação personalizados para bater metas de faturamento baseados no seu perfil."
    },
    {
      icon: Radar,
      title: "Radar de Produtos",
      desc: "Sistema de espionagem em tempo real. Identifica produtos com margem alta e baixa concorrência antes de todo mundo."
    },
    {
      icon: MousePointer2,
      title: "Simulador de Ads",
      desc: "Previsão matemática de ROAS. Saiba exatamente quanto investir para ter o retorno desejado sem queimar dinheiro."
    },
    {
      icon: FileText,
      title: "Gerador de Copy PNL",
      desc: "Crie descrições hipnóticas com SEO e Gatilhos Mentais em segundos. Aumente a conversão da sua página instantaneamente."
    },
    {
      icon: Swords,
      title: "Espião de Concorrência",
      desc: "Análise de risco de mercado. Descubra se vale a pena brigar por um nicho ou se ele está saturado."
    },
    {
      icon: Crown,
      title: "Dominação de Nicho",
      desc: "Algoritmo de Blitzscaling. Calcula o orçamento necessário para esmagar a concorrência e dominar a categoria."
    },
    {
      icon: Calculator,
      title: "Precificação de Elite",
      desc: "Calculadora blindada de margem líquida. Nunca mais tenha prejuízo por esquecer taxas ou impostos."
    },
    {
      icon: Target,
      title: "Engenharia de Metas",
      desc: "Cálculo reverso de sucesso. Define exatamente quantas vendas diárias você precisa para atingir seus 10k, 50k ou 100k."
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* Hero Section */}
      <section className="text-center space-y-10 py-16 relative flex flex-col items-center justify-center min-h-[80vh]">
        
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-yellow-500/30 bg-yellow-900/10 backdrop-blur text-yellow-300 text-sm font-bold tracking-wider uppercase animate-float">
            <Gem size={14} /> Oferta Exclusiva Vitalícia
          </div>

          <h1 className="text-5xl md:text-8xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-yellow-200 to-yellow-600 drop-shadow-[0_0_25px_rgba(255,215,0,0.5)] tracking-tight leading-[1.1]">
            DOMÍNIO <br /> <span className="text-4xl md:text-7xl">DO MERCADO</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-neutral-300 font-light leading-relaxed max-w-3xl mx-auto">
             Assista ao vídeo e descubra como criar um <span className="text-yellow-400 font-bold">Império Digital</span>.
          </p>
        </div>

        {/* Cinematic Video Player */}
        <div className="w-full max-w-4xl mx-auto px-4 relative z-20 animate-float" style={{ animationDelay: '0.5s' }}>
            <div className="relative aspect-video rounded-3xl overflow-hidden border-2 border-yellow-500/50 shadow-[0_0_80px_rgba(255,215,0,0.25)] bg-black group">
              {/* Gold Glint Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-yellow-900/20 to-transparent pointer-events-none z-10" />
              
              <iframe 
                  src={homeVideoUrl} 
                  title="Apresentação Oficial"
                  className="w-full h-full relative z-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
              />
              
              {/* Glass Frame Overlay */}
              <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none z-20 shadow-[inset_0_0_40px_rgba(0,0,0,0.5)]" />
            </div>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-8 relative z-10">
          {!isVipMember ? (
             <div className="flex flex-col items-center gap-6">
                <div className="text-center bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-yellow-900/30 shadow-[0_0_60px_rgba(255,215,0,0.1)] transform hover:scale-105 transition-transform duration-500">
                   <span className="text-neutral-500 line-through text-lg font-serif">De R$ 1.191,00</span>
                   <div className="flex items-start justify-center leading-none mt-2 mb-4">
                     <span className="text-2xl md:text-3xl text-yellow-600 font-bold mt-2 mr-2">R$</span>
                     <span className="text-7xl md:text-8xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 via-white to-yellow-500 drop-shadow-[0_4px_10px_rgba(0,0,0,1)] filter">
                       {LIFETIME_PRICE}
                     </span>
                   </div>
                   <div className="inline-block px-4 py-1 bg-green-900/30 border border-green-500/30 rounded text-green-400 text-sm font-bold uppercase tracking-widest">
                     Pagamento Único
                   </div>
                </div>
                
                {/* Reverted Font here to default (removed font-display) */}
                <GoldButton onClick={handleBuyLifetime} className="px-16 py-6 shadow-[0_0_50px_rgba(255,215,0,0.4)] hover:scale-105 transition-transform group">
                  <span className="font-bold text-3xl tracking-wider drop-shadow-md text-black group-hover:text-white transition-colors duration-300">
                    LIBERAR ACESSO VITALÍCIO
                  </span>
                </GoldButton>
             </div>
          ) : (
            <div className="pt-4">
              <div className="text-green-400 font-bold text-xl flex items-center justify-center gap-2 mb-4">
                <Check size={24} /> Você é um Membro VIP
              </div>
              <p className="text-neutral-400">Selecione um curso abaixo para começar.</p>
            </div>
          )}
        </div>
      </section>

      {/* Course Grid */}
      <section id="cursos" className="relative z-20 container mx-auto px-4">
        
        {/* Admin Create Course Button */}
        {isAdmin && (
            <div className="mb-8 flex justify-center">
                <button 
                    onClick={handleCreateCourse}
                    className="flex items-center gap-3 bg-neutral-900 border-2 border-dashed border-yellow-600/50 hover:border-yellow-500 text-yellow-500 px-8 py-4 rounded-2xl transition-all hover:bg-neutral-800"
                >
                    <Plus size={24} />
                    <span className="font-bold text-lg">Criar Novo Curso</span>
                </button>
            </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => {
            const hasAccess = checkAccess(course.id);
            const Icon = course.id.includes('tiktok') ? Star : course.id.includes('shopee') ? ShoppingBag : Truck;
            const isVideo = course.thumbnailType === 'video';

            return (
                <div 
                key={course.id}
                onClick={() => hasAccess ? handleAccess(course.id) : handleBuyLifetime()}
                className={`
                    card-hologram group relative bg-black/40 backdrop-blur-sm border rounded-3xl overflow-hidden flex flex-col h-full cursor-pointer
                    transition-all duration-500 hover:-translate-y-2
                    ${hasAccess ? 'border-yellow-600/30 hover:border-yellow-400' : 'border-neutral-800 hover:border-yellow-700/50'}
                `}
                style={{ animationDelay: `${index * 150}ms` }}
                >
                {/* Image/Video Section */}
                <div className="relative h-56 overflow-hidden bg-black">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-90" />
                    
                    {isVideo ? (
                    <video 
                        src={course.thumbnail} 
                        className={`w-full h-full object-cover transition-transform duration-[1.5s] ease-out ${hasAccess ? 'group-hover:scale-110 sepia-0 brightness-100' : 'sepia-[.8] brightness-75 contrast-125 group-hover:scale-105'}`}
                        style={{ filter: hasAccess ? 'none' : 'sepia(100%) hue-rotate(5deg) contrast(1.2) brightness(0.8)' }}
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                    ) : (
                    <img 
                        src={course.thumbnail} 
                        alt={course.title} 
                        className={`w-full h-full object-cover transition-transform duration-[1.5s] ease-out sepia shadow-inner ${hasAccess ? 'group-hover:scale-110 brightness-110 sepia-0' : 'sepia-[.8] brightness-75 contrast-125 group-hover:scale-105'}`}
                        style={{ filter: hasAccess ? 'none' : 'sepia(100%) hue-rotate(5deg) contrast(1.2) brightness(0.8)' }}
                    />
                    )}
                    
                    {/* Icon Badge */}
                    <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur border border-yellow-500/30 rounded-full p-2.5">
                    <Icon className="text-yellow-400" size={20} />
                    </div>

                    {/* Status Overlay */}
                    {!hasAccess && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                        <div className="bg-black/80 border border-yellow-500/50 rounded-full p-4 shadow-[0_0_20px_rgba(255,215,0,0.2)] group-hover:scale-110 transition-transform">
                        <Lock className="text-yellow-400" size={32} />
                        </div>
                    </div>
                    )}
                    
                    {hasAccess && (
                    <div className="absolute top-4 left-4 z-20 bg-green-900/90 backdrop-blur border border-green-500/50 text-green-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                        <Check size={10} /> Liberado
                    </div>
                    )}

                    {/* Admin Actions Overlay - APENAS LÁPIS AQUI */}
                    {isAdmin && (
                        <div className="absolute bottom-4 right-4 z-50 flex gap-2">
                             <button 
                                onClick={(e) => handleEditCourse(e, course)}
                                className="bg-neutral-900 text-white p-2 rounded-lg border border-white/20 hover:bg-yellow-600 transition-colors shadow-lg cursor-pointer relative z-50 group/edit"
                                title="Editar Curso"
                             >
                                <Edit2 size={16} />
                                <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/edit:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">Editar</span>
                             </button>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow relative z-20">
                    <h3 className="text-2xl font-serif font-bold text-yellow-100 mb-3 group-hover:text-yellow-400 transition-colors line-clamp-2">
                    {course.title}
                    </h3>
                    <p className="text-neutral-400 text-sm mb-6 flex-grow leading-relaxed">
                    {course.description}
                    </p>

                    {/* Action Area */}
                    <div className="mt-auto border-t border-white/5 pt-4">
                    {hasAccess ? (
                        <div className="flex items-center gap-2 text-yellow-400 font-bold uppercase tracking-wider text-sm group-hover:translate-x-2 transition-transform">
                        <PlayCircle size={18} /> Acessar Aulas
                        </div>
                    ) : (
                        <div className="flex flex-col gap-1">
                        <span className="text-xs text-neutral-500 uppercase tracking-widest">Disponível no VIP</span>
                        <div className="flex items-center justify-between text-yellow-600/80 group-hover:text-yellow-400 transition-colors">
                            <span className="font-bold text-sm">Clique para liberar</span>
                            <Lock size={14} />
                        </div>
                        </div>
                    )}
                    </div>
                </div>
                </div>
            );
            })}
        </div>
      </section>

      {/* TOOLS & ADVANTAGES SHOWCASE SECTION */}
      <section className="relative py-24 border-t border-yellow-900/20 -mx-4 px-4 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-600 to-transparent opacity-50" />
        
        <div className="container mx-auto relative z-10">
            <div className="text-center mb-16 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-yellow-500/20 bg-yellow-900/10 text-yellow-400 text-xs font-bold uppercase tracking-[0.2em] animate-pulse-gold">
                    <Zap size={12} /> Tecnologia Exclusiva
                </div>
                <h2 className="text-4xl md:text-5xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-white to-yellow-500 drop-shadow-md">
                  ARSENAL DE FERRAMENTAS
                </h2>
                <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
                  Não é apenas um curso. É um ecossistema tecnológico completo para automatizar seu lucro e aniquilar a concorrência.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {TOOLS_SHOWCASE.map((tool, idx) => (
                   <div 
                      key={idx} 
                      className="group relative bg-black/60 border border-yellow-900/30 rounded-2xl p-6 hover:bg-neutral-900 transition-all duration-300 hover:-translate-y-2 hover:border-yellow-500/50 hover:shadow-[0_0_30px_rgba(255,215,0,0.15)] flex flex-col items-center text-center overflow-hidden"
                   >
                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 via-yellow-400/0 to-yellow-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neutral-900 to-black border border-yellow-700/50 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(255,215,0,0.1)] group-hover:scale-110 transition-transform duration-300 relative z-10">
                          <tool.icon className="text-yellow-400 group-hover:text-yellow-200 transition-colors animate-pulse-gold" size={32} />
                      </div>
                      
                      <h3 className="text-lg font-serif font-bold text-yellow-100 mb-2 group-hover:text-yellow-400 transition-colors relative z-10">
                        {tool.title}
                      </h3>
                      
                      <p className="text-sm text-neutral-500 leading-relaxed group-hover:text-neutral-300 transition-colors relative z-10">
                        {tool.desc}
                      </p>

                      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                         <span className="text-xs font-bold text-yellow-500 uppercase tracking-widest border-b border-yellow-500">Acesso Vip</span>
                      </div>
                   </div>
               ))}
            </div>

            <div className="mt-16 text-center">
              <GoldButton onClick={handleBuyLifetime} className="px-12 py-4 text-xl shadow-[0_0_40px_rgba(255,215,0,0.3)] animate-float">
                  GARANTIR ACESSO AO ARSENAL COMPLETO
              </GoldButton>
            </div>
        </div>
      </section>

      {/* --- ADMIN MODAL: COURSE EDITOR (NO DELETE BUTTON) --- */}
      {isAdmin && isEditing && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-neutral-900 border border-yellow-600 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl relative">
                {/* Modal Header */}
                <div className="p-6 border-b border-yellow-800 bg-gradient-to-r from-neutral-900 to-yellow-900/10 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-serif font-bold text-yellow-100">
                            {currentCourse.id && courses.find(c => c.id === currentCourse.id) ? 'Editar Curso' : 'Criar Novo Curso'}
                        </h2>
                        <p className="text-sm text-neutral-400">Gerencie detalhes, módulos e aulas.</p>
                    </div>
                    <button onClick={() => setIsEditing(false)} className="text-neutral-400 hover:text-white"><X size={24}/></button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-yellow-800/30">
                    <button 
                        onClick={() => setActiveTab('details')}
                        className={`flex-1 py-4 font-bold uppercase tracking-wider text-sm transition-colors ${activeTab === 'details' ? 'bg-yellow-900/20 text-yellow-400 border-b-2 border-yellow-500' : 'text-neutral-500 hover:text-neutral-300'}`}
                    >
                        Detalhes Principais
                    </button>
                    <button 
                        onClick={() => setActiveTab('curriculum')}
                        className={`flex-1 py-4 font-bold uppercase tracking-wider text-sm transition-colors ${activeTab === 'curriculum' ? 'bg-yellow-900/20 text-yellow-400 border-b-2 border-yellow-500' : 'text-neutral-500 hover:text-neutral-300'}`}
                    >
                        Grade Curricular (Aulas)
                    </button>
                </div>

                {/* Modal Body */}
                <div className="flex-1 overflow-y-auto p-6">
                    
                    {activeTab === 'details' && (
                        <div className="space-y-4 max-w-2xl mx-auto">
                            <div className="space-y-1">
                                <label className="text-xs text-yellow-600 uppercase font-bold">Título do Curso</label>
                                <input 
                                    type="text" 
                                    value={currentCourse.title || ''}
                                    onChange={e => setCurrentCourse({...currentCourse, title: e.target.value})}
                                    className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
                                    placeholder="Ex: Mestre do TikTok"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-yellow-600 uppercase font-bold">Descrição Curta</label>
                                <textarea 
                                    value={currentCourse.description || ''}
                                    onChange={e => setCurrentCourse({...currentCourse, description: e.target.value})}
                                    className="w-full h-24 bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none resize-none"
                                    placeholder="Descrição atrativa para o card..."
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-yellow-600 uppercase font-bold">URL da Capa (Imagem ou GIF)</label>
                                <input 
                                    type="text" 
                                    value={currentCourse.thumbnail || ''}
                                    onChange={e => setCurrentCourse({...currentCourse, thumbnail: e.target.value})}
                                    className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
                                    placeholder="https://..."
                                />
                            </div>
                            
                            {currentCourse.thumbnail && (
                                <div className="mt-4 rounded-xl overflow-hidden border border-yellow-900/50 aspect-video bg-black relative">
                                    <img src={currentCourse.thumbnail} alt="Preview" className="w-full h-full object-cover opacity-70" />
                                    <div className="absolute inset-0 flex items-center justify-center font-bold text-white shadow-black drop-shadow-md">Preview da Capa</div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'curriculum' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-yellow-100 font-bold">Módulos e Aulas</h3>
                                <button onClick={addModule} className="text-xs bg-yellow-600 text-black px-3 py-1.5 rounded font-bold hover:bg-yellow-500 transition-colors flex items-center gap-1">
                                    <Plus size={14} /> Adicionar Módulo
                                </button>
                            </div>

                            {(!currentCourse.modules || currentCourse.modules.length === 0) && (
                                <div className="text-center py-10 text-neutral-500 bg-neutral-900/50 rounded-xl border border-dashed border-neutral-700">
                                    Nenhum módulo criado. Comece agora!
                                </div>
                            )}

                            {currentCourse.modules?.map((mod, modIdx) => (
                                <div key={mod.id} className="bg-neutral-800/30 border border-yellow-900/30 rounded-xl overflow-hidden">
                                    {/* Module Header */}
                                    <div className="bg-black/40 p-3 flex items-center gap-3 border-b border-yellow-900/20">
                                        <List size={18} className="text-yellow-600" />
                                        <input 
                                            type="text" 
                                            value={mod.title}
                                            onChange={(e) => updateModuleTitle(modIdx, e.target.value)}
                                            className="flex-1 bg-transparent text-yellow-100 font-bold outline-none placeholder:text-neutral-600"
                                            placeholder="Nome do Módulo"
                                        />
                                        <button onClick={() => deleteModule(modIdx)} className="text-neutral-600 hover:text-red-500 px-2"><X size={16}/></button>
                                    </div>

                                    {/* Lessons List */}
                                    <div className="p-3 space-y-2">
                                        {mod.lessons.map((lesson, lessonIdx) => (
                                            <div key={lesson.id} className="flex flex-col md:flex-row gap-2 items-start md:items-center bg-neutral-900/50 p-3 rounded-lg border border-white/5">
                                                <div className="flex items-center gap-2 flex-1 w-full">
                                                    <Video size={14} className="text-neutral-500 shrink-0" />
                                                    <input 
                                                        type="text" 
                                                        value={lesson.title}
                                                        onChange={e => updateLesson(modIdx, lessonIdx, 'title', e.target.value)}
                                                        className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-neutral-600"
                                                        placeholder="Título da Aula"
                                                    />
                                                </div>
                                                <div className="flex items-center gap-2 w-full md:w-auto">
                                                    <div className="flex items-center gap-1 bg-black/30 px-2 py-1 rounded border border-white/5 flex-1 md:flex-none">
                                                        <LinkIcon size={12} className="text-neutral-500" />
                                                        <input 
                                                            type="text" 
                                                            value={lesson.videoUrl}
                                                            onChange={e => updateLesson(modIdx, lessonIdx, 'videoUrl', e.target.value)}
                                                            className="w-full md:w-40 bg-transparent text-xs text-neutral-300 outline-none placeholder:text-neutral-700"
                                                            placeholder="YouTube Embed URL"
                                                        />
                                                    </div>
                                                    <div className="flex items-center gap-1 bg-black/30 px-2 py-1 rounded border border-white/5 w-20">
                                                        <Clock size={12} className="text-neutral-500" />
                                                        <input 
                                                            type="text" 
                                                            value={lesson.duration}
                                                            onChange={e => updateLesson(modIdx, lessonIdx, 'duration', e.target.value)}
                                                            className="w-full bg-transparent text-xs text-neutral-300 outline-none placeholder:text-neutral-700 text-center"
                                                            placeholder="10:00"
                                                        />
                                                    </div>
                                                    <button onClick={() => deleteLesson(modIdx, lessonIdx)} className="text-neutral-600 hover:text-red-500 ml-1"><X size={14}/></button>
                                                </div>
                                            </div>
                                        ))}
                                        <button 
                                            onClick={() => addLesson(modIdx)}
                                            className="w-full py-2 text-xs text-neutral-500 hover:text-yellow-500 border border-dashed border-neutral-700 hover:border-yellow-600/50 rounded-lg transition-colors flex items-center justify-center gap-1"
                                        >
                                            <Plus size={12} /> Adicionar Aula
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-yellow-800 bg-neutral-900 flex justify-end gap-4 rounded-b-2xl">
                    <button onClick={() => setIsEditing(false)} className="px-6 py-2 text-neutral-400 hover:text-white transition-colors">Cancelar</button>
                    <GoldButton onClick={handleSaveCourse} className="!py-2 !px-8">
                        <Save size={18} className="mr-2 inline" /> Salvar Curso
                    </GoldButton>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default Home;
