import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CornerDownLeft } from 'lucide-react'

const suggestions = [
  'What is your tech stack?',
  'Tell me about KARMADA AI',
  'How many years of experience?',
  'Download resume',
]

export default function ChatBubble({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([
    {
      text: "Hi! I'm Nitin's AI Assistant. Ask me anything about his experience, skills, or projects.",
      sender: 'bot',
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  // Cmd+I / Ctrl+I shortcut to toggle Editorial AI Copilot
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'i') {
        e.preventDefault()
        onToggle((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onToggle])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSend = async (text = input) => {
    if (!text.trim() || isTyping) return

    setInput('')
    setMessages((prev) => [...prev, { text, sender: 'user' }])
    setIsTyping(true)

    try {
      const apiUrl = import.meta.env.VITE_API_URL || ''
      const res = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })

      const data = await res.json()
      setMessages((prev) => [...prev, { text: data.reply, sender: 'bot' }])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          text: "Sorry, I'm having trouble connecting right now. Please try again later.",
          sender: 'bot',
        },
      ])
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            className="chat-bubble-btn"
            onClick={() => onToggle(true)}
            aria-label="Open AI Copilot (Cmd+I)"
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="chat-bubble-dot" />
            <span>Ask AI</span>
            <span className="chat-bubble-kbd">⌘I</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chat-header">
              <div className="chat-header-left">
                <div className="chat-avatar">AI</div>
                <div>
                  <div className="chat-header-title">Ask about Nitin</div>
                  <div className="chat-header-sub">● AI Assistant · Online</div>
                </div>
              </div>
              <button
                type="button"
                className="chat-close"
                onClick={() => onToggle(false)}
                aria-label="Close AI Copilot"
              >
                <X size={18} />
              </button>
            </div>

            <div className="chat-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`chat-msg ${msg.sender}`}>
                  {msg.text}
                </div>
              ))}
              {isTyping && (
                <div className="chat-msg bot">
                  <span className="typing-dots">
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length === 1 && (
              <div className="chat-suggestions">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="chat-suggestion"
                    onClick={() => handleSend(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div className="chat-input-area">
              <div className="chat-command-bar">
                <input
                  type="text"
                  className="chat-input"
                  placeholder="Ask Nitin's copilot..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button
                  type="button"
                  className="chat-send"
                  onClick={() => handleSend()}
                  disabled={isTyping}
                  aria-label="Send message"
                >
                  <CornerDownLeft size={12} /> Send
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
