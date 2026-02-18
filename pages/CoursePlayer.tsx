
import React, { useState, useEffect } from 'react';
import { useParams, Navigate, useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getCourseById } from '../services/courseService';
import { Course, Lesson } from '../types';

const CoursePlayer: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { checkAccess, user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | undefined>(undefined);

  // States
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    if (courseId) {
        const found = getCourseById(courseId);
        setCourse(found);
        if (found && found.modules.length > 0 && found.modules[0].lessons.length > 0) {
            setActiveLesson(found.modules[0].lessons[0]);
        }
    }
  }, [courseId]);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (!courseId || !course) {
    // If loading or not found, show simple message
    // In a real app, use a loading spinner here
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
             <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
             <div className="text-yellow-500">Carregando Curso...</div>
             <button onClick={() => navigate('/')} className="text-neutral-500 hover:text-white text-sm">Voltar ao início</button>
        </div>
    );
  }

  if (!checkAccess(courseId)) {
     return (
       <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6">
         <div className="text-6xl">🔒</div>
         <h2 className="text-2xl font-serif text-yellow-200">Acesso Restrito</h2>
         <p className="text-neutral-400 max-w-md text-center">
           Você não possui permissão para acessar este conteúdo. Entre em contato com o suporte ou adquira o curso.
         </p>
         <button onClick={() => navigate('/')} className="text-yellow-500 underline">Voltar ao Início</button>
       </div>
     );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)]">
      
      {/* Video Area (Left/Top) */}
      <div className="flex-1 flex flex-col gap-4">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-yellow-600 hover:text-yellow-400 transition-colors w-fit">
           <ChevronLeft size={16} /> Voltar aos Cursos
        </button>
        
        <div className="relative w-full aspect-video bg-black rounded-2xl border-2 border-yellow-600/40 shadow-[0_0_40px_rgba(255,215,0,0.15)] overflow-hidden group">
          {activeLesson ? (
            <iframe 
              src={activeLesson.videoUrl} 
              title={activeLesson.title}
              className="w-full h-full"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-yellow-800 flex-col gap-2">
               <Play size={48} className="opacity-50" />
               <span>Selecione uma aula para começar</span>
            </div>
          )}
          {/* Decorative shine on frame */}
          <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-2xl" />
        </div>

        <div className="space-y-2">
           <h1 className="text-2xl md:text-3xl font-serif font-bold text-yellow-100">
             {activeLesson?.title || course.title}
           </h1>
           <p className="text-neutral-400 text-sm">
             Módulo: {course.modules[activeModuleIndex]?.title || 'Geral'}
           </p>
        </div>
      </div>

      {/* Playlist (Right/Bottom) */}
      <div className="w-full lg:w-96 bg-neutral-900/50 border border-yellow-900/30 rounded-xl flex flex-col overflow-hidden backdrop-blur-sm">
        <div className="p-4 border-b border-yellow-900/30 bg-black/40">
           <h3 className="font-serif font-bold text-yellow-500">Conteúdo do Curso</h3>
           <p className="text-xs text-neutral-500">{course.modules.length} Módulos</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 space-y-4">
           {course.modules.length === 0 && (
               <div className="text-center text-neutral-500 p-4 text-sm">Sem aulas cadastradas ainda.</div>
           )}
           
           {course.modules.map((module, mIdx) => (
             <div key={module.id} className="space-y-2">
               <div 
                 className="text-xs uppercase tracking-widest text-yellow-700 font-bold px-2 cursor-pointer hover:text-yellow-500 sticky top-0 bg-neutral-900/90 py-1 z-10"
                 onClick={() => setActiveModuleIndex(mIdx)}
               >
                 {module.title}
               </div>
               <div className="space-y-1">
                 {module.lessons.map((lesson) => {
                   const isActive = activeLesson?.id === lesson.id;
                   return (
                     <button
                       key={lesson.id}
                       onClick={() => {
                         setActiveModuleIndex(mIdx);
                         setActiveLesson(lesson);
                       }}
                       className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-all ${
                         isActive 
                           ? 'bg-gradient-to-r from-yellow-900/40 to-transparent border-l-2 border-yellow-500' 
                           : 'hover:bg-white/5 border-l-2 border-transparent'
                       }`}
                     >
                       <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${isActive ? 'bg-yellow-500 text-black' : 'bg-neutral-800 text-neutral-500'}`}>
                         {isActive ? <Play size={10} fill="currentColor" /> : <span className="text-[10px]">{lesson.duration.split(':')[0]}</span>}
                       </div>
                       <div className="flex-1 overflow-hidden">
                          <p className={`text-sm font-medium truncate ${isActive ? 'text-yellow-200' : 'text-neutral-300'}`}>{lesson.title}</p>
                          <p className="text-[10px] text-neutral-600">{lesson.duration}</p>
                       </div>
                     </button>
                   )
                 })}
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default CoursePlayer;
