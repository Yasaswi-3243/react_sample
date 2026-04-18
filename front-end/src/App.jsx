import { useState } from 'react';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';

const API_URL = 'http://localhost:4000';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));
  const [message, setMessage] = useState('');

  const handleAuth = async (mode, formData) => {
    setMessage('');

    const response = await fetch(`${API_URL}/api/auth/${mode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      setMessage(data.message || 'Something went wrong');
      return;
    }

    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      setMessage('You are signed in.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
    setMessage('Logged out.');
  };

  if (token && user) {
    return (
      <main className="min-h-screen p-4 text-slate-100">
        <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-5xl items-center justify-center">
          <div className="w-full rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur md:p-10">
            <Dashboard user={user} token={token} onLogout={handleLogout} message={message} />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 text-slate-100">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-5xl items-center justify-center">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur md:p-10">
          <section className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Simple React + JWT</p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">Login or sign up first.</h1>
            <p className="text-slate-300">
              After sign in, you will be taken to the app screen that shows the remaining content.
            </p>
          </section>

          <section className="mt-6 rounded-2xl bg-slate-950/70 p-5 ring-1 ring-white/10">
            <AuthForm onAuth={handleAuth} message={message} />
          </section>
        </div>
      </div>
    </main>
  );
}
