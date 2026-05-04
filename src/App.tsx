import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Tag, 
  MoreHorizontal, 
  Scan, 
  Package, 
  LogOut, 
  Printer 
} from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('inicio');

  // Función de validación simple
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (user.trim() !== '' && password.trim() !== '') {
      setIsLoggedIn(true);
    } else {
      alert('Por favor, ingresa un usuario y contraseña.');
    }
  };

  // 1. VISTA DE LOGIN
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center p-6">
        <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-blue-600 p-12 text-center">
            <div className="bg-white w-20 h-20 rounded-[24px] mx-auto flex items-center justify-center shadow-lg mb-6">
              <span className="text-blue-600 text-4xl font-black italic">P</span>
            </div>
            <h1 className="text-white text-3xl font-bold tracking-tight">Punto de Venta</h1>
            <p className="text-blue-100 mt-2 font-medium opacity-90">Bienvenido de nuevo</p>
          </div>
          
          <form onSubmit={handleLogin} className="p-10 space-y-6">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase ml-2">Usuario</label>
              <input 
                type="text" 
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="w-full mt-1 p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none" 
                placeholder="Ingresa tu usuario"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase ml-2">Contraseña</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white transition-all outline-none" 
                placeholder="••••••••"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-5 rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-95"
            >
              INICIAR SESIÓN
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. VISTA PRINCIPAL (DASHBOARD)
  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col pb-24 md:pb-0 md:pl-0">
      
      {/* Header Superior */}
      <header className="bg-white p-5 flex justify-between items-center sticky top-0 z-10 border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 h-10 w-10 rounded-xl flex items-center justify-center text-white font-black">P</div>
          <h2 className="font-bold text-gray-800 text-xl capitalize">{activeTab}</h2>
        </div>
        <button 
          onClick={() => setIsLoggedIn(false)}
          className="bg-red-50 text-red-500 p-2 rounded-xl"
        >
          <LogOut size={22} />
        </button>
      </header>

      {/* Contenido Dinámico según Tab */}
      <main className="p-6 max-w-5xl mx-auto w-full">
        {activeTab === 'inicio' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-[32px] text-white shadow-lg">
              <h1 className="text-2xl font-bold">¡Hola, {user}!</h1>
              <p className="opacity-80 mt-1 font-medium">¿Qué vamos a vender hoy?</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex flex-col items-center hover:bg-blue-50 transition-colors">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl mb-3"><Scan size={28}/></div>
                <span className="font-bold text-gray-700">Venta Rápida</span>
              </button>
              <button className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex flex-col items-center hover:bg-green-50 transition-colors">
                <div className="bg-green-100 text-green-600 p-4 rounded-2xl mb-3"><Package size={28}/></div>
                <span className="font-bold text-gray-700">Inventario</span>
              </button>
            </div>
          </div>
        )}

        {activeTab !== 'inicio' && (
          <div className="text-center py-20 bg-white rounded-[32px] border border-dashed border-gray-300">
            <p className="text-gray-400 font-medium italic text-lg">Sección de {activeTab} en desarrollo...</p>
          </div>
        )}
      </main>

      {/* NAVEGACIÓN INFERIOR (Estilo App Movil) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center z-20 md:max-w-md md:mx-auto md:mb-6 md:rounded-[24px] md:shadow-2xl">
        <NavButton 
          icon={<LayoutDashboard size={24}/>} 
          label="Inicio" 
          active={activeTab === 'inicio'} 
          onClick={() => setActiveTab('inicio')}
        />
        <NavButton 
          icon={<Settings size={24}/>} 
          label="Gestión" 
          active={activeTab === 'gestion'} 
          onClick={() => setActiveTab('gestion')}
        />
        <NavButton 
          icon={<Tag size={24}/>} 
          label="Promo" 
          active={activeTab === 'promociones'} 
          onClick={() => setActiveTab('promociones')}
        />
        <NavButton 
          icon={<MoreHorizontal size={24}/>} 
          label="Más" 
          active={activeTab === 'mas'} 
          onClick={() => setActiveTab('mas')}
        />
      </nav>
    </div>
  );
}

// Sub-componente para los botones del menú inferior
function NavButton({ icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: any }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-blue-600 scale-110' : 'text-gray-400'}`}
    >
      {icon}
      <span className={`text-[10px] font-bold uppercase tracking-wider ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
    </button>
  );
}