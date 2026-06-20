import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = ({ username, setUsername, password, setPassword, onSubmit, error }) => (
  <form onSubmit={onSubmit} className="glass-effect rounded-2xl p-8 flex flex-col gap-5 border border-white/5">
    {error && <div className="text-red-400 text-xs font-medium text-center">{error}</div>}
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium text-gray-400 uppercase">Username</label>
      <input type="text" value={username} onChange={e => setUsername(e.target.value)} required
        className="w-full bg-zinc-950/60 border border-white/5 focus:border-emerald-500/30 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none transition-all" />
    </div>
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium text-gray-400 uppercase">Password</label>
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
        className="w-full bg-zinc-950/60 border border-white/5 focus:border-emerald-500/30 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none transition-all" />
    </div>
    <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-medium py-3 rounded-xl transition-all cursor-pointer mt-2 text-sm shadow-md shadow-emerald-500/10">
      Sign In
    </button>
  </form>
);

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(data => {
        localStorage.setItem('adminToken', data.token);
        navigate('/dashboard');
      })
      .catch(() => setError('Invalid username or password'));
  };

  return (
    <div className="max-w-md mx-auto py-12 flex flex-col gap-8">
      <h1 className="text-3xl font-normal text-white text-center">
        Admin <span className="text-emerald-500">Login</span>
      </h1>
      <LoginForm 
        username={username} 
        setUsername={setUsername} 
        password={password} 
        setPassword={setPassword} 
        onSubmit={handleLogin} 
        error={error} 
      />
    </div>
  );
};

export default Login;
