import { KPICard } from '../components/KPICard';
import { Card } from '../components/ui/card';
import { Activity, Brain, CheckCircle2, FileText, History } from 'lucide-react';

interface OverviewPageProps {
  userRole: 'doctor' | 'patient' | null;
}

export function OverviewPage({ userRole }: OverviewPageProps) {
  // Dummy NLP Dashboard Stats
  const stats = [
    { label: 'Total Prediksi', value: '128', change: '+12% dari bulan lalu', icon: Brain, color: '#0078B7' },
    { label: 'Prediksi Bulan Ini', value: '27', change: '+5% minggu ini', icon: Activity, color: '#00BFA6' },
    { label: 'Confidence Rata-rata', value: '91%', change: 'Akurasi tinggi', icon: CheckCircle2, color: '#6F5AE0' },
    { label: 'Prediksi Terakhir', value: 'Influenza', change: '2 jam yang lalu', icon: FileText, color: '#F2994A' },
  ];

  const recentActivity = [
    { date: '12 Juni 2026', text: 'Demam tinggi dan batuk...', result: 'Influenza', confidence: '92%' },
    { date: '10 Juni 2026', text: 'Sakit kepala sebelah...', result: 'Migraine', confidence: '87%' },
    { date: '08 Juni 2026', text: 'Nyeri tenggorokan saat...', result: 'ISPA', confidence: '90%' },
    { date: '05 Juni 2026', text: 'Mual dan muntah setelah...', result: 'Dispepsia', confidence: '85%' },
  ];

  return (
    <div className="p-5">
      <div className="mb-6">
        <h2 className="text-2xl text-[#1A1A1A] font-semibold mb-1">
          {userRole === 'doctor' ? 'Dashboard Dokter' : 'Dashboard Pasien'}
        </h2>
        <p className="text-sm text-gray-600">Ringkasan aktivitas prediksi kesehatan NLP</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, i) => (
          <Card key={i} className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                <h3 className="text-2xl font-semibold text-[#1A1A1A] mb-1">{stat.value}</h3>
                <p className="text-xs text-gray-400">{stat.change}</p>
              </div>
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
              >
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5 bg-white border-gray-200 rounded-xl shadow-sm">
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-100">
          <History className="w-5 h-5 text-[#0078B7]" />
          <h3 className="font-medium text-[#1A1A1A]">Ringkasan Aktivitas Terakhir</h3>
        </div>
        
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">{activity.date}</p>
                <p className="text-sm font-medium text-[#1A1A1A]">{activity.text}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-[#0078B7]">{activity.result}</p>
                <p className="text-xs text-gray-500">Confidence: {activity.confidence}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}