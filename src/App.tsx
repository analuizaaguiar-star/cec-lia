/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import DiscoveryCard from './components/DiscoveryCard';
import SpecCard from './components/SpecCard';
import QuickOption from './components/QuickOption';
import ChatInput from './components/ChatInput';
import BottomNav from './components/BottomNav';
import { Package, Headphones, TrendingUp, ShieldCheck } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col overflow-hidden bg-background text-on-background">
      <Header />
      
      <main className="flex-1 mt-16 mb-20 md:mb-0 relative flex flex-col overflow-hidden">
        {/* Atmospheric Background Texture */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-on-primary-container/10 blur-[100px] rounded-full"></div>
        </div>

        {/* Chat Container */}
        <div className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-8 py-8 overflow-y-auto z-10 space-y-8 no-scrollbar scroll-smooth">
          <ChatMessage type="ai" sender="Cecília AI" tags={['PREMIUM_ID', 'CURATED_LIST']}>
            Welcome back. I've curated a selection of premium service modules and infrastructure optimizations based on your last session. Would you like to review the <span className="text-primary font-bold">Smart Logistics</span> proposal first?
          </ChatMessage>

          <div className="flex items-center justify-center gap-4 py-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-outline-variant/20 to-transparent"></div>
            <span className="text-[10px] font-label uppercase tracking-[0.3em] text-outline/40">Market Sync Active</span>
            <div className="h-px flex-1 bg-gradient-to-r from-outline-variant/20 via-outline-variant/20 to-transparent"></div>
          </div>

          <ChatMessage type="user" sender="Operator Alex">
            Show me the "Smart Logistics" overview and the current availability for implementation in the EMEA region.
          </ChatMessage>

          <div className="flex flex-col items-start gap-3 w-full">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-label uppercase tracking-widest text-primary/60">Discovery Results</span>
              <div className="w-1.5 h-1.5 rounded-full bg-primary glow-primary"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              <DiscoveryCard 
                title="Smart Logistics v4.0"
                description="AI-driven supply chain optimization with real-time EMEA cluster integration. Reduces overhead by 22%."
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuAoAyec3FUtt4ll-Vwwj1TJ0XM3t3bdRn_s6nUjhuPzX4QPeQUVoIyoy3nH193KngBrk11LUT6WpRjTRduDHMQPro5K7OYNWAZ4mq_Qo8GuF8AdVF63x56aalBcmWFtWAc_SwqxGTpnbfB0XyMFrFNaU9wHwOHRROJr54nDlBBnMIdXHhZOLL2hvXNUUdA4lwQfKOo5Z3rOqTVMwnfd17nWNq3z5y7TzH9_b7m7Q9oBkaPoUif_vLstmXKH_AMyOVC4sDP2FMKT_urL"
                rating={4.9}
                reviews={124}
                priceModel="Custom Enterprise"
                status="Available Now"
              />
              
              <SpecCard 
                roi="410%"
                latency="8ms"
                efficiency="98.2%"
              />

              <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
                <QuickOption icon={Package} label="Inventory" value="Live Feed" />
                <QuickOption icon={Headphones} label="Support" value="Priority Hub" />
                <QuickOption icon={TrendingUp} label="Market" value="Forecasting" />
                <QuickOption icon={ShieldCheck} label="Compliance" value="GDPR_Secure" />
              </div>
            </div>
          </div>
        </div>

        <ChatInput />
      </main>
      
      <BottomNav />
    </div>
  );
}
