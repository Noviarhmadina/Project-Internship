import { Bell, Search } from 'lucide-react';
import { Input } from './ui/input';

interface DashboardHeaderProps {
  userRole?: 'doctor' | 'patient' | null;
  userName?: string;
}

export function DashboardHeader({ userRole, userName }: DashboardHeaderProps) {
  const initials = userName
    ? userName.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : userRole === 'doctor' ? 'DR' : 'PS';

  const displayName = userName || (userRole === 'doctor' ? 'Dr. User' : 'Pasien');
  const roleLabel = userRole === 'doctor' ? 'Dokter' : 'Pasien';

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="px-5 py-3">
        {/* Title Section */}
        <div className="mb-3">
          <h1 className="text-xl text-[#1A1A1A] tracking-tight">HUMIC NLP Health Prediction</h1>
          <p className="text-xs text-gray-600 mt-0.5">
            Sistem Prediksi Kesehatan Berbasis Natural Language Processing
          </p>
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <Input
              placeholder="Cari riwayat prediksi..."
              className="pl-8 bg-[#F7F9FC] border-gray-200 h-9 text-sm"
            />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* System Status */}
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#E8F8F5] rounded-lg border border-[#00BFA6]/20">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00BFA6]"></div>
              <span className="text-xs text-[#00BFA6]">NLP Active</span>
            </div>

            {/* Notification */}
            <button className="relative p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-4 h-4 text-gray-600" />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#EB5757] rounded-full"></span>
            </button>

            {/* User Info */}
            <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-[#6F5AE0] flex items-center justify-center">
                <span className="text-white text-xs font-semibold">{initials}</span>
              </div>
              <div>
                <p className="text-xs font-medium">{displayName}</p>
                <p className="text-xs text-gray-500">{roleLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}