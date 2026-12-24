import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  CornerDownLeft,
  Copy,
  Download,
  Sparkles,
  Compass,
  Check,
} from 'lucide-react'

export default function CommandPalette({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [aiReply, setAiReply] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setActiveIndex(0)
      setTimeout(() => inputRef.current?.focus(), 20)
    } else {
      setAiReply('')
    }
  }, [isOpen])

  const askAi = async (promptText) => {
    const text = (promptText || query).trim()
    if (!text || aiLoading) return
    setAiLoading(true)
    setAiReply('')
    try {
      const apiUrl = import.meta.env.VITE_API_URL || ''
      const res = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
      const data = await res.json()
      setAiReply(data.reply || 'No response received from /api/chat.')
    } catch {
      setAiReply(
        'Backend /api/chat is offline. Start the Express server on port 3001 to run live AI queries.'
      )
    } finally {
      setAiLoading(false)
    }
  }

  const baseItems = useMemo(
    () => [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Go to Home',
        hint: '#home',
        icon: Compass,
        action: () => onNavigate('#home'),
      },
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Go to Engineering Track Record',
        hint: '#work',
        icon: Compass,
        action: () => onNavigate('#work'),
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Go to Live System Deck (KARMADA AI & DIGI-ADHYANN)',
        hint: '#projects',
        icon: Compass,
        action: () => onNavigate('#projects'),
      },
      {
        id: 'nav-systems',
        group: 'Navigate',
        label: 'Go to System Architecture & Stack',
        hint: '#systems',
        icon: Compass,
        action: () => onNavigate('#systems'),
      },
      {
        id: 'nav-writing',
        group: 'Navigate',
        label: 'Go to Recent Writing & Activity',
        hint: '#writing',
        icon: Compass,
        action: () => onNavigate('#writing'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Go to Contact',
        hint: '#contact',
        icon: Compass,
        action: () => onNavigate('#contact'),
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copiedEmail
          ? 'Copied nitinmishra1164@gmail.com!'
          : 'Copy Email (nitinmishra1164@gmail.com)',
        hint: 'Clipboard',
        icon: copiedEmail ? Check : Copy,
        keepOpen: true,
        action: async () => {
          try {
            await navigator.clipboard.writeText('nitinmishra1164@gmail.com')
            setCopiedEmail(true)
            setTimeout(() => setCopiedEmail(false), 2000)
          } catch {
            // Clipboard blocked
          }
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: 'Nitin_Mishra_Resume.pdf',
        icon: Download,
        action: () => {
          const link = document.createElement('a')
          link.href = '/Nitin_Mishra_Resume.pdf'
          link.download = 'Nitin_Mishra_Resume.pdf'
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
        },
      },
      {
        id: 'ai-karmada',
        group: "Ask Nitin's AI",
        label: 'Ask AI: Explain KARMADA AI dual-path refresh engine',
        hint: 'POST /api/chat',
        icon: Sparkles,
        keepOpen: true,
        action: () => askAi('Explain KARMADA AI dual-path refresh engine'),
      },
      {
        id: 'ai-stack',
        group: "Ask Nitin's AI",
        label: 'Ask AI: Summarize GenAI, FastAPI & AWS ECS stack',
        hint: 'POST /api/chat',
        icon: Sparkles,
        keepOpen: true,
        action: () => askAi('Summarize GenAI, FastAPI & AWS ECS stack'),
      },
    ],
    [copiedEmail, onNavigate]
  )

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    const matches = q
      ? baseItems.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.hint.toLowerCase().includes(q) ||
            item.group.toLowerCase().includes(q)
        )
      : baseItems

    if (q) {
      return [
        {
          id: 'ai-custom',
          group: "Ask Nitin's AI",
          label: `Ask Nitin's AI: "${query.trim()}"`,
          hint: 'POST /api/chat',
          icon: Sparkles,
          keepOpen: true,
          action: () => askAi(query),
        },
        ...matches,
      ]
    }
    return matches
  }, [query, baseItems])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) =>
        filteredItems.length ? (prev + 1) % filteredItems.length : 0
      )
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) =>
        filteredItems.length
          ? (prev - 1 + filteredItems.length) % filteredItems.length
          : 0
      )
    } else if (e.key === 'Enter' && filteredItems[activeIndex]) {
      e.preventDefault()
      const selected = filteredItems[activeIndex]
      selected.action()
      if (!selected.keepOpen) onClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cmdk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
        >
          <motion.div
            className="cmdk-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Engineer Command Palette"
            initial={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            <div className="cmdk-search-row">
              <Search size={17} color="#71717A" />
              <input
                ref={inputRef}
                type="text"
                className="cmdk-input"
                placeholder="Type a command, jump to section, or ask Nitin's AI..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className="cmdk-esc-pill"
                onClick={onClose}
              >
                ESC
              </button>
            </div>

            <div className="cmdk-body">
              {filteredItems.map((item, idx) => {
                const Icon = item.icon
                const prevGroup = idx > 0 ? filteredItems[idx - 1].group : null
                const showGroup = item.group !== prevGroup
                return (
                  <div key={item.id}>
                    {showGroup && (
                      <div className="cmdk-group-label">{item.group}</div>
                    )}
                    <button
                      type="button"
                      className={`cmdk-item${idx === activeIndex ? ' active' : ''}`}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        item.action()
                        if (!item.keepOpen) onClose()
                      }}
                    >
                      <span className="cmdk-item-left">
                        <span className="cmdk-item-icon">
                          <Icon size={15} />
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <span className="cmdk-item-hint">{item.hint}</span>
                    </button>
                  </div>
                )
              })}

              {(aiLoading || aiReply) && (
                <div className="cmdk-ai-reply">
                  <div className="cmdk-ai-reply-head">
                    {aiLoading ? 'Querying /api/chat...' : "Ask Nitin's AI · Response"}
                  </div>
                  <div>
                    {aiLoading
                      ? 'Generating response from Nitin’s portfolio context...'
                      : aiReply}
                  </div>
                </div>
              )}
            </div>

            <div className="cmdk-footer">
              <span>↑↓ Navigate · ↵ Run · ESC Close</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
