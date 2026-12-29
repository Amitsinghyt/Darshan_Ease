import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

// ── FAQ Knowledge Base ──────────────────────────────────────────────────────
const FAQ = [
  { keywords: ['timing', 'time', 'open', 'close', 'hour', 'darshan time'],
    answer: '🕐 Most temples offer darshan from 6:00 AM to 12:00 PM and 4:00 PM to 8:00 PM. Please check the specific temple\'s slot page for exact timings.' },

  { keywords: ['dress', 'code', 'wear', 'cloth', 'attire', 'clothes'],
    answer: '👘 Traditional attire is recommended. Please avoid shorts, sleeveless tops, or revealing clothing. Some temples provide dhoti/saree at the entrance.' },

  { keywords: ['book', 'booking', 'slot', 'reserve', 'how to book'],
    answer: '📅 To book: 1. Go to Explore Temples, 2. Select your temple, 3. Choose a date & time slot, 4. Pay the nominal fee, 5. Get your QR-coded ticket!' },

  { keywords: ['cancel', 'cancellation', 'refund'],
    answer: '❌ You can cancel your booking from My Bookings page. The slot will be freed for others. Refunds depend on the temple policy.' },

  { keywords: ['ticket', 'qr', 'pass', 'entry pass'],
    answer: '🎟 After successful payment, a digital ticket with a unique QR code is generated. Show this at the temple gate for entry.' },

  { keywords: ['queue', 'token', 'wait', 'position', 'how long'],
    answer: '🔢 After booking, you get a token (e.g. A102). Your estimated wait time is shown on the Queue Status page. Average wait is 2 min per person ahead.' },

  { keywords: ['location', 'where', 'address', 'map', 'directions', 'how to reach'],
    answer: '📍 Each temple\'s full address and travel options are on the Temple Detail page. Click "Details" on any temple card to view directions.' },

  { keywords: ['fee', 'cost', 'price', 'charge', 'free', 'rupee'],
    answer: '💰 Entry fee varies: many temples are free. Some have a nominal booking fee (₹10–₹150) for slot reservation. Check the temple\'s detail page.' },

  { keywords: ['login', 'account', 'register', 'sign up', 'sign in'],
    answer: '🔑 Click "Login" or "Register" in the top navbar. You need an account to book slots and view your tickets.' },

  { keywords: ['payment', 'pay', 'upi', 'card', 'online'],
    answer: '💳 Payments are processed securely. We support UPI, cards, and net banking. Your booking is confirmed immediately after payment.' },

  { keywords: ['photo', 'photography', 'camera', 'mobile'],
    answer: '📵 Photography is restricted inside the sanctum. Please switch off or keep phones silent inside the temple. Rules vary by temple.' },

  { keywords: ['parking', 'park', 'vehicle', 'car', 'two wheeler'],
    answer: '🅿 Parking facilities are available near most major temples. Check the Nearby Services tab on the Temple Detail page for exact locations and fees.' },

  { keywords: ['food', 'eat', 'restaurant', 'prasad', 'meal'],
    answer: '🍱 Many temples distribute free prasad. Nearby restaurants and dhabas are listed under "Food" in the Nearby Services section of each temple.' },

  { keywords: ['hotel', 'stay', 'accommodation', 'room', 'lodge'],
    answer: '🏨 Nearby hotels and dharamshalas are listed in the "Hotels" tab on the Temple Detail page, with ratings, prices, and contact numbers.' },

  { keywords: ['admin', 'organizer', 'manage', 'temple management'],
    answer: '⚙️ Admins and Organizers have separate dashboards. Log in with your admin credentials and you\'ll be redirected to the Admin Dashboard.' },

  { keywords: ['hi', 'hello', 'hey', 'namaste', 'jai'],
    answer: '🙏 Jai Mata Di! Welcome to Darshan Ease. How can I help you plan your divine visit today?' },

  { keywords: ['thank', 'thanks', 'bye', 'goodbye'],
    answer: '🙏 You\'re welcome! May your darshan be blessed. Feel free to ask if you need anything else.' },
];

const getReply = (msg) => {
  const lower = msg.toLowerCase();
  for (const faq of FAQ) {
    if (faq.keywords.some(kw => lower.includes(kw))) return faq.answer;
  }
  return '🤔 I\'m not sure about that. Try asking about: timings, dress code, booking, tickets, queue, payment, location, nearby hotels, food, or parking.';
};

// ── Component ─────────────────────────────────────────────────────────────
const ChatBot = () => {
  const [open,    setOpen]    = useState(false);
  const [msgs,    setMsgs]    = useState([
    { from: 'bot', text: '🙏 Jai Mata Di! I\'m your Darshan Ease assistant. Ask me about timings, booking, dress code, queue, or anything else!' }
  ]);
  const [input,   setInput]   = useState('');
  const [typing,  setTyping]  = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, typing]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMsgs(prev => [...prev, { from: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs(prev => [...prev, { from: 'bot', text: getReply(text) }]);
    }, 800 + Math.random() * 400);
  };

  const onKey = (e) => { if (e.key === 'Enter') send(); };

  return (
    <>
      {/* Floating button */}
      <button
        id="chatbot-toggle"
        className={`chatbot-fab ${open ? 'open' : ''}`}
        onClick={() => setOpen(p => !p)}
        aria-label="Open chat assistant"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {!open && <span className="chatbot-fab-label">Ask Me</span>}
      </button>

      {/* Chat window */}
      {open && (
        <div className="chatbot-window fade-in">
          <div className="chatbot-header">
            <div className="chatbot-avatar"><Bot size={18} /></div>
            <div>
              <strong>Darshan Assistant</strong>
              <span className="chatbot-status">● Online</span>
            </div>
            <button className="chatbot-close" onClick={() => setOpen(false)}><X size={16} /></button>
          </div>

          <div className="chatbot-body">
            {msgs.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>
                {m.from === 'bot' && <div className="chat-bot-icon"><Bot size={12} /></div>}
                <div className="chat-bubble">{m.text}</div>
              </div>
            ))}
            {typing && (
              <div className="chat-msg bot">
                <div className="chat-bot-icon"><Bot size={12} /></div>
                <div className="chat-bubble typing-indicator"><span/><span/><span/></div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="chatbot-footer">
            <input
              type="text"
              placeholder="Type your question…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={onKey}
              className="chatbot-input"
              id="chatbot-input"
            />
            <button className="chatbot-send" onClick={send} disabled={!input.trim()}>
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
