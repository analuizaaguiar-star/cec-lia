import { Sparkles, Settings, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-background/70 backdrop-blur-xl border-b border-on-secondary-container/15 shadow-[0_40px_60px_-15px_rgba(157,178,255,0.08)]">
      <div className="flex items-center gap-3">
        <Sparkles className="text-primary w-6 h-6 fill-primary" />
        <span className="text-xl font-bold tracking-widest text-primary uppercase font-headline">CECÍLIA</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <nav className="flex items-center gap-6">
          <a className="text-primary font-label text-xs tracking-widest transition-colors hover:text-white" href="#">CATALOG</a>
          <a className="text-on-secondary-container/60 hover:text-white font-label text-xs tracking-widest transition-colors" href="#">ORDERS</a>
          <a className="text-on-secondary-container/60 hover:text-white font-label text-xs tracking-widest transition-colors" href="#">SERVICES</a>
        </nav>
        
        <div className="h-6 w-px bg-outline-variant/30"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-[10px] font-label text-outline/60 uppercase">Operator</div>
            <div className="text-xs font-medium text-on-background">Alex Rivera</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary p-0.5">
            <div className="w-full h-full rounded-full bg-surface-container flex items-center justify-center overflow-hidden">
              <User className="w-4 h-4 text-on-background" />
            </div>
          </div>
        </div>
      </div>
      
      <button className="text-on-secondary-container/60 hover:bg-surface-container-highest hover:text-white transition-colors duration-300 p-2 rounded-md active:scale-95">
        <Settings className="w-5 h-5" />
      </button>
    </header>
  );
}
