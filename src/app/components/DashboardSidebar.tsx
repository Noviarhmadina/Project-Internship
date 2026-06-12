import { 
  LayoutDashboard,
  PlusSquare,
  History,
  User,
  LogOut,
  FileSearch
} from 'lucide-react';

interface DashboardSidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  userRole: 'doctor' | 'patient' | null;
  onLogout?: () => void;
}

export function DashboardSidebar({ currentPage, onNavigate, userRole, onLogout }: DashboardSidebarProps) {
  const patientNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'overview' },
    { icon: PlusSquare, label: 'Prediksi Baru', id: 'new-prediction' },
    { icon: History, label: 'Riwayat Prediksi', id: 'history' },
    { icon: User, label: 'Profile', id: 'settings' },
  ];

  const doctorNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard Dokter', id: 'overview' },
    { icon: History, label: 'Riwayat Prediksi Pasien', id: 'history' },
    { icon: FileSearch, label: 'Detail Prediksi', id: 'history' }, // routes to history for now
    { icon: User, label: 'Profile', id: 'settings' },
  ];

  const navItems = userRole === 'doctor' ? doctorNavItems : patientNavItems;

  return (
    <div className="w-56 h-screen bg-[#0A3D62] text-white flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="p-4 border-b border-white/10">
        <h1 className="text-lg tracking-tight font-semibold">
          <span className="opacity-90">HUMIC</span>
        </h1>
        <p className="text-xs text-white/60 mt-0.5">NLP Health Prediction System</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors text-left group ${
              currentPage === item.id ? 'bg-white/10' : 'hover:bg-white/10'
            }`}
          >
            <item.icon className={`w-4 h-4 ${
              currentPage === item.id ? 'text-white' : 'text-white/80 group-hover:text-white'
            }`} />
            <span className="flex-1 text-sm">{item.label}</span>
          </button>
        ))}
        
        {/* Divider */}
        <div className="pt-3 mt-2 border-t border-white/10">
          {/* Logout Button */}
          <button
            onClick={() => onLogout ? onLogout() : window.location.reload()}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors text-left group hover:bg-red-500/10 text-red-300 hover:text-red-200"
          >
            <LogOut className="w-4 h-4" />
            <span className="flex-1 text-sm">Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
