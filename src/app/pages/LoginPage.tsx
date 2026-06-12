import { useState } from 'react';
import { AuthLayout } from '../components/AuthLayout';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Mail, Lock, Zap, User, Stethoscope } from 'lucide-react';

interface LoginPageProps {
  onLogin: (role: 'doctor' | 'patient') => void;
  onSignup: () => void;
}

// Demo accounts
const DEMO_ACCOUNTS = [
  {
    role: 'patient' as const,
    email: 'pasien@humic.id',
    password: 'humic2026',
    label: 'Login sebagai Pasien',
    icon: User,
    color: '#00BFA6',
    bg: 'bg-[#E8FBF8]',
    border: 'border-[#00BFA6]/30',
    hoverBg: 'hover:bg-[#00BFA6]',
    badge: 'Pasien',
  },
  {
    role: 'doctor' as const,
    email: 'dokter@humic.id',
    password: 'humic2026',
    label: 'Login sebagai Dokter',
    icon: Stethoscope,
    color: '#0078B7',
    bg: 'bg-[#F0F7FF]',
    border: 'border-[#0078B7]/30',
    hoverBg: 'hover:bg-[#0078B7]',
    badge: 'Dokter',
  },
];

export function LoginPage({ onLogin, onSignup }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'doctor' | 'patient'>('patient');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check demo accounts
    const matchedDemo = DEMO_ACCOUNTS.find(
      (acc) => acc.email === email && acc.password === password
    );

    if (matchedDemo) {
      onLogin(matchedDemo.role);
      return;
    }

    // Allow any email+password (for demo mode, just use the selected role)
    if (email && password) {
      onLogin(role);
    } else {
      setError('Email dan password wajib diisi.');
    }
  };

  const handleQuickLogin = (acc: typeof DEMO_ACCOUNTS[0]) => {
    onLogin(acc.role);
  };

  return (
    <AuthLayout>
      <div className="mb-5">
        <h2 className="text-2xl text-[#1A1A1A] mb-1 font-bold">Selamat Datang</h2>
        <p className="text-sm text-gray-500">
          Login untuk mengakses sistem prediksi kesehatan berbasis NLP
        </p>
      </div>

      {/* Quick Login Demo Cards */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-3.5 h-3.5 text-[#F2994A]" />
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Demo Akun — Klik langsung masuk
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.role}
              type="button"
              onClick={() => handleQuickLogin(acc)}
              className={`group flex flex-col items-start p-3 rounded-xl border-2 ${acc.bg} ${acc.border} transition-all duration-200 hover:shadow-md hover:scale-[1.02] hover:border-opacity-60 text-left`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${acc.color}20` }}
                >
                  <acc.icon className="w-4 h-4" style={{ color: acc.color }} />
                </div>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `${acc.color}15`, color: acc.color }}
                >
                  {acc.badge}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#1A1A1A] mb-0.5">{acc.email}</p>
              <p className="text-xs text-gray-400">Password: {acc.password}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-white px-3 text-gray-400 font-medium">atau login manual</span>
        </div>
      </div>

      {/* Manual Login Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <Label htmlFor="email" className="text-sm">Email</Label>
          <div className="relative mt-1">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="email"
              type="email"
              placeholder="email@contoh.com"
              className="pl-10 h-10"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="password" className="text-sm">Password</Label>
          <div className="relative mt-1">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              className="pl-10 h-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div>
          <Label className="text-sm mb-2 block">Login sebagai</Label>
          <div className="flex gap-3">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="role"
                value="patient"
                checked={role === 'patient'}
                onChange={() => setRole('patient')}
                className="w-4 h-4 text-[#0078B7]"
              />
              Pasien
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="role"
                value="doctor"
                checked={role === 'doctor'}
                onChange={() => setRole('doctor')}
                className="w-4 h-4 text-[#0078B7]"
              />
              Dokter
            </label>
          </div>
        </div>

        {error && (
          <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
        )}

        <Button type="submit" className="w-full bg-[#0078B7] hover:bg-[#006399] h-11 text-sm font-semibold mt-1">
          Login
        </Button>
      </form>

      <div className="mt-4 text-center">
        <p className="text-sm text-gray-500">
          Belum punya akun?{' '}
          <button
            onClick={onSignup}
            className="text-[#0078B7] hover:underline font-semibold"
          >
            Daftar sekarang
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}