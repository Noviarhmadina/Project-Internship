import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  History,
  FileSearch,
  ChevronRight,
  X,
  Brain,
  CheckCircle2,
  Calendar,
  ClipboardList,
} from 'lucide-react';

interface PredictionRecord {
  id: number;
  date: string;
  complaint: string;
  result: string;
  confidence: number;
  summary: string;
}

interface PredictionHistoryPageProps {
  userRole: 'doctor' | 'patient' | null;
}

const dummyHistory: PredictionRecord[] = [
  {
    id: 1,
    date: '12 Juni 2026',
    complaint: 'Saya mengalami demam tinggi, batuk kering, dan badan terasa lemas sejak 3 hari yang lalu.',
    result: 'Influenza',
    confidence: 92,
    summary: 'Berdasarkan teks yang dimasukkan, gejala paling mendekati kategori Influenza. Disarankan untuk beristirahat dan mengonsumsi banyak cairan.',
  },
  {
    id: 2,
    date: '10 Juni 2026',
    complaint: 'Kepala sebelah kiri terasa berdenyut sangat kencang, mual, dan sensitif terhadap cahaya.',
    result: 'Migraine',
    confidence: 87,
    summary: 'Gejala yang dijelaskan sangat konsisten dengan pola serangan Migraine unilateral. Hindari pemicu seperti cahaya terang dan kebisingan.',
  },
  {
    id: 3,
    date: '08 Juni 2026',
    complaint: 'Tenggorokan terasa sakit dan perih saat menelan, suara serak, dan hidung tersumbat.',
    result: 'ISPA',
    confidence: 90,
    summary: 'Gejala menunjukkan Infeksi Saluran Pernapasan Atas (ISPA). Gunakan obat pereda nyeri dan berkumur dengan air garam hangat.',
  },
];

const confidenceColor = (score: number) => {
  if (score >= 90) return { text: '#00BFA6', bg: 'bg-[#00BFA6]/10' };
  if (score >= 80) return { text: '#0078B7', bg: 'bg-[#0078B7]/10' };
  return { text: '#F2994A', bg: 'bg-[#F2994A]/10' };
};

export function PredictionHistoryPage({ userRole }: PredictionHistoryPageProps) {
  const [selectedRecord, setSelectedRecord] = useState<PredictionRecord | null>(null);

  const isEmpty = dummyHistory.length === 0;

  return (
    <div className="p-5 max-w-5xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl text-[#1A1A1A] font-semibold mb-1">
          {userRole === 'doctor' ? 'Riwayat Prediksi Pasien' : 'Riwayat Prediksi'}
        </h2>
        <p className="text-sm text-gray-600">
          {userRole === 'doctor'
            ? 'Seluruh riwayat prediksi kesehatan pasien yang terdaftar'
            : 'Riwayat prediksi kesehatan NLP Anda'}
        </p>
      </div>

      {isEmpty ? (
        /* Empty State */
        <Card className="p-12 bg-white border-gray-200 rounded-xl shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#0078B7]/10 flex items-center justify-center mb-4">
            <History className="w-8 h-8 text-[#0078B7]" />
          </div>
          <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">Belum ada riwayat prediksi.</h3>
          <p className="text-sm text-gray-500 max-w-xs">
            Silakan lakukan prediksi terlebih dahulu.
          </p>
        </Card>
      ) : (
        /* History Table */
        <Card className="bg-white border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
            <History className="w-5 h-5 text-[#0078B7]" />
            <h3 className="font-medium text-[#1A1A1A]">
              Semua Riwayat ({dummyHistory.length} prediksi)
            </h3>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-3 px-5 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
            <div className="col-span-2">Tanggal</div>
            <div className="col-span-5">Keluhan</div>
            <div className="col-span-2">Hasil Prediksi</div>
            <div className="col-span-2">Confidence</div>
            <div className="col-span-1"></div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-gray-100">
            {dummyHistory.map((record) => {
              const colorSet = confidenceColor(record.confidence);
              return (
                <div
                  key={record.id}
                  className="grid grid-cols-12 gap-3 px-5 py-4 items-center hover:bg-gray-50 transition-colors cursor-pointer group"
                  onClick={() => setSelectedRecord(record)}
                >
                  <div className="col-span-2">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Calendar className="w-3.5 h-3.5" />
                      {record.date}
                    </div>
                  </div>
                  <div className="col-span-5">
                    <p className="text-sm text-[#1A1A1A] line-clamp-2 leading-snug">
                      {record.complaint}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-sm font-semibold text-[#0078B7]">{record.result}</span>
                  </div>
                  <div className="col-span-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${record.confidence}%`, backgroundColor: colorSet.text }}
                        />
                      </div>
                      <Badge
                        className={`${colorSet.bg} text-xs font-semibold`}
                        style={{ color: colorSet.text }}
                      >
                        {record.confidence}%
                      </Badge>
                    </div>
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#0078B7] transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Detail Modal */}
      {selectedRecord && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <FileSearch className="w-5 h-5 text-[#0078B7]" />
                <h3 className="font-semibold text-[#1A1A1A]">Detail Prediksi</h3>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-5 space-y-5">
              {/* Date */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar className="w-4 h-4" />
                <span>Tanggal Prediksi: <strong className="text-[#1A1A1A]">{selectedRecord.date}</strong></span>
              </div>

              {/* Input Teks Asli */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <ClipboardList className="w-4 h-4 text-[#6F5AE0]" />
                  <p className="text-sm font-semibold text-gray-700">Input Teks Asli</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-sm text-gray-700 leading-relaxed">
                  {selectedRecord.complaint}
                </div>
              </div>

              {/* Result + Confidence */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#F2F8FF] rounded-xl border border-[#0078B7]/10 text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-2">
                    <Brain className="w-4 h-4 text-[#0078B7]" />
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Hasil Prediksi</p>
                  </div>
                  <p className="text-2xl font-bold text-[#0078B7]">{selectedRecord.result}</p>
                </div>
                <div className="p-4 bg-[#E8FBF8] rounded-xl border border-[#00BFA6]/10 text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00BFA6]" />
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Confidence</p>
                  </div>
                  <p className="text-2xl font-bold text-[#00BFA6]">{selectedRecord.confidence}%</p>
                  <div className="w-full bg-white/70 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full bg-[#00BFA6] rounded-full"
                      style={{ width: `${selectedRecord.confidence}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Ringkasan Analisis */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6F5AE0]" />
                  <p className="text-sm font-semibold text-gray-700">Ringkasan Analisis</p>
                </div>
                <div className="p-4 bg-[#F5F3FF] rounded-xl border border-[#6F5AE0]/10 text-sm text-gray-700 leading-relaxed">
                  {selectedRecord.summary}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
              <Button
                onClick={() => setSelectedRecord(null)}
                className="bg-[#0078B7] hover:bg-[#006399] h-9 px-6"
              >
                Tutup
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
