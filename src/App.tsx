import React, { useState } from 'react';
import { User } from './types';
import { userCredentials } from './data/mockData';
import DashboardLayout from './components/layout/DashboardLayout';
import LoginPage from './components/LoginPage';

const App = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      {user ? <DashboardLayout user={user} onLogout={handleLogout} /> : <LoginPage onLogin={handleLogin} />}
    </>
  );
};

export default App;
