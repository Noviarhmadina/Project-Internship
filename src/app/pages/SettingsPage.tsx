import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  User,
  Bell,
  Shield,
  CheckCircle2,
  Brain,
  Lock,
} from 'lucide-react';

interface SettingsPageProps {
  userRole?: 'doctor' | 'patient' | null;
}

export function SettingsPage({ userRole }: SettingsPageProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const isDoctor = userRole === 'doctor';

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl text-[#1A1A1A] font-semibold mb-1">Profile & Pengaturan</h2>
        <p className="text-sm text-gray-600">Kelola informasi akun dan preferensi sistem NLP</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-6 bg-white border border-gray-200 p-1">
          <TabsTrigger
            value="profile"
            className="gap-2 data-[state=active]:bg-[#0078B7] data-[state=active]:text-white data-[state=active]:shadow-sm"
          >
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="notifications"
            className="gap-2 data-[state=active]:bg-[#0078B7] data-[state=active]:text-white data-[state=active]:shadow-sm"
          >
            <Bell className="w-4 h-4" />
            Notifikasi
          </TabsTrigger>
          <TabsTrigger
            value="nlp"
            className="gap-2 data-[state=active]:bg-[#0078B7] data-[state=active]:text-white data-[state=active]:shadow-sm"
          >
            <Brain className="w-4 h-4" />
            Preferensi NLP
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="gap-2 data-[state=active]:bg-[#0078B7] data-[state=active]:text-white data-[state=active]:shadow-sm"
          >
            <Shield className="w-4 h-4" />
            Keamanan
          </TabsTrigger>
        </TabsList>

        {/* PROFILE TAB */}
        <TabsContent value="profile">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm">
              <h3 className="text-sm font-semibold mb-4 text-[#1A1A1A]">Informasi Pribadi</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="fullName">Nama Lengkap</Label>
                  <Input
                    id="fullName"
                    defaultValue={isDoctor ? 'Dr. Sarah Anderson' : 'Budi Santoso'}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue={isDoctor ? 'sarah.anderson@humic.ac.id' : 'budi.santoso@email.com'}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Nomor Telepon</Label>
                  <Input id="phone" defaultValue="+62 812-3456-7890" className="mt-1.5" />
                </div>
                {isDoctor && (
                  <div>
                    <Label htmlFor="specialty">Spesialisasi</Label>
                    <Input id="specialty" defaultValue="Penyakit Dalam" className="mt-1.5" />
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm">
              <h3 className="text-sm font-semibold mb-4 text-[#1A1A1A]">Informasi Akun</h3>
              <div className="space-y-4">
                <div>
                  <Label>Role</Label>
                  <div className="mt-1.5">
                    <Badge
                      className={`${
                        isDoctor
                          ? 'bg-[#0078B7]/10 text-[#0078B7]'
                          : 'bg-[#00BFA6]/10 text-[#00BFA6]'
                      } px-3 py-1 text-sm`}
                    >
                      {isDoctor ? 'Dokter' : 'Pasien'}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label htmlFor="institution">Institusi</Label>
                  <Input
                    id="institution"
                    defaultValue="Telkom University - HUMIC"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="joinDate">Bergabung Sejak</Label>
                  <Input id="joinDate" defaultValue="Januari 2026" className="mt-1.5" readOnly />
                </div>
                <div className="pt-2">
                  <div className="flex items-center gap-2 p-3 bg-[#E8F8F5] rounded-lg border border-[#00BFA6]/20">
                    <CheckCircle2 className="w-4 h-4 text-[#00BFA6]" />
                    <p className="text-xs text-gray-700">
                      <strong>Total Prediksi:</strong> 128 prediksi telah dilakukan
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            {saved && (
              <div className="flex items-center gap-2 text-sm text-[#00BFA6]">
                <CheckCircle2 className="w-4 h-4" />
                Perubahan tersimpan!
              </div>
            )}
            <Button onClick={handleSave} className="bg-[#0078B7] hover:bg-[#006399]">
              Simpan Perubahan
            </Button>
          </div>
        </TabsContent>

        {/* NOTIFICATIONS TAB */}
        <TabsContent value="notifications">
          <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-sm font-semibold mb-4 text-[#1A1A1A]">Notifikasi Email</h3>
            <div className="space-y-3">
              {[
                {
                  label: 'Hasil prediksi selesai',
                  description: 'Kirim notifikasi saat model NLP selesai memproses keluhan',
                },
                {
                  label: 'Ringkasan aktivitas mingguan',
                  description: 'Laporan ringkasan prediksi setiap minggu',
                },
                {
                  label: 'Pembaruan model NLP',
                  description: 'Beritahu saat model NLP diperbarui ke versi terbaru',
                },
                ...(isDoctor
                  ? [
                      {
                        label: 'Aktivitas prediksi pasien',
                        description: 'Notifikasi saat pasien melakukan prediksi baru',
                      },
                    ]
                  : []),
              ].map((item, idx) => (
                <div key={idx} className="flex items-start justify-between p-3 bg-[#F7F9FC] rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm font-medium mb-0.5">{item.label}</p>
                    <p className="text-xs text-gray-600">{item.description}</p>
                  </div>
                  <Switch defaultChecked={idx < 2} />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* NLP PREFERENCES TAB */}
        <TabsContent value="nlp">
          <div className="space-y-6">
            <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm">
              <h3 className="text-sm font-semibold mb-4 text-[#1A1A1A]">Preferensi Model NLP</h3>
              <div className="space-y-4">
                {[
                  {
                    icon: Brain,
                    label: 'Tampilkan Confidence Score',
                    description: 'Tampilkan persentase kepercayaan model saat prediksi',
                    color: '#0078B7',
                    enabled: true,
                  },
                  {
                    icon: CheckCircle2,
                    label: 'Simpan Riwayat Otomatis',
                    description: 'Simpan setiap hasil prediksi ke riwayat secara otomatis',
                    color: '#00BFA6',
                    enabled: true,
                  },
                  {
                    icon: Bell,
                    label: 'Notifikasi Confidence Rendah',
                    description: 'Tampilkan peringatan jika confidence score di bawah 70%',
                    color: '#F2994A',
                    enabled: true,
                  },
                  {
                    icon: Brain,
                    label: 'Mode Analisis Mendalam',
                    description: 'Aktifkan analisis gejala lebih detail (membutuhkan lebih banyak waktu)',
                    color: '#6F5AE0',
                    enabled: false,
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 bg-[#F7F9FC] rounded-lg">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${item.color}15` }}
                    >
                      <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-0.5">{item.label}</p>
                      <p className="text-xs text-gray-600">{item.description}</p>
                    </div>
                    <Switch defaultChecked={item.enabled} />
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm">
              <h3 className="text-sm font-semibold mb-4 text-[#1A1A1A]">Konfigurasi Bahasa</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="inputLang">Bahasa Input Keluhan</Label>
                  <Input id="inputLang" defaultValue="Bahasa Indonesia" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="outputLang">Bahasa Output Hasil</Label>
                  <Input id="outputLang" defaultValue="Bahasa Indonesia" className="mt-1.5" />
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* SECURITY TAB */}
        <TabsContent value="security">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm">
              <h3 className="text-sm font-semibold mb-4 text-[#1A1A1A]">Ubah Password</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="currentPassword">Password Saat Ini</Label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input id="currentPassword" type="password" className="pl-10" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="newPassword">Password Baru</Label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input id="newPassword" type="password" className="pl-10" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="confirmNewPassword">Konfirmasi Password Baru</Label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input id="confirmNewPassword" type="password" className="pl-10" />
                  </div>
                </div>
                <Button className="w-full bg-[#0078B7] hover:bg-[#006399]">
                  Perbarui Password
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm">
              <h3 className="text-sm font-semibold mb-4 text-[#1A1A1A]">Autentikasi Dua Faktor</h3>
              <div className="p-4 bg-[#E8F8F5] rounded-lg mb-4 border border-[#00BFA6]/20">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#00BFA6] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium mb-1">2FA aktif</p>
                    <p className="text-xs text-gray-600">
                      Akun Anda dilindungi dengan autentikasi dua faktor
                    </p>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full border-gray-200">
                Kelola Pengaturan 2FA
              </Button>

              <div className="mt-6">
                <h3 className="text-sm font-semibold mb-3 text-[#1A1A1A]">Sesi Aktif</h3>
                <div className="space-y-2">
                  <div className="p-3 bg-[#F7F9FC] rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium">Sesi Saat Ini</p>
                      <Badge className="bg-[#00BFA6]/10 text-[#00BFA6] text-xs">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Aktif
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600">Bandung, Indonesia • Chrome</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}