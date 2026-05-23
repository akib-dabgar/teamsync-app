import { useState, useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ChatPage from './pages/ChatPage';
import { connectSocket } from './services/socket';

export default function App() {
  const [isLogin, setIsLogin] = useState(true);
  const { user, token, fetchMe } = useAuthStore();

  useEffect(() => {
    if (token && !user) {
      fetchMe();
      connectSocket(token);
    }
  }, [token]);

  if (token && user) return <ChatPage />;

  return isLogin
    ? <LoginPage onSwitch={() => setIsLogin(false)} />
    : <RegisterPage onSwitch={() => setIsLogin(true)} />;
}
