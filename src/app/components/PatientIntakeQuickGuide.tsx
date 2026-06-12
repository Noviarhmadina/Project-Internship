import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Upload, Sparkles, Eye, CheckCircle2, FileText, Camera, Shield, Heart } from 'lucide-react';

export function PatientIntakeQuickGuide() {
  return (
    <Card className="p-4 bg-gradient-to-br from-[#0078B7]/5 to-[#00BFA6]/5">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-white rounded-lg shadow-sm">
          <Sparkles className="w-6 h-6 text-[#0078B7]" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm mb-2">AI-Powered Patient Intake - Quick Guide</h3>
          
          <div className="space-y-3 text-xs">
            {/* Step 1 */}
            <div className="flex items-start gap-2">
              <Badge variant="outline" className="bg-[#0078B7] text-white shrink-0">1</Badge>
              <div>
                <p className="text-gray-900 mb-1">Upload Documents</p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 text-gray-600">
                    <Shield className="w-3 h-3" />
                    Insurance Card
                  </span>
                  <span className="inline-flex items-center gap-1 text-gray-600">
                    <Camera className="w-3 h-3" />
                    ID Card
                  </span>
                  <span className="inline-flex items-center gap-1 text-gray-600">
                    <FileText className="w-3 h-3" />
                    Medical Records
                  </span>
                  <span className="inline-flex items-center gap-1 text-gray-600">
                    <Heart className="w-3 h-3" />
                    Referral Letter
                  </span>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-2">
              <Badge variant="outline" className="bg-[#00BFA6] text-white shrink-0">2</Badge>
              <div>
                <p className="text-gray-900 mb-1">Click "Extract with AI"</p>
                <p className="text-gray-600">AI processes documents in 20-30 seconds</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-2">
              <Badge variant="outline" className="bg-[#00BFA6] text-white shrink-0">3</Badge>
              <div>
                <p className="text-gray-900 mb-1">Review Extracted Data</p>
                <div className="space-y-1 text-gray-600">
                  <p>• <span className="text-[#00BFA6]">Green (95%+)</span> = High confidence, quick verify</p>
                  <p>• <span className="text-yellow-600">Yellow (85-94%)</span> = Medium, review carefully</p>
                  <p>• <span className="text-orange-600">Orange (<85%)</span> = Low, needs attention</p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex items-start gap-2">
              <Badge variant="outline" className="bg-[#0078B7] text-white shrink-0">4</Badge>
              <div>
                <p className="text-gray-900 mb-1">Verify & Submit</p>
                <p className="text-gray-600">Click verify on each field, edit if needed, then submit</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-3 pt-3 border-t flex items-center justify-between text-xs">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-gray-500">Time Saved:</span>
                <span className="ml-1 text-[#00BFA6]">70%+</span>
              </div>
              <div>
                <span className="text-gray-500">Accuracy:</span>
                <span className="ml-1 text-[#00BFA6]">95%+</span>
              </div>
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              HIPAA Compliant
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}
