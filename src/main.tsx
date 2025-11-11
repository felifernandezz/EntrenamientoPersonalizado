import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

// 1. ¡Importante! Carga los estilos de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

// 2. Importamos nuestro Proveedor de Tema
import { ThemeProvider } from './context/ThemeContext.tsx';

// 3. Importamos nuestros estilos personalizados (reemplaza el App.css)
import './App.css'; 

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* 4. Envolvemos toda la App con el ThemeProvider */}
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);