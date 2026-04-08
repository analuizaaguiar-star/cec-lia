import { PlusCircle, ShoppingCart, Send } from 'lucide-react';

export default function ChatInput() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-8 pb-8 z-20">
      <div className="bg-surface-container p-2 rounded-xl shadow-2xl border border-outline-variant/15 glass-panel">
        <div className="flex items-end gap-2">
          <button className="p-3 text-outline hover:text-primary transition-colors flex items-center justify-center">
            <PlusCircle className="w-6 h-6" />
          </button>
          
          <div className="flex-1 py-3 px-2">
            <textarea 
              className="w-full bg-transparent border-none focus:ring-0 text-on-background placeholder:text-outline/40 font-body resize-none overflow-hidden max-h-32 outline-none" 
              placeholder="Tell Cecília what you're looking for..." 
              rows={1}
            />
          </div>
          
          <div className="flex items-center gap-2 p-1">
            <button className="p-2 text-outline hover:text-secondary transition-colors md:flex hidden">
              <ShoppingCart className="w-6 h-6" />
            </button>
            <button className="w-10 h-10 bg-primary text-on-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(148,204,255,0.3)] hover:scale-105 active:scale-95 transition-all">
              <Send className="w-5 h-5 fill-on-primary" />
            </button>
          </div>
        </div>
        
        <div className="flex gap-2 p-2 mt-1 overflow-x-auto no-scrollbar">
          {['Compare Versions', 'Request Demo', 'View Pricing', 'EMEA Status'].map(chip => (
            <button key={chip} className="whitespace-nowrap px-3 py-1 bg-surface-container-highest rounded-full text-[10px] font-label text-outline/80 hover:text-primary hover:border-primary/30 border border-transparent transition-all uppercase tracking-tighter">
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
