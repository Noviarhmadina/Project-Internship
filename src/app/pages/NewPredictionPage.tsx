import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { AlertCircle, Brain, CheckCircle2 } from 'lucide-react';

export function NewPredictionPage() {
  const [complaint, setComplaint] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ disease: string; confidence: number; summary: string } | null>(null);

  const handlePredict = () => {
    if (!complaint.trim()) {
      setError('Keluhan kesehatan wajib diisi.');
      setResult(null);
      return;
    }
    
    setError('');
    setLoading(true);
    
    // Simulate NLP Prediction API
    setTimeout(() => {
      setResult({
        disease: 'Influenza',
        confidence: 92,
        summary: 'Berdasarkan teks yang dimasukkan, gejala paling mendekati kategori Influenza.',
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="p-5 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl text-[#1A1A1A] font-semibold mb-1">Prediksi Baru</h2>
        <p className="text-sm text-gray-600">Sistem Analisis Keluhan Kesehatan berbasis NLP</p>
      </div>

      <Card className="p-6 bg-white border-gray-200 rounded-xl shadow-sm mb-6">
        <div className="mb-4">
          <Label htmlFor="complaint" className="text-base font-medium mb-2 block">
            Masukkan Keluhan Kesehatan
          </Label>
          <textarea
            id="complaint"
            value={complaint}
            onChange={(e) => {
              setComplaint(e.target.value);
              if (error) setError('');
            }}
            placeholder="Contoh: Saya mengalami demam, batuk, dan sakit tenggorokan selama 3 hari."
            className="w-full min-h-[150px] p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0078B7] focus:border-transparent resize-y text-sm"
          />
          {error && (
            <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <Button 
            onClick={handlePredict} 
            disabled={loading}
            className="bg-[#0078B7] hover:bg-[#006399] h-11 px-8"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Brain className="w-4 h-4 animate-pulse" />
                Memproses NLP...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Brain className="w-4 h-4" />
                Prediksi
              </span>
            )}
          </Button>
        </div>
      </Card>

      {result && (
        <Card className="p-6 bg-[#F8FAFC] border-[#E2E8F0] rounded-xl shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4 border-b border-gray-200 pb-3">Hasil Prediksi NLP</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
              <p className="text-sm text-gray-500 mb-1">Hasil Prediksi</p>
              <h4 className="text-3xl font-bold text-[#0078B7] mb-2">{result.disease}</h4>
            </div>

            <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
              <p className="text-sm text-gray-500 mb-1">Confidence Score</p>
              <div className="flex items-baseline gap-1">
                <h4 className="text-3xl font-bold text-[#00BFA6]">{result.confidence}</h4>
                <span className="text-xl text-[#00BFA6]">%</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full mt-4 overflow-hidden">
                <div 
                  className="h-full bg-[#00BFA6] rounded-full transition-all duration-1000"
                  style={{ width: `${result.confidence}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#6F5AE0] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Ringkasan Analisis</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {result.summary}
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
