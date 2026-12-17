'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const loadChatbot = () => import('./Chatbot');
const LazyChatbot = dynamic(loadChatbot, { ssr: false });

const NEXTWAVE_MARK_SRC =
  '/NextWave%20Logo%20PNG/NextWave%20Logo%20PNG/Logo%20Mark%20Only%20-%20Vertical%20-%20For%20Dark%404x.png';

/** Lightweight launcher button that code-splits the Chatbot dialog until interaction. */
export default function ChatbotLauncher() {
  const [activated, setActivated] = useState(false);

  const prefetchChatbot = () => {
    loadChatbot().catch(() => {});
  };

  const handleOpen = () => {
    loadChatbot()
      .then(() => setActivated(true))
      .catch(() => {
        if (typeof window !== 'undefined') {
          window.location.reload();
        }
      });
  };

  if (activated) {
    return <LazyChatbot initialOpen />;
  }

  return (
    <button
      type="button"
      onClick={handleOpen}
      onPointerEnter={prefetchChatbot}
      onFocus={prefetchChatbot}
      aria-label="Open Next Wave AI Assistant"
      aria-expanded="false"
      title="Next Wave Assistant"
      className="fixed bottom-[140px] right-4 w-[52px] h-[52px] flex items-center justify-center bg-[linear-gradient(135deg,#0E9ED9_0%,#076C96_100%)] text-white rounded-full border border-white/30 shadow-[0_10px_24px_rgba(9,19,69,0.28)] hover:brightness-110 hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-200 z-50"
    >
      <img
        src={NEXTWAVE_MARK_SRC}
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        className="w-6 h-6 object-contain pointer-events-none select-none"
      />
    </button>
  );
}
