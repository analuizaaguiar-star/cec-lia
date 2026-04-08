import { Rocket } from 'lucide-react';

interface SpecCardProps {
  roi: string;
  latency: string;
  efficiency: string;
}

export default function SpecCard({ roi, latency, efficiency }: SpecCardProps) {
  return (
    <div className="bg-surface-container-highest p-6 rounded-xl border border-primary/10 flex flex-col justify-between">
      <div>
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <Rocket className="text-primary w-6 h-6" />
        </div>
        <div className="text-xs font-label text-on-secondary-container uppercase tracking-widest mb-1">Estimated ROI</div>
        <div className="text-4xl font-headline font-bold text-white">{roi}</div>
      </div>
      
      <div className="space-y-3 mt-6">
        <div className="flex items-center justify-between text-xs font-label">
          <span className="text-outline">Latency</span>
          <span className="text-white">{latency}</span>
        </div>
        <div className="w-full h-1 bg-background rounded-full overflow-hidden">
          <div className="h-full bg-primary w-[92%]"></div>
        </div>
        <div className="flex items-center justify-between text-xs font-label">
          <span className="text-outline">Efficiency</span>
          <span className="text-white">{efficiency}</span>
        </div>
      </div>
    </div>
  );
}
