import { useState } from 'react';
import { AuthLayout } from '../components/AuthLayout';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { User, Mail, Lock, Building } from 'lucide-react';

interface SignupPageProps {
  onSignup: (role: 'doctor' | 'patient') => void;
  onLogin: () => void;
}

export function SignupPage({ onSignup, onLogin }: SignupPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'patient',
    password: '',
    confirmPassword: '',
  });
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup(formData.role as 'doctor' | 'patient');
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <AuthLayout>
      <div className="mb-6">
        <h2 className="text-2xl text-[#1A1A1A] mb-2 font-semibold">Buat Akun Baru</h2>
        <p className="text-sm text-gray-600">Daftar untuk mengakses sistem prediksi kesehatan NLP</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="name">Nama Lengkap</Label>
          <div className="relative mt-1.5">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="name"
              type="text"
              placeholder="Nama Lengkap Anda"
              className="pl-10"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <div className="relative mt-1.5">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="email"
              type="email"
              placeholder="user@example.com"
              className="pl-10"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              required
            />
          </div>
        </div>

        <div>
          <Label className="mb-2 block">Daftar sebagai</Label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input 
                type="radio" 
                name="role" 
                value="patient"
                checked={formData.role === 'patient'}
                onChange={() => updateField('role', 'patient')}
                className="w-4 h-4 text-[#0078B7]"
              />
              Pasien
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input 
                type="radio" 
                name="role" 
                value="doctor"
                checked={formData.role === 'doctor'}
                onChange={() => updateField('role', 'doctor')}
                className="w-4 h-4 text-[#0078B7]"
              />
              Dokter
            </label>
          </div>
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <div className="relative mt-1.5">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              className="pl-10"
              value={formData.password}
              onChange={(e) => updateField('password', e.target.value)}
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
          <div className="relative mt-1.5">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              className="pl-10"
              value={formData.confirmPassword}
              onChange={(e) => updateField('confirmPassword', e.target.value)}
              required
            />
          </div>
        </div>

        <div className="flex items-start gap-2">
          <Checkbox 
            id="terms" 
            checked={agreeToTerms}
            onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
            className="mt-1"
          />
          <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer leading-relaxed">
            Saya setuju dengan{' '}
            <a href="#" className="text-[#0078B7] hover:underline">Syarat & Ketentuan</a>
            {' '}dan{' '}
            <a href="#" className="text-[#0078B7] hover:underline">Kebijakan Privasi</a>
          </label>
        </div>

        <Button 
          type="submit" 
          className="w-full bg-[#0078B7] hover:bg-[#006399] h-11"
          disabled={!agreeToTerms}
        >
          Daftar
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Sudah punya akun?{' '}
          <button
            onClick={onLogin}
            className="text-[#0078B7] hover:underline font-medium"
          >
            Login
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
