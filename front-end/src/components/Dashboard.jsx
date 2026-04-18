export default function Dashboard({ user, token, onLogout, message }) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Dashboard</p>
        <h2 className="mt-2 text-2xl font-semibold">Welcome, {user.name}</h2>
        <p className="mt-1 text-sm text-slate-400">You are signed in with JWT authentication.</p>
      </div>

      <Card title="User Info" value={user.email} />
      <Card title="Token" value={token.slice(0, 20) + '...'} />

      {message && <p className="rounded-xl bg-white/5 px-4 py-3 text-sm text-cyan-200">{message}</p>}

      <button
        type="button"
        onClick={onLogout}
        className="w-full rounded-xl border border-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/5"
      >
        Logout
      </button>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-1 break-all font-medium text-white">{value}</p>
    </div>
  );
}
