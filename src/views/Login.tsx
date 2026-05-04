import React from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="bg-blue-600 p-8 text-center">
          <div className="bg-white w-16 h-16 rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-4">
            <span className="text-blue-600 text-3xl font-black">P</span>
          </div>
          <h2 className="text-white text-2xl font-bold">Punto de Venta</h2>
          <p className="text-blue-100 text-sm">Ingresa a tu terminal de cobro</p>
        </div>
        
        <div className="p-8 space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase ml-1 mb-1">Usuario</label>
            <input 
              type="text" 
              className="w-full bg-gray-50 border-0 border-b-2 border-gray-200 focus:border-blue-600 transition-colors p-3 outline-none"
              placeholder="Ej: admin01"
            />
          </div>
          
          <button 
            onClick={onLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg transform active:scale-95 transition-all"
          >
            INICIAR SESIÓN
          </button>
          
          <p className="text-center text-gray-400 text-xs">
            Versión 1.0 - Panel de Control
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;