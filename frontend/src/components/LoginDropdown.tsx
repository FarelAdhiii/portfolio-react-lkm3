import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';

interface LoginDropdownProps {
  onOpenDashboard: () => void;
  isDashboardOpen: boolean;
}

export const LoginDropdown = ({
  onOpenDashboard,
  isDashboardOpen,
}: LoginDropdownProps) => {
  const { user, login, logout } = useAuth();
  const [open, setOpen] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      setOpen(false);
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login gagal');
    }
  };

  return (
    <div className="auth-dropdown">
      {user ? (
        <div className="auth-actions">
          <button
            type="button"
            onClick={onOpenDashboard}
            className="btn-primary"
          >
            {isDashboardOpen ? '← Kembali ke Portofolio' : `Dashboard (${user.name})`}
          </button>
          <button type="button" onClick={logout} className="btn-secondary">
            Logout
          </button>
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setOpen((prev: boolean) => !prev)}
            className="btn-secondary"
          >
            Admin Login ▾
          </button>
          {open && (
            <form onSubmit={handleSubmit} className="auth-menu">
              <strong className="auth-menu-title">Login Admin</strong>
              {error && <span className="auth-menu-error">{error}</span>}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={handleEmailChange}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={handlePasswordChange}
                required
              />
              <button type="submit" className="btn-primary">
                Masuk
              </button>
            </form>
          )}
        </>
      )}
    </div>
  );
};