import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import toast from 'react-hot-toast';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! 👋 I'm JanSetu Assistant. I can help you file complaints, answer questions about our services, or discuss local issues. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: typeof window !== 'undefined' ? window.innerWidth : 1024, height: typeof window !== 'undefined' ? window.innerHeight : 768 });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Store input before clearing
    const messageText = input;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      console.log('Sending message:', messageText);
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText }),
      });

      console.log('Response status:', response.status, response.ok);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const responseData = await response.json();
      console.log('Response data:', responseData);
      
      const reply = responseData.data?.reply || responseData.reply;
      
      if (!reply) {
        throw new Error('No reply in response: ' + JSON.stringify(responseData));
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: reply,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err: any) {
      console.error('Chat error:', err?.message || err);
      toast.error(`Error: ${err?.message || 'Failed to send message'}`);
    } finally {
      setLoading(false);
    }
  };

  const isMobile = windowSize.width < 640;
  const isTablet = windowSize.width >= 640 && windowSize.width < 1024;

  // Responsive dimensions
  const chatWidth = isMobile ? windowSize.width - 32 : isTablet ? 400 : 380;
  const chatHeight = isMobile ? windowSize.height - 100 : isTablet ? 550 : 500;
  const buttonSize = isMobile ? 48 : 56;
  const buttonBottom = isMobile ? 16 : 24;
  const buttonRight = isMobile ? 16 : 24;
  const chatBottom = isMobile ? buttonSize + buttonBottom + 8 : buttonSize + buttonBottom + 8;
  const fontSize = isMobile ? 12 : 13;
  const headerFontSize = isMobile ? 13 : 14;
  const padding = isMobile ? 12 : 16;

  return (
    <>
      {/* Add responsive styles */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: buttonBottom,
          right: buttonRight,
          width: buttonSize,
          height: buttonSize,
          borderRadius: '50%',
          background: 'var(--primary)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(27, 42, 107, 0.4)',
          zIndex: 999,
          transition: 'all 0.3s',
          transform: isOpen ? 'scale(1.1)' : 'scale(1)',
        }}
        title="Chat with JanSetu Assistant"
      >
        {isOpen ? <X size={isMobile ? 20 : 24} /> : <MessageCircle size={isMobile ? 20 : 24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: chatBottom,
            right: buttonRight,
            left: isMobile ? 16 : 'auto',
            width: isMobile ? 'auto' : chatWidth,
            height: chatHeight,
            background: 'white',
            borderRadius: 12,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 998,
            border: '1px solid var(--border)',
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'var(--primary)',
              color: 'white',
              padding: `${padding * 0.75}px ${padding}px`,
              borderRadius: '12px 12px 0 0',
              fontWeight: 600,
              fontSize: headerFontSize,
            }}
          >
            🤖 JanSetu Assistant
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: padding,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              background: '#f9f9f9',
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '80%',
                    padding: `${isMobile ? 8 : 10}px ${isMobile ? 12 : 14}px`,
                    borderRadius: 12,
                    background: msg.sender === 'user' ? 'var(--primary)' : '#e8e8e8',
                    color: msg.sender === 'user' ? 'white' : 'var(--text)',
                    fontSize: fontSize,
                    wordBreak: 'break-word',
                    lineHeight: 1.4,
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#999', animation: 'pulse 1s infinite' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#999', animation: 'pulse 1s infinite 0.2s' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#999', animation: 'pulse 1s infinite 0.4s' }} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            style={{
              display: 'flex',
              gap: isMobile ? 6 : 8,
              padding: isMobile ? 10 : 12,
              borderTop: '1px solid var(--border)',
              background: 'white',
              borderRadius: '0 0 12px 12px',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isMobile ? "Message..." : "Type a message..."}
              disabled={loading}
              style={{
                flex: 1,
                border: '1px solid var(--border)',
                borderRadius: 6,
                padding: `${isMobile ? 6 : 8}px ${isMobile ? 10 : 12}px`,
                fontSize: fontSize,
                fontFamily: 'inherit',
                outline: 'none',
              }}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              style={{
                background: 'var(--primary)',
                color: 'white',
                border: 'none',
                borderRadius: 6,
                padding: `${isMobile ? 6 : 8}px ${isMobile ? 10 : 12}px`,
                cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
                opacity: loading || !input.trim() ? 0.6 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Send size={isMobile ? 14 : 16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
