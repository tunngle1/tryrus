import React, { useState, useEffect } from 'react';
import { User, UserRole } from './types';
import { db } from './services/db';
import { Login } from './pages/Login';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { TaskList } from './pages/TaskList';
import { Users } from './pages/Users';
import { TaskDetail } from './pages/TaskDetail';
import { Finance } from './pages/Finance';
import { Profile } from './pages/Profile';
import { Chat } from './pages/Chat';

// Simple Router State
type Route = 
  | { name: 'LOGIN' }
  | { name: 'DASHBOARD' }
  | { name: 'TASKS' }
  | { name: 'TASK_DETAIL', params: { id: string } }
  | { name: 'USERS' }
  | { name: 'FINANCE' }
  | { name: 'PROFILE' }
  | { name: 'CHAT' };

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [route, setRoute] = useState<Route>({ name: 'LOGIN' });
  
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Check theme preference on mount
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    const isDark = storedTheme === 'dark' || 
      (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    setIsDarkMode(isDark);
  }, []);

  // Apply theme class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Check session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('staffsync_session');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setRoute({ name: 'DASHBOARD' });
    }
  }, []);

  const handleLogin = (u: User) => {
    localStorage.setItem('staffsync_session', JSON.stringify(u));
    setUser(u);
    setRoute({ name: 'DASHBOARD' });
  };

  const handleUpdateUser = (updatedUser: User) => {
    localStorage.setItem('staffsync_session', JSON.stringify(updatedUser));
    setUser(updatedUser);
  }

  const handleLogout = () => {
    localStorage.removeItem('staffsync_session');
    setUser(null);
    setRoute({ name: 'LOGIN' });
  };

  const navigate = (r: Route) => setRoute(r);

  if (!user || route.name === 'LOGIN') {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout 
      user={user} 
      currentRoute={route.name} 
      onNavigate={navigate} 
      onLogout={handleLogout}
      isDarkMode={isDarkMode}
      toggleTheme={toggleTheme}
    >
      {route.name === 'DASHBOARD' && <Dashboard user={user} onNavigate={navigate} />}
      {route.name === 'TASKS' && <TaskList user={user} onNavigate={navigate} />}
      {route.name === 'TASK_DETAIL' && <TaskDetail user={user} taskId={route.params.id} onBack={() => navigate({ name: 'TASKS' })} />}
      {route.name === 'USERS' && user.role === UserRole.ADMIN && <Users />}
      {route.name === 'FINANCE' && <Finance user={user} />}
      {route.name === 'PROFILE' && <Profile user={user} onUpdateUser={handleUpdateUser} />}
      {route.name === 'CHAT' && <Chat user={user} />}
    </Layout>
  );
}

export default App;