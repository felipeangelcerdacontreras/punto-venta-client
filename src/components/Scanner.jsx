import { useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

const Scanner = ({ onScanSuccess }) => {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner('reader', {
      fps: 10,
      qrbox: { width: 250, height: 250 },
    });

    scanner.render(onScanSuccess, (error) => {
      // Ignoramos errores de escaneo continuo para no saturar la consola
    });

    return () => scanner.clear();
  }, [onScanSuccess]);

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white rounded-xl shadow-md">
      <h2 className="text-lg font-bold mb-4 text-center">Escanear Producto</h2>
      <div id="reader" className="overflow-hidden rounded-lg"></div>
    </div>
  );
};

export default Scanner;