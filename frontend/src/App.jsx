import React from 'react';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import ChatBot from './components/ChatBot';
import './styles/main.css';

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      <ChatBot />
    </AuthProvider>
  );
}

export default App;
