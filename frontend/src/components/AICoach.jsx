import React, { useState, useRef, useEffect } from 'react';

const AICoach = () => {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello Saransh! I am your AI Coach. How can I help you be more productive today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const fetchAIResponse = async (userMessage, currentHistory) => {
    try {
      const response = await fetch('http://127.0.0.1:5001/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history: currentHistory })
      });
      const data = await response.json();
      return data.response || "Sorry, I didn't understand that.";
    } catch (error) {
      console.error("AI Fetch Error:", error);
      return "Whoops! Couldn't connect to my brain (the server). Is the backend running?";
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);
    
    // Fetch response from real Gemini AI backend
    const aiText = await fetchAIResponse(input, messages);
    
    setMessages([...updatedMessages, { sender: 'ai', text: aiText }]);
    setIsTyping(false);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%', maxHeight: 'calc(100vh - 80px)' }}>
      <header style={{ marginBottom: '24px' }}>
        <h2>AI Productivity Coach 🧠</h2>
        <p>Get personalized advice and chat naturally about your workflow.</p>
      </header>

      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
        
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              style={{ 
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                background: msg.sender === 'user' ? 'linear-gradient(135deg, var(--primary), #818cf8)' : 'rgba(255,255,255,0.05)',
                padding: '12px 16px',
                borderRadius: '16px',
                borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px',
                borderBottomLeftRadius: msg.sender === 'ai' ? '4px' : '16px',
                maxWidth: '80%',
                border: msg.sender === 'ai' ? '1px solid var(--panel-border)' : 'none',
                boxShadow: msg.sender === 'user' ? '0 4px 15px var(--primary-glow)' : 'none',
                color: 'white',
                lineHeight: '1.5'
              }}
            >
              <p style={{ margin: 0 }}>{msg.text}</p>
            </div>
          ))}
          
          {isTyping && (
            <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '16px', borderBottomLeftRadius: '4px', border: '1px solid var(--panel-border)' }}>
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>Typing...</p>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form 
          onSubmit={handleSend}
          style={{ 
            display: 'flex', 
            gap: '12px', 
            padding: '16px', 
            borderTop: '1px solid var(--panel-border)',
            background: 'rgba(0,0,0,0.2)'
          }}
        >
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            style={{ 
              flex: 1, 
              padding: '12px 16px', 
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(0,0,0,0.4)',
              color: 'white',
              fontSize: '1rem',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0 24px' }}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default AICoach;
