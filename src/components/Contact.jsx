import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Code2 } from 'lucide-react'

const LinkedinIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
)

const GithubIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
)

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [result, setResult] = useState("")

  const onSubmit = async (event) => {
    event.preventDefault()
    setResult("Sending...")
    const formData = new FormData(event.target)

    // TODO: Replace with actual Web3Forms access key
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })
      const data = await response.json()
      if (data.success) {
        setResult("Message Sent Successfully!")
        event.target.reset()
      } else {
        setResult("Failed to send message.")
      }
    } catch (error) {
      setResult("Something went wrong.")
    }
  }
  
  return (
    <section className="section" id="contact" ref={ref} style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <div className="section-line" />
          <p className="section-subtitle">Open to new opportunities and collaborations</p>
        </div>
        <div className="contact-grid">
          <motion.div className="contact-info"
            initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}>
            <div className="contact-item">
              <div className="contact-item-icon"><Mail size={20} /></div>
              <div><div className="contact-item-label">Email</div><a href="mailto:nitinmishra1164@gmail.com" className="contact-item-value">nitinmishra1164@gmail.com</a></div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon"><Phone size={20} /></div>
              <div><div className="contact-item-label">Phone</div><div className="contact-item-value">+91-6261546181</div></div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon"><MapPin size={20} /></div>
              <div><div className="contact-item-label">Location</div><div className="contact-item-value">Rewa, Madhya Pradesh, India</div></div>
            </div>
            <div className="social-links">
              <a href="https://linkedin.com/in/nitin-mishra-970262222" target="_blank" rel="noreferrer" className="social-link"><LinkedinIcon size={20} /></a>
              <a href="https://github.com/nitinmishra28" target="_blank" rel="noreferrer" className="social-link"><GithubIcon size={20} /></a>
              <a href="https://leetcode.com/u/nitinmishra1164/" target="_blank" rel="noreferrer" className="social-link"><Code2 size={20} /></a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}>
            <form className="contact-form" onSubmit={onSubmit}>
              <input type="text" name="name" placeholder="Your Name" className="form-input" required />
              <input type="email" name="email" placeholder="Your Email" className="form-input" required />
              <textarea name="message" placeholder="Your Message" className="form-textarea" required></textarea>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', justifyContent: 'center' }}>Send Message</button>
              {result && <span style={{ fontSize: '0.85rem', color: 'var(--primary-light)', marginTop: '0.5rem', textAlign: 'center', display: 'block' }}>{result}</span>}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
