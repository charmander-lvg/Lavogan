import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { LogIn, User, Shield } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState<'participant' | 'admin'>('participant');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    // Check if already logged in
    const userRole = localStorage.getItem('userRole');
    if (userRole) {
      navigate(userRole === 'admin' ? '/admin' : '/');
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple view-only authentication
    if (loginType === 'admin') {
      localStorage.setItem('userRole', 'admin');
      localStorage.setItem('userName', 'Admin User');
      navigate('/admin');
    } else {
      localStorage.setItem('userRole', 'participant');
      localStorage.setItem('userName', 'John Doe');
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo */}
        <div className="text-center">
          <div className="w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--primary)' }}>
            <span className="font-bold text-2xl text-white">LH</span>
          </div>
          <h1 className="mb-2" style={{ color: 'var(--text-primary)' }}>LearnHub</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Platform E-Learning dan Sertifikasi</p>
        </div>

        {/* Login Type Selector */}
        <div className="bg-card p-2 rounded-xl border border-border grid grid-cols-2 gap-2">
          <button
            onClick={() => setLoginType('participant')}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-colors ${
              loginType === 'participant' ? '' : 'hover:bg-muted'
            }`}
            style={
              loginType === 'participant'
                ? { backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }
                : { color: 'var(--text-primary)' }
            }
          >
            <User className="w-5 h-5" />
            <span className="font-medium">Peserta</span>
          </button>
          <button
            onClick={() => setLoginType('admin')}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-colors ${
              loginType === 'admin' ? '' : 'hover:bg-muted'
            }`}
            style={
              loginType === 'admin'
                ? { backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }
                : { color: 'var(--text-primary)' }
            }
          >
            <Shield className="w-5 h-5" />
            <span className="font-medium">Admin</span>
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="bg-card p-8 rounded-xl border border-border space-y-6">
          <div>
            <h3 className="mb-1" style={{ color: 'var(--text-primary)' }}>
              Login sebagai {loginType === 'admin' ? 'Admin' : 'Peserta'}
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Masukkan kredensial untuk melanjutkan
            </p>
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={loginType === 'admin' ? 'admin@learnhub.com' : 'john@example.com'}
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors"
            style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
          >
            <LogIn className="w-5 h-5" />
            Login
          </button>

          {/* Demo Credentials */}
          <div className="pt-4 border-t border-border">
            <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Demo Credentials:</p>
            <div className="text-sm space-y-1" style={{ color: 'var(--text-tertiary)' }}>
              {loginType === 'admin' ? (
                <>
                  <p>Email: admin@learnhub.com</p>
                  <p>Password: admin123</p>
                </>
              ) : (
                <>
                  <p>Email: john@example.com</p>
                  <p>Password: peserta123</p>
                </>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
