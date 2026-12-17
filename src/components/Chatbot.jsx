'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  AlertIcon,
  CloseCircleIcon,
  PaperclipIcon,
  RestartIcon,
  SendIcon,
} from './Icons';

const NEXTWAVE_MARK_SRC =
  '/NextWave%20Logo%20PNG/NextWave%20Logo%20PNG/Logo%20Mark%20Only%20-%20Vertical%20-%20For%20Dark%404x.png';

const INITIAL_MESSAGES = [
  {
    role: 'assistant',
    content:
      'Hello! Ask me anything about Next Wave’s 360 marketing services, client work, leadership, office location, or campaign rates. (বাংলাতেও জিজ্ঞাসা করতে পারেন)',
  },
];

export default function Chatbot({ initialOpen = false }) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const hasOpenedOnceRef = useRef(false);

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isOpen && messages.length > 1) {
      scrollToBottom();
    }
  }, [isOpen, messages]);

  useEffect(() => {
    if (isOpen) {
      hasOpenedOnceRef.current = true;
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
      return () => clearTimeout(timer);
    } else if (hasOpenedOnceRef.current) {
      launcherRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Only image files (PNG, JPG, WebP) are supported for analysis.');
      e.target.value = '';
      return;
    }

    setUploadError('');
    const reader = new FileReader();
    reader.onload = (event) => {
      setAttachment({
        url: event.target.result,
        type: file.type,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const removeAttachment = () => {
    setAttachment(null);
    setUploadError('');
  };

  const handleClearChat = () => {
    setMessages(INITIAL_MESSAGES);
    setInput('');
    setAttachment(null);
    setUploadError('');
    inputRef.current?.focus();
  };

  const canClear =
    !isLoading && (messages.length > 1 || Boolean(input.trim()) || Boolean(attachment) || Boolean(uploadError));

  const sendMessage = async (textToSend, attachToSend = null) => {
    if ((!textToSend.trim() && !attachToSend) || isLoading) return;

    const historyMessages = messages.slice(1).slice(-8);
    setInput('');
    setAttachment(null);
    setUploadError('');
    setMessages((prev) => [...prev, { role: 'user', content: textToSend, attachment: attachToSend?.url }]);
    setIsLoading(true);

    try {
      const apiMessages = historyMessages.map((m) => {
        if (m.attachment) {
          return {
            role: m.role,
            content: [
              { type: 'text', text: m.content || 'Attached image:' },
              { type: 'image_url', image_url: { url: m.attachment } },
            ],
          };
        }
        return { role: m.role, content: m.content };
      });

      let currentMessageContent = textToSend;
      if (attachToSend) {
        currentMessageContent = [
          { type: 'text', text: textToSend || 'Please analyze this image related to our marketing.' },
          { type: 'image_url', image_url: { url: attachToSend.url } },
        ];
      }

      apiMessages.push({ role: 'user', content: currentMessageContent });

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          stream: true,
          messages: apiMessages,
        }),
      });

      if (!response.ok) {
        let errMessage = response.statusText || 'Unknown API Error';
        try {
          const data = await response.json();
          errMessage = data.error?.message || errMessage;
        } catch {}
        throw new Error(errMessage);
      }

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        const reply = data?.choices?.[0]?.message?.content;
        if (!reply) throw new Error('Invalid response structure from API');
        setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      } else if (response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let streamedText = '';
        let appended = false;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          if (!chunk) continue;
          streamedText += chunk;
          if (!appended) {
            appended = true;
            setIsLoading(false);
            setMessages((prev) => [...prev, { role: 'assistant', content: streamedText }]);
          } else {
            setMessages((prev) => {
              const next = [...prev];
              next[next.length - 1] = { role: 'assistant', content: streamedText };
              return next;
            });
          }
        }

        if (!appended) {
          throw new Error('Empty response received from assistant.');
        }
      } else {
        throw new Error('Empty response body from API');
      }
    } catch (error) {
      console.error('Chatbot API Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Sorry, could not complete your request right now (${error.message}). You can reach us on WhatsApp (+880 1711-204614) or via our Contact page.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    sendMessage(input.trim(), attachment);
  };

  const suggestedQuestions = [
    'What services does Next Wave offer?',
    'Dollar rate & minimum spend?',
    'Office & Founder info?',
  ];

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open Next Wave AI Assistant"
        aria-expanded={isOpen}
        aria-controls="nextwave-chatbot-dialog"
        title="Next Wave Assistant"
        className={`fixed bottom-[140px] right-4 w-[52px] h-[52px] flex items-center justify-center bg-[linear-gradient(135deg,#0E9ED9_0%,#076C96_100%)] text-white rounded-full border border-white/30 shadow-[0_10px_24px_rgba(9,19,69,0.28)] hover:brightness-110 hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-200 z-50 ${
          isOpen ? 'scale-95 opacity-0 pointer-events-none invisible' : 'scale-100 opacity-100 visible'
        }`}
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

      <div
        id="nextwave-chatbot-dialog"
        role="dialog"
        aria-modal={isOpen ? 'true' : undefined}
        aria-hidden={!isOpen}
        aria-label="Next Wave Assistant"
        className={`fixed bottom-[140px] right-4 w-[min(23.5rem,calc(100vw-2rem))] h-[520px] max-h-[calc(100vh-160px)] bg-white rounded-2xl shadow-[0_12px_36px_rgba(9,19,69,0.22)] flex flex-col overflow-hidden transition-[transform,opacity] duration-200 z-50 origin-bottom-right border border-[#CCCCCC]/70 ${
          isOpen ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0 pointer-events-none'
        }`}
      >
        {/* Messenger-style header */}
        <div className="bg-white px-3.5 py-2.5 flex justify-between items-center z-10 border-b border-[#CCCCCC]/60 shadow-[0_1px_2px_rgba(9,19,69,0.04)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-9 h-9 rounded-full bg-[linear-gradient(135deg,#0E9ED9_0%,#076C96_100%)] flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(7,108,150,0.25)]">
              <img
                src={NEXTWAVE_MARK_SRC}
                alt="Next Wave"
                width={18}
                height={18}
                className="w-[18px] h-[18px] object-contain select-none"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#12803E] border-2 border-white"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-poppins font-semibold text-sm text-[#262626] leading-tight truncate">
                Next Wave
              </h3>
              <p className="text-xs font-sans text-[#666666] leading-tight mt-0.5 truncate">
                Active now · AI Assistant
              </p>
            </div>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={handleClearChat}
              disabled={!canClear}
              aria-label="Clear conversation"
              title="Clear conversation"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#076C96] hover:bg-[#F7F7F7] active:scale-95 disabled:text-[#CCCCCC] disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors"
            >
              <RestartIcon size={18} />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              title="Close chat"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#076C96] hover:bg-[#F7F7F7] active:scale-95 transition-colors"
            >
              <CloseCircleIcon size={20} />
            </button>
          </div>
        </div>

        <div className="px-3.5 py-1.5 bg-[#F7F7F7] border-b border-[#CCCCCC]/50 text-xs font-sans text-[#666666] text-center leading-snug">
          Powered by Google Gemini · Don&apos;t share credentials ·{' '}
          <Link
            href="/privacy-policy"
            className="text-[#076C96] font-semibold underline underline-offset-2 whitespace-nowrap"
          >
            Privacy Policy
          </Link>
        </div>

        {/* Messenger-style conversation feed */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-2.5 bg-white">
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            const nextMsg = messages[idx + 1];
            const showAvatar = !isUser && (!nextMsg || nextMsg.role === 'user');

            return (
              <div
                key={idx}
                className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  showAvatar ? (
                    <div className="w-7 h-7 rounded-full bg-[linear-gradient(135deg,#0E9ED9_0%,#076C96_100%)] flex items-center justify-center shrink-0">
                      <img
                        src={NEXTWAVE_MARK_SRC}
                        alt=""
                        aria-hidden="true"
                        width={14}
                        height={14}
                        className="w-3.5 h-3.5 object-contain select-none"
                      />
                    </div>
                  ) : (
                    <div className="w-7 shrink-0" aria-hidden="true" />
                  )
                )}
                <div
                  className={`max-w-[78%] px-3.5 py-2.5 flex flex-col gap-2 ${
                    isUser
                      ? 'bg-[linear-gradient(135deg,#076C96_0%,#055475_100%)] text-white rounded-[18px] rounded-br-[4px] shadow-[0_2px_8px_rgba(7,108,150,0.18)]'
                      : 'bg-[#CCCCCC]/30 text-[#262626] rounded-[18px] rounded-bl-[4px] whitespace-pre-wrap'
                  }`}
                >
                  {msg.attachment && (
                    <img
                      src={msg.attachment}
                      alt="Uploaded attachment"
                      className="max-w-full rounded-xl object-contain"
                      style={{ maxHeight: '160px' }}
                    />
                  )}
                  {msg.content && (
                    <p className="text-sm font-sans leading-relaxed break-words">{msg.content}</p>
                  )}
                </div>
              </div>
            );
          })}

          {messages.length === 1 && (
            <div className="flex flex-col items-end gap-1.5 pt-2">
              <p className="text-xs text-[#666666] font-sans pr-1">Quick replies</p>
              {suggestedQuestions.map((q, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => sendMessage(q)}
                  className="max-w-[86%] rounded-full border border-[#076C96]/40 bg-white text-[#076C96] text-xs font-sans font-semibold px-3.5 py-2 hover:bg-[#076C96] hover:text-white hover:border-[#076C96] active:scale-[0.98] transition-all text-left shadow-[0_1px_2px_rgba(9,19,69,0.04)]"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {isLoading && (
            <div className="flex items-end gap-2" role="status" aria-label="Next Wave is typing">
              <div className="w-7 h-7 rounded-full bg-[linear-gradient(135deg,#0E9ED9_0%,#076C96_100%)] flex items-center justify-center shrink-0">
                <img
                  src={NEXTWAVE_MARK_SRC}
                  alt=""
                  aria-hidden="true"
                  width={14}
                  height={14}
                  className="w-3.5 h-3.5 object-contain select-none"
                />
              </div>
              <div className="bg-[#CCCCCC]/30 rounded-[18px] rounded-bl-[4px] px-4 py-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#666666] animate-pulse motion-reduce:animate-none" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#666666] animate-pulse motion-reduce:animate-none [animation-delay:200ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#666666] animate-pulse motion-reduce:animate-none [animation-delay:400ms]" />
              </div>
            </div>
          )}
        </div>

        {uploadError && (
          <div
            role="alert"
            className="px-3.5 py-2 bg-[#FEF2F2] border-t border-[#CCCCCC]/60 text-[#991B1B] text-xs font-sans flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2">
              <AlertIcon size={16} />
              <span>{uploadError}</span>
            </div>
            <button
              type="button"
              onClick={() => setUploadError('')}
              aria-label="Dismiss attachment warning"
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 hover:bg-black/5"
            >
              <CloseCircleIcon size={16} />
            </button>
          </div>
        )}

        {attachment && (
          <div className="px-3.5 py-2 bg-[#F7F7F7] border-t border-[#CCCCCC]/60 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <img
                src={attachment.url}
                alt="Attachment preview"
                className="h-10 w-10 rounded-xl object-cover border border-[#CCCCCC]/70"
              />
              <span className="text-xs text-[#262626] truncate flex-1 font-sans font-medium">
                Image ready to send
              </span>
            </div>
            <button
              type="button"
              onClick={removeAttachment}
              aria-label="Remove attachment"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#666666] hover:text-[#262626] hover:bg-black/5 transition-colors"
            >
              <CloseCircleIcon size={18} />
            </button>
          </div>
        )}

        {/* Messenger-style pill composer */}
        <form
          onSubmit={handleSend}
          className="px-2.5 py-2.5 bg-white border-t border-[#CCCCCC]/60 flex gap-1.5 items-center"
        >
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Attach an image"
            title="Attach image"
            className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center text-[#076C96] hover:bg-[#F7F7F7] active:scale-95 transition-colors"
          >
            <PaperclipIcon size={19} />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
            aria-label="Choose image file"
          />
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            aria-label="Chat message"
            className="flex-1 min-w-0 bg-[#CCCCCC]/30 border border-transparent rounded-full px-4 h-10 text-base sm:text-sm focus:outline-none focus:border-[#076C96]/40 focus:bg-white transition-colors text-[#262626] placeholder:text-[#666666]"
          />
          <button
            type="submit"
            disabled={(!input.trim() && !attachment) || isLoading}
            aria-label="Send message"
            title="Send"
            className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[#076C96] text-white hover:bg-[#055475] active:scale-95 transition-all disabled:bg-[#F7F7F7] disabled:text-[#666666]/60 disabled:cursor-not-allowed"
          >
            <SendIcon size={18} />
          </button>
        </form>
      </div>
    </>
  );
}
