import React from 'react';

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">¡Dashboard Activo! 🚀</h1>
        <p className="text-gray-600">Si ves esto, el flujo de Login funciona correctamente.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-full"
        >
          Cerrar Sesión (Recargar)
        </button>
      </div>
    </div>
  );
};

export default Dashboard;