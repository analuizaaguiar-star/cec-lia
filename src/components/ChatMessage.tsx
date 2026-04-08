import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ChatMessageProps {
  type: 'ai' | 'user';
  sender: string;
  children: ReactNode;
  tags?: string[];
}

export default function ChatMessage({ type, sender, children, tags }: ChatMessageProps) {
  const isAi = type === 'ai';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col ${isAi ? 'items-start' : 'items-end'} gap-3 max-w-[85%] ${!isAi && 'ml-auto'}`}
    >
      <div className="flex items-center gap-2 mb-1">
        {isAi ? (
          <>
            <span className="text-[10px] font-label uppercase tracking-widest text-primary/60">{sender}</span>
            <div className="w-1.5 h-1.5 rounded-full bg-primary glow-primary"></div>
          </>
        ) : (
          <>
            <div className="w-1.5 h-1.5 rounded-full bg-secondary-container"></div>
            <span className="text-[10px] font-label uppercase tracking-widest text-secondary/60">{sender}</span>
          </>
        )}
      </div>

      <div className={`p-5 rounded-xl rounded-t-none ${
        isAi 
          ? 'bg-surface-container border-l-2 border-primary/30 shadow-lg' 
          : 'bg-gradient-to-br from-primary-container to-surface-container border border-white/5 shadow-xl'
      }`}>
        <div className={`text-lg leading-relaxed ${isAi ? 'text-on-background' : 'text-on-surface'}`}>
          {children}
        </div>
        
        {isAi && tags && tags.length > 0 && (
          <div className="mt-4 flex gap-2">
            {tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-surface-container-highest/50 rounded-full text-[10px] font-label text-primary/80 border border-primary/10">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
