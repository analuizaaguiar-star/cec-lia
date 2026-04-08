import { Star } from 'lucide-react';

interface DiscoveryCardProps {
  title: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  priceModel: string;
  status?: string;
}

export default function DiscoveryCard({ 
  title, 
  description, 
  image, 
  rating, 
  reviews, 
  priceModel, 
  status 
}: DiscoveryCardProps) {
  return (
    <div className="md:col-span-2 bg-surface-container p-0 rounded-xl border border-outline-variant/10 overflow-hidden group hover:border-primary/20 transition-all shadow-xl">
      <div className="h-40 bg-surface-container-highest relative overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/20 to-transparent"></div>
        {status && (
          <div className="absolute top-4 right-4 bg-primary/20 backdrop-blur-md border border-primary/30 px-3 py-1 rounded-full">
            <span className="text-[10px] font-label text-primary font-bold uppercase tracking-tighter">{status}</span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-headline text-xl text-white font-bold tracking-tight">{title}</h3>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span className="text-xs font-label text-on-surface-variant">{rating} ({reviews} reviews)</span>
          </div>
        </div>
        <p className="text-sm text-on-surface-variant/80 mb-6">{description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-label text-outline uppercase tracking-widest">Pricing Model</span>
            <span className="text-lg font-headline font-bold text-primary">{priceModel}</span>
          </div>
          <button className="px-6 py-2 bg-primary text-on-primary font-label text-xs font-bold rounded-lg uppercase tracking-widest hover:brightness-110 shadow-lg shadow-primary/20 transition-all">
            Configure
          </button>
        </div>
      </div>
    </div>
  );
}
