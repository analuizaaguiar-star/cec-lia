import { Compass, MessageSquare, ShoppingBag } from 'lucide-react';

export default function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface-container/80 backdrop-blur-2xl border-t border-on-secondary-container/10">
      <a className="flex flex-col items-center justify-center text-on-secondary-container/40 p-2 hover:text-primary transition-all" href="#">
        <Compass className="w-6 h-6" />
        <span className="font-body text-[10px] uppercase tracking-[0.2em] mt-1">DISCOVER</span>
      </a>
      
      <a className="flex flex-col items-center justify-center bg-surface-container-highest text-primary rounded-md p-2 shadow-[0_0_15px_rgba(148,204,255,0.2)]" href="#">
        <MessageSquare className="w-6 h-6 fill-primary" />
        <span className="font-body text-[10px] uppercase tracking-[0.2em] mt-1">CECÍLIA</span>
      </a>
      
      <a className="flex flex-col items-center justify-center text-on-secondary-container/40 p-2 hover:text-primary transition-all" href="#">
        <ShoppingBag className="w-6 h-6" />
        <span className="font-body text-[10px] uppercase tracking-[0.2em] mt-1">ASSETS</span>
      </a>
    </nav>
  );
}
