import { useState } from 'react';

export default function AuthForm({ onAuth, message }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = mode === 'signup'
      ? { name, email, password }
      : { email, password };

    onAuth(mode, payload);
  };

  return (
    <div>
      <div className="mb-5 flex rounded-full bg-white/5 p-1 text-sm">
        <button
          type="button"
          onClick={() => setMode('login')}
          className={`flex-1 rounded-full px-4 py-2 transition ${mode === 'login' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300'}`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => setMode('signup')}
          className={`flex-1 rounded-full px-4 py-2 transition ${mode === 'signup' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300'}`}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'signup' && (
          <InputField label="Name" value={name} onChange={setName} placeholder="Your name" />
        )}
        <InputField label="Email" value={email} onChange={setEmail} placeholder="you@example.com" type="email" />
        <InputField label="Password" value={password} onChange={setPassword} placeholder="Your password" type="password" />

        {message && <p className="rounded-xl bg-white/5 px-4 py-3 text-sm text-cyan-200">{message}</p>}

        <button
          type="submit"
          className="w-full rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          {mode === 'signup' ? 'Create account' : 'Login'}
        </button>
      </form>
    </div>
  );
}

function InputField({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-slate-300">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
      />
    </label>
  );
}
