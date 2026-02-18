
import React, { useState, useEffect } from 'react';
import { X, Save, Check, Lock, Unlock, Search, Crown, UserPlus, Trash2, Video, Settings } from 'lucide-react';
import { getUsers, saveUsers } from '../services/authService';
import { getSettings, saveSettings, convertToEmbedUrl } from '../services/settingsService';
import { getCourses } from '../services/courseService';
import { User, Course } from '../types';
import { ADMIN_EMAIL } from '../constants';
import GoldButton from './GoldButton';

interface AdminDashboardProps {
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'users' | 'settings'>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [filter, setFilter] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved'>('idle');
  
  // Settings State
  const [homeVideoInput, setHomeVideoInput] = useState('');
  
  // Create User State
  const [isCreating, setIsCreating] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    setUsers(getUsers());
    setAllCourses(getCourses()); // Load actual courses
    const settings = getSettings();
    setHomeVideoInput(settings.homeVideoUrl);
  }, []);

  // Grants Full Access (VIP Logic)
  const handleGrantVIP = (userEmail: string) => {
    // Get latest courses to ensure we grant access to everything currently available
    const currentCourses = getCourses(); 
    setUsers(prev => prev.map(u => {
      if (u.email === userEmail) {
        return { ...u, allowedCourses: currentCourses.map(c => c.id) };
      }
      return u;
    }));
  };
  
  // Revokes Access
  const handleRevokeAll = (userEmail: string) => {
    if (userEmail === ADMIN_EMAIL) return; // Protect Admin
    setUsers(prev => prev.map(u => {
        if (u.email === userEmail) {
          return { ...u, allowedCourses: [] };
        }
        return u;
      }));
  };

  // Remove User entirely
  const handleDeleteUser = (userEmail: string) => {
    if (userEmail === ADMIN_EMAIL) return;
    if (confirm(`Tem certeza que deseja excluir o usuário ${userEmail}?`)) {
        setUsers(prev => prev.filter(u => u.email !== userEmail));
    }
  }

  const handleSave = () => {
    if (activeTab === 'users') {
        saveUsers(users);
    } else {
        const embedUrl = convertToEmbedUrl(homeVideoInput);
        setHomeVideoInput(embedUrl); // Update input to show the converted URL
        saveSettings({ homeVideoUrl: embedUrl });
    }

    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if(!newUser.email || !newUser.password || !newUser.name) return;

    // Check existing
    if (users.find(u => u.email.toLowerCase() === newUser.email.toLowerCase())) {
        alert("Este email já existe!");
        return;
    }

    const created: User = {
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        isAdmin: false,
        allowedCourses: [], // Starts without access
        avatarUrl: ''
    };

    const updatedList = [...users, created];
    setUsers(updatedList);
    saveUsers(updatedList); // Auto save on create
    
    setIsCreating(false);
    setNewUser({ name: '', email: '', password: '' });
    alert("Usuário criado com sucesso!");
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(filter.toLowerCase()) || 
    u.email.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-neutral-900 border border-yellow-600/50 rounded-2xl w-full max-w-5xl h-[90vh] flex flex-col shadow-[0_0_80px_rgba(255,215,0,0.15)] relative">
        
        {/* Header */}
        <div className="p-6 border-b border-yellow-800/50 flex justify-between items-center bg-gradient-to-r from-neutral-900 to-yellow-900/10">
          <div>
            <h2 className="text-2xl font-serif font-bold text-yellow-400 flex items-center gap-2">
              <Crown className="text-yellow-500" /> Painel do Administrador
            </h2>
            <p className="text-yellow-200/60 text-sm mt-1">Gerencie membros, acessos e configurações globais.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-yellow-500">
            <X size={24} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-yellow-800/30">
            <button 
                onClick={() => setActiveTab('users')}
                className={`flex-1 py-3 font-bold uppercase tracking-wider text-sm transition-colors flex items-center justify-center gap-2 ${activeTab === 'users' ? 'bg-yellow-900/20 text-yellow-400 border-b-2 border-yellow-500' : 'text-neutral-500 hover:text-neutral-300'}`}
            >
                <Crown size={16} /> Gerenciar Membros
            </button>
            <button 
                onClick={() => setActiveTab('settings')}
                className={`flex-1 py-3 font-bold uppercase tracking-wider text-sm transition-colors flex items-center justify-center gap-2 ${activeTab === 'settings' ? 'bg-yellow-900/20 text-yellow-400 border-b-2 border-yellow-500' : 'text-neutral-500 hover:text-neutral-300'}`}
            >
                <Settings size={16} /> Configurações do Site
            </button>
        </div>

        {/* CONTENT AREA */}
        <div className="flex-1 overflow-auto p-4 flex flex-col">
            
            {/* USERS TAB */}
            {activeTab === 'users' && (
                <>
                {/* Toolbar */}
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-4">
                <div className="relative w-full md:w-1/3">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-700" size={18} />
                    <input 
                    type="text" 
                    placeholder="Buscar membro..." 
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full bg-black/40 border border-yellow-900/50 rounded-lg pl-10 pr-4 py-2 text-yellow-100 focus:outline-none focus:border-yellow-500 transition-colors"
                    />
                </div>
                
                <div className="flex gap-3 w-full md:w-auto">
                    <button 
                        onClick={() => setIsCreating(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-yellow-400 border border-yellow-600/30 rounded-lg transition-colors font-bold text-sm w-full md:w-auto justify-center"
                    >
                        <UserPlus size={16} /> Novo Membro
                    </button>
                    <GoldButton onClick={handleSave} className="!py-2 !px-6 text-sm w-full md:w-auto">
                        {saveStatus === 'saved' ? <span className="flex items-center gap-2"><Check size={16}/> Salvo</span> : <span className="flex items-center gap-2"><Save size={16}/> Salvar Alterações</span>}
                    </GoldButton>
                </div>
                </div>

                {/* List */}
                <div className="space-y-2">
                {filteredUsers.map(user => {
                    // Check if user has ALL current course IDs
                    const isFullVip = allCourses.length > 0 && allCourses.every(c => user.allowedCourses.includes(c.id));
                    const isAdmin = user.email === ADMIN_EMAIL;

                    return (
                    <div key={user.email} className="flex flex-col md:flex-row items-center justify-between bg-neutral-900/50 border border-yellow-900/20 rounded-xl p-4 hover:border-yellow-600/40 transition-colors gap-4">
                        
                        {/* User Info */}
                        <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shrink-0 ${isFullVip ? 'bg-gradient-to-tr from-yellow-400 to-yellow-600 text-black shadow-lg shadow-yellow-500/20' : 'bg-neutral-800 text-neutral-500'}`}>
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <div className="flex items-center gap-2">
                                <span className={`font-bold truncate ${isFullVip ? 'text-yellow-200' : 'text-neutral-300'}`}>{user.name}</span>
                                {user.isAdmin && <span className="text-[10px] bg-red-900/30 text-red-400 px-2 rounded border border-red-800">ADMIN</span>}
                                {isFullVip && !user.isAdmin && <span className="text-[10px] bg-green-900/30 text-green-400 px-2 rounded border border-green-800">VIP</span>}
                            </div>
                            <div className="text-xs text-neutral-500 truncate">{user.email}</div>
                            <div className="text-[10px] text-neutral-600 mt-0.5">Senha: {user.password || 'Google Auth'}</div>
                        </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-3 w-full md:w-auto justify-end border-t md:border-t-0 border-white/5 pt-3 md:pt-0 mt-2 md:mt-0">
                        {!isFullVip ? (
                            <button
                            onClick={() => handleGrantVIP(user.email)}
                            disabled={isAdmin}
                            className="flex items-center gap-2 px-4 py-2 bg-green-600/10 border border-green-600/30 text-green-400 rounded hover:bg-green-600/20 transition-colors text-sm font-bold disabled:opacity-50"
                            >
                            <Unlock size={14} /> Liberar VIP
                            </button>
                        ) : (
                            <button
                            onClick={() => handleRevokeAll(user.email)}
                            disabled={isAdmin}
                            className="flex items-center gap-2 px-4 py-2 bg-red-600/10 border border-red-600/30 text-red-400 rounded hover:bg-red-600/20 transition-colors text-sm disabled:opacity-50 font-bold"
                            >
                            <Lock size={14} /> Remover VIP
                            </button>
                        )}

                            {!isAdmin && (
                                <button 
                                    onClick={() => handleDeleteUser(user.email)}
                                    className="p-2 text-neutral-600 hover:text-red-500 hover:bg-red-900/20 rounded transition-colors"
                                    title="Excluir Usuário"
                                >
                                    <Trash2 size={16} />
                                </button>
                            )}
                        </div>
                    </div>
                    );
                })}
                
                {filteredUsers.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-40 text-neutral-600">
                    <Search size={32} className="mb-2 opacity-50" />
                    <p>Nenhum usuário encontrado.</p>
                    </div>
                )}
                </div>
                </>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
                <div className="flex-1 flex flex-col items-center justify-start p-6 max-w-3xl mx-auto w-full">
                    <div className="bg-neutral-900/50 border border-yellow-900/30 rounded-xl p-6 w-full mb-6">
                        <div className="flex items-center gap-3 mb-4 border-b border-yellow-900/20 pb-4">
                            <div className="w-10 h-10 bg-yellow-900/20 rounded-full flex items-center justify-center">
                                <Video className="text-yellow-500" size={20} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-yellow-100">Vídeo Principal da Home</h3>
                                <p className="text-sm text-neutral-400">Este é o vídeo que aparece em destaque na página inicial.</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs uppercase font-bold text-yellow-600 mb-2">URL do YouTube</label>
                                <input 
                                    type="text"
                                    value={homeVideoInput}
                                    onChange={(e) => setHomeVideoInput(e.target.value)}
                                    className="w-full bg-black/50 border border-yellow-900/30 rounded-lg p-3 text-yellow-100 focus:border-yellow-500 outline-none"
                                    placeholder="Ex: https://www.youtube.com/watch?v=..."
                                />
                                <p className="text-[10px] text-neutral-500 mt-2">
                                    Cole o link normal do YouTube. O sistema converterá automaticamente para o formato 'embed'.
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="w-full flex justify-end">
                        <GoldButton onClick={handleSave} className="!py-3 !px-8">
                             {saveStatus === 'saved' ? <span className="flex items-center gap-2"><Check size={18}/> Salvo</span> : <span className="flex items-center gap-2"><Save size={18}/> Salvar Configurações</span>}
                        </GoldButton>
                    </div>
                </div>
            )}

        </div>

        {/* Create User Modal Overlay */}
        {isCreating && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-neutral-900 border border-yellow-500 rounded-xl p-6 w-full max-w-md shadow-2xl animate-float" style={{animationDuration: '0s'}}>
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-yellow-100">Adicionar Novo Membro</h3>
                        <button onClick={() => setIsCreating(false)} className="text-neutral-500 hover:text-white"><X size={20}/></button>
                    </div>
                    
                    <form onSubmit={handleCreateUser} className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs uppercase font-bold text-yellow-600">Nome Completo</label>
                            <input 
                                type="text" 
                                required
                                value={newUser.name}
                                onChange={e => setNewUser({...newUser, name: e.target.value})}
                                className="w-full bg-black/50 border border-yellow-900/30 rounded p-3 text-white focus:border-yellow-500 outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs uppercase font-bold text-yellow-600">Email</label>
                            <input 
                                type="email" 
                                required
                                value={newUser.email}
                                onChange={e => setNewUser({...newUser, email: e.target.value})}
                                className="w-full bg-black/50 border border-yellow-900/30 rounded p-3 text-white focus:border-yellow-500 outline-none"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs uppercase font-bold text-yellow-600">Senha</label>
                            <input 
                                type="text" 
                                required
                                value={newUser.password}
                                onChange={e => setNewUser({...newUser, password: e.target.value})}
                                className="w-full bg-black/50 border border-yellow-900/30 rounded p-3 text-white focus:border-yellow-500 outline-none"
                            />
                        </div>
                        
                        <GoldButton type="submit" fullWidth>Criar Membro</GoldButton>
                    </form>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
