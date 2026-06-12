import { LucideIcon } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color?: string;
  onClick?: () => void;
}

export function FeatureCard({ 
  title, 
  description, 
  icon: Icon, 
  color = '#0078B7',
  onClick 
}: FeatureCardProps) {
  return (
    <Card className="p-3 bg-white border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all hover:border-gray-300 cursor-pointer group">
      <div className="flex items-start gap-3">
        <div 
          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[#1A1A1A] mb-0.5 text-sm">{title}</h3>
          <p className="text-xs text-gray-600">{description}</p>
        </div>
      </div>
    </Card>
  );
}
