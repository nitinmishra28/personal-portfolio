import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send } from 'lucide-react'

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Nitin's AI Assistant. Ask me anything about his experience, skills, or projects!", sender: 'bot' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSend = async (text = input) => {
    if (!text.trim()) return
    
    setInput('')
    setMessages(prev => [...prev, { text, sender: 'user' }])
    setIsTyping(true)
    
    try {
      // Proxy handles /api routing to localhost:3001 in local dev
      // VITE_API_URL handles routing to Render backend in production
      const apiUrl = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      })
      
      const data = await res.json()
      setMessages(prev => [...prev, { text: data.reply, sender: 'bot' }])
    } catch (error) {
      setMessages(prev => [...prev, { text: "Sorry, I'm having trouble connecting right now. Please try again later.", sender: 'bot' }])
    } finally {
      setIsTyping(false)
    }
  }

  const suggestions = [
    "What is your tech stack?",
    "Tell me about KARMADA AI",
    "How many years of experience?",
    "Download resume"
  ]

  return (
    <>
      <button className="chat-bubble-btn" onClick={() => setIsOpen(true)} style={{ display: isOpen ? 'none' : 'flex' }}>
        <MessageSquare size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div className="chat-panel"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <div className="chat-header">
              <div className="chat-header-left">
                <div className="avatar">AI</div>
                <div>
                  <div className="chat-header-title">Ask about Nitin</div>
                  <div className="chat-header-sub">Online</div>
                </div>
              </div>
              <button className="chat-close" onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="chat-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`chat-msg ${msg.sender}`}>
                  {msg.text}
                </div>
              ))}
              {isTyping && (
                <div className="chat-msg bot typing">
                  <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length === 1 && (
              <div className="chat-suggestions">
                {suggestions.map((s, i) => (
                  <div key={i} className="chat-suggestion" onClick={() => handleSend(s)}>
                    {s}
                  </div>
                ))}
              </div>
            )}

            <div className="chat-input-area">
              <input 
                type="text" 
                className="chat-input" 
                placeholder="Ask something..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button className="chat-send" onClick={() => handleSend()}>
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
