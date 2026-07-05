import { useState, useRef, useEffect } from 'react';
import { FaComments, FaTimes, FaPaperPlane } from 'react-icons/fa';
import api from '../api/axios';
import { suggestedQuestions } from '../data/chatbotKnowledge';

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState('en');
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello! 👋 I'm the Pragti Khakhra assistant. Ask me anything, or tap a question below to get started!" }
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, thinking]);

  const sendMessage = async (text) => {
    if (!text.trim() || thinking) return;

    const newMessages = [...messages, { sender: 'user', text }];
    setMessages(newMessages);
    setInput('');
    setThinking(true);

    try {
      const res = await api.post('chatbot/ask/', {
        message: text,
        history: newMessages,
      });
      setMessages(prev => [...prev, { sender: 'bot', text: res.data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: "Sorry, I'm having trouble connecting right now. Please contact us at +91 8200455307."
      }]);
    } finally {
      setThinking(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleChipClick = (question) => {
    sendMessage(question);
  };

  const switchLang = (newLang) => {
    setLang(newLang);
    const note = newLang === 'gu'
      ? "Have thi hu Gujarati ma jawab aapish! 🙂"
      : "I'll reply in English from now on! 🙂";
    setMessages(prev => [...prev, { sender: 'bot', text: note }]);
  };

  // Only show suggested chips near the start of the conversation (avoids clutter later)
  const showChips = messages.filter(m => m.sender === 'user').length === 0;

  return (
    <>
      <button className="chatbot-toggle" onClick={() => setOpen(!open)}>
        {open ? <FaTimes size={22} /> : <FaComments size={24} />}
      </button>

      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div>
              <strong>Pragti Khakhra Assistant</strong>
              <p>Powered by AI · English & ગુજરાતી</p>
            </div>
            <div className="chatbot-lang-toggle">
              <button className={lang === 'en' ? 'active' : ''} onClick={() => switchLang('en')}>EN</button>
              <button className={lang === 'gu' ? 'active' : ''} onClick={() => switchLang('gu')}>ગુજ</button>
            </div>
          </div>

          <div className="chatbot-messages" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chatbot-bubble ${m.sender}`}>
                {m.text}
              </div>
            ))}

            {thinking && (
              <div className="chatbot-bubble bot typing-indicator">
                <span></span><span></span><span></span>
              </div>
            )}

            {showChips && !thinking && (
              <div className="chatbot-chips">
                {suggestedQuestions[lang].map((q, i) => (
                  <button key={i} className="chatbot-chip" onClick={() => handleChipClick(q)}>
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="chatbot-input-row" onSubmit={handleSend}>
            <input
              type="text"
              placeholder={lang === 'en' ? 'Type your question...' : 'Tamaro sawaal lakho...'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={thinking}
            />
            <button type="submit" disabled={thinking}><FaPaperPlane /></button>
          </form>
        </div>
      )}
    </>
  );
}