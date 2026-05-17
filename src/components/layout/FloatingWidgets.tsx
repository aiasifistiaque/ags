'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { MessageCircle, X, Send, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { WHATSAPP_URL } from '@/lib/constants';

// ─── Chatbot logic ────────────────────────────────────────────────────────────

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const QUICK_REPLIES = [
  { label: 'How do I apply?', text: 'How do I apply?' },
  { label: 'IELTS requirements?', text: 'What are the IELTS requirements?' },
  { label: 'Which countries?', text: 'Which countries do you cover?' },
  { label: 'Scholarship info', text: 'Tell me about scholarships' },
];

const RESPONSES: Record<string, string> = {
  apply: 'To apply with AGS, visit our Apply page and submit the form — it takes 2 minutes. Our counsellors will call you within 24 hours with a personalised plan.',
  ielts: 'Most partner universities require IELTS 5.5–6.5. Haven\'t taken the exam yet? We can guide you on preparation, and some universities accept conditional offers.',
  countries: 'We help students study in 12 countries: 🇬🇧 UK, 🇺🇸 USA, 🇨🇦 Canada, 🇦🇺 Australia, 🇳🇿 New Zealand, 🇲🇾 Malaysia, 🇨🇾 Cyprus, 🇱🇹 Lithuania, 🇭🇺 Hungary, 🇮🇹 Italy, 🇲🇹 Malta & 🇨🇳 China.',
  scholarship: 'Many partner universities offer merit scholarships covering 20–50% of tuition. AGS helps identify and apply for the right ones at no extra cost.',
  fees: 'Tuition varies by destination: Malaysia from $4,500/yr · Cyprus from €5,500/yr · UK from £10,000/yr. Living costs also differ — our counsellors give you a full breakdown.',
  visa: 'AGS maintains a 92% visa success rate. We handle all documentation, application submission, and interview preparation — end to end.',
  contact: 'Our head office is in Banani, Dhaka. Call us at +880 1701294451 or WhatsApp for a faster response!',
  default: 'Great question! For a personalised answer, I recommend booking a free consultation — our advisors will review your profile and suggest the best options for you.',
};

function getBotResponse(text: string): string {
  const t = text.toLowerCase();
  if (t.includes('apply') || t.includes('admission') || t.includes('application')) return RESPONSES.apply;
  if (t.includes('ielts') || t.includes('english') || t.includes('score') || t.includes('language')) return RESPONSES.ielts;
  if (t.includes('countr') || t.includes('where') || t.includes('destination')) return RESPONSES.countries;
  if (t.includes('scholarship') || t.includes('fund') || t.includes('financial') || t.includes('bursary')) return RESPONSES.scholarship;
  if (t.includes('fee') || t.includes('cost') || t.includes('tuition') || t.includes('price') || t.includes('money')) return RESPONSES.fees;
  if (t.includes('visa')) return RESPONSES.visa;
  if (t.includes('contact') || t.includes('phone') || t.includes('call') || t.includes('office') || t.includes('address')) return RESPONSES.contact;
  return RESPONSES.default;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function FloatingWidgets() {
  const [chatOpen, setChatOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hi! 👋 I'm the AGS virtual assistant. Ask me anything about studying abroad, or pick a quick question below." },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages(prev => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'bot', text: getBotResponse(trimmed) }]);
    }, 700);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat panel — renders above the button stack */}
      {chatOpen && (
        <div className="absolute bottom-full right-0 mb-3 w-80 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden">
          {/* Header */}
          <div className="bg-stone-900 px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-white/15 rounded-full flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm leading-none mb-0.5">AGS Assistant</p>
                <span className="flex items-center gap-1 text-white/60 text-[11px]">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block" />
                  Online now
                </span>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-white/60 hover:text-white p-1">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-64 overflow-y-auto p-3.5 space-y-2.5 bg-stone-50">
            {messages.map((msg, i) => (
              <div key={i} className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div className={cn(
                  'max-w-[82%] text-[13px] px-3.5 py-2.5 rounded-2xl leading-relaxed',
                  msg.role === 'user'
                    ? 'bg-stone-900 text-white rounded-tr-sm'
                    : 'bg-white border border-stone-200 text-stone-700 rounded-tl-sm shadow-sm'
                )}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-stone-200 rounded-2xl rounded-tl-sm px-3.5 py-2.5 shadow-sm">
                  <div className="flex gap-1 items-center h-4">
                    <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick replies */}
          <div className="px-3 pt-2 pb-1.5 flex flex-wrap gap-1.5 border-t border-stone-100 bg-white">
            {QUICK_REPLIES.map(qr => (
              <button
                key={qr.label}
                onClick={() => sendMessage(qr.text)}
                className="text-[11px] px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full hover:bg-stone-200"
              >
                {qr.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="px-3 pb-3 pt-1.5 flex gap-2 bg-white">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') sendMessage(input); }}
              placeholder="Type a message..."
              className="flex-1 border border-stone-200 rounded-xl px-3 py-2 text-[13px] focus:outline-none focus:ring-1 focus:ring-stone-900 bg-white"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim()}
              className="w-9 h-9 bg-stone-900 rounded-xl flex items-center justify-center text-white disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Footer CTA */}
          <div className="px-3 pb-3">
            <Link
              href="/apply"
              className="block text-center text-[12px] font-semibold py-2 bg-accent text-white rounded-lg hover:bg-accent-dark"
            >
              Book a Free Counselling Session →
            </Link>
          </div>
        </div>
      )}

      {/* Button stack */}
      <div className="flex flex-col items-center gap-3">
        {/* Go to top */}
        {showTop && (
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-10 h-10 bg-white border border-stone-200 rounded-full shadow-md flex items-center justify-center text-stone-600 hover:bg-stone-50"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        )}

        {/* WhatsApp */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center"
        >
          <MessageCircle className="w-6 h-6 text-white fill-white" />
        </a>

        {/* Chat toggle */}
        <button
          onClick={() => setChatOpen(v => !v)}
          aria-label={chatOpen ? 'Close chat' : 'Open chat'}
          className="w-14 h-14 bg-stone-900 rounded-full shadow-xl flex items-center justify-center text-white"
        >
          {chatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
