import { Upload, Scan, Brain, Activity, CheckCircle2, FileText, Shield, Sparkles } from 'lucide-react';

export function AIExtractionFlowDiagram() {
  const stages = [
    {
      icon: Upload,
      title: 'Upload',
      description: 'Documents uploaded to secure HIPAA-compliant storage',
      color: '#0078B7',
    },
    {
      icon: Scan,
      title: 'OCR',
      description: 'Optical Character Recognition extracts all text',
      color: '#0078B7',
    },
    {
      icon: Brain,
      title: 'AI Extract',
      description: 'AI identifies medical entities and patient data',
      color: '#00BFA6',
    },
    {
      icon: Activity,
      title: 'Map Fields',
      description: 'Data mapped to patient intake form fields',
      color: '#00BFA6',
    },
    {
      icon: CheckCircle2,
      title: 'Validate',
      description: 'Cross-reference and assign confidence scores',
      color: '#00BFA6',
    },
  ];

  return (
    <div className="p-4 bg-white rounded-lg border">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-[#0078B7]" />
        <h3 className="text-sm">AI Extraction Pipeline</h3>
      </div>
      
      <div className="flex items-center justify-between">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <div key={idx} className="flex items-center flex-1">
              <div className="flex flex-col items-center text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-2"
                  style={{ backgroundColor: `${stage.color}15`, border: `2px solid ${stage.color}` }}
                >
                  <Icon className="w-5 h-5" style={{ color: stage.color }} />
                </div>
                <p className="text-xs mb-1">{stage.title}</p>
                <p className="text-xs text-gray-500 max-w-[100px] leading-tight">
                  {stage.description}
                </p>
              </div>
              {idx < stages.length - 1 && (
                <div className="flex-1 h-0.5 bg-gray-200 mx-2 mt-[-40px]" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-3 bg-[#F7F9FC] rounded">
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="flex items-start gap-2">
            <FileText className="w-4 h-4 text-[#0078B7] mt-0.5" />
            <div>
              <p className="text-gray-900">Supported Documents</p>
              <p className="text-gray-500">Insurance cards, ID cards, medical records, referral letters</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Shield className="w-4 h-4 text-[#00BFA6] mt-0.5" />
            <div>
              <p className="text-gray-900">Security</p>
              <p className="text-gray-500">HIPAA compliant, encrypted, audit logged</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-[#0078B7] mt-0.5" />
            <div>
              <p className="text-gray-900">Accuracy</p>
              <p className="text-gray-500">95%+ accuracy with confidence scoring</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
