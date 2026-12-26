import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, Phone, MapPin, Code2, Copy, Check } from 'lucide-react'
import MagneticButton from './MagneticButton'
import SpotlightCard from './SpotlightCard'
import { ContactThreeBackdrop } from './ThreeBackdrop'

gsap.registerPlugin(ScrollTrigger)

const LinkedinIcon = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const GithubIcon = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

export default function Contact() {
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.gsap-contact-col', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        })
      }, sectionRef)
      return () => ctx.revert()
    })
    return () => mm.revert()
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('nitinmishra1164@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setResult('Sending...')
    const formData = new FormData(event.target)
    formData.append('access_key', import.meta.env.VITE_WEB3FORMS_KEY)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()
      if (data.success) {
        setResult('Message Sent Successfully!')
        event.target.reset()
      } else {
        setResult('Failed to send message.')
      }
    } catch {
      setResult('Something went wrong.')
    }
  }

  return (
    <section
      className="section section-subtle section-with-canvas"
      id="contact"
      ref={sectionRef}
    >
      <ContactThreeBackdrop />

      <div className="container section-canvas-content">
        <div className="section-header-editorial">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Get In Touch
            </div>
            <h2 className="section-title">Let&apos;s build something reliable.</h2>
          </div>
          <p className="section-subtitle">
            Open to full-stack, backend systems, and AI engineering opportunities.
          </p>
        </div>

        <div className="contact-grid">
          <div className="gsap-contact-col">
            <div className="contact-card-list">
              <SpotlightCard className="contact-item">
                <div className="contact-item-left">
                  <div className="contact-icon-box">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="contact-label">Email</div>
                    <a
                      href="mailto:nitinmishra1164@gmail.com"
                      className="contact-value"
                    >
                      nitinmishra1164@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className={`copy-btn${copied ? ' copied' : ''}`}
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <>
                      <Check size={13} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy
                    </>
                  )}
                </button>
              </SpotlightCard>

              <SpotlightCard className="contact-item">
                <div className="contact-item-left">
                  <div className="contact-icon-box">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="contact-label">Phone</div>
                    <div className="contact-value mono">+91-6261546181</div>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="contact-item">
                <div className="contact-item-left">
                  <div className="contact-icon-box">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="contact-label">Location</div>
                    <div className="contact-value">Rewa, Madhya Pradesh, India</div>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            <div className="social-row">
              <a
                href="https://linkedin.com/in/nitin-mishra-970262222"
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <LinkedinIcon size={16} /> LinkedIn
              </a>
              <a
                href="https://github.com/nitinmishra28"
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <GithubIcon size={16} /> GitHub
              </a>
              <a
                href="https://leetcode.com/u/nitinmishra1164/"
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <Code2 size={16} /> LeetCode
              </a>
            </div>
          </div>

          <div className="gsap-contact-col">
            <SpotlightCard as="form" className="contact-form" onSubmit={onSubmit}>
              <div className="form-field">
                <label className="form-label" htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about the role, system, or project..."
                  className="form-textarea"
                  required
                />
              </div>
              <MagneticButton
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
                strength={0.18}
              >
                Send Message
              </MagneticButton>
              {result && <div className="form-status">{result}</div>}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  )
}
