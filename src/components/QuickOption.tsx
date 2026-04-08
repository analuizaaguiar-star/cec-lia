import { LucideIcon } from 'lucide-react';

interface QuickOptionProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

export default function QuickOption({ icon: Icon, label, value }: QuickOptionProps) {
  return (
    <button className="bg-surface-container p-4 rounded-xl border border-outline-variant/10 hover:border-secondary/30 transition-all group text-left">
      <Icon className="text-secondary w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
      <div className="text-[10px] font-label text-outline uppercase">{label}</div>
      <div className="text-sm font-bold text-on-background">{value}</div>
    </button>
  );
}
