import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MessageSquare, ThumbsUp, Share2 } from 'lucide-react'

const posts = [
  {
    content: "Completed 50+ days of consistent problem solving on LeetCode in 2026! This journey taught me: Consistency > motivation, Thinking patterns matter more than memorizing, Debugging is where real learning happens. Next goal: 100 days streak! 🚀",
    tags: ["#DSA", "#LeetCode", "#Consistency"],
    date: "1 month ago",
    likes: 12,
    image: "/images/leetcode.png"
  },
  {
    content: "How Python Manages Memory Automatically – Garbage Collection 🧠\nPython mainly manages this using two techniques: Reference Counting and Generational Garbage Collection. Always fascinating to learn what happens behind the scenes in Python.",
    tags: ["#Python", "#BackendDevelopment", "#GarbageCollection"],
    date: "2 months ago",
    likes: 6,
    image: null
  },
  {
    content: "🚀 Just wrapped up implementing Role-Based Access Control (RBAC) using React + Flask API. Instead of assigning permissions one by one, you simply assign users a role. Simple, scalable, and secure. Big wins: Better security, Scales easily, Cleaner UI.",
    tags: ["#RBAC", "#AccessControl", "#ReactJS", "#FlaskAPI"],
    date: "9 months ago",
    likes: 9,
    image: null
  },
  {
    content: "🚀 Just wrapped up implementing Single Sign-On (SSO) with Vite + React (frontend) and Python (backend)! Dived into integrating Microsoft SSO using MSAL to securely authenticate users and manage tokens.",
    tags: ["#SSO", "#MSAL", "#Authentication", "#Python"],
    date: "10 months ago",
    likes: 18,
    image: null
  }
]

export default function Activity() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  
  return (
    <section className="section" id="activity" ref={ref} style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Recent <span>Activity</span></h2>
          <div className="section-line" />
          <p className="section-subtitle">Insights, learnings, and updates from LinkedIn</p>
        </div>
        
        <div className="posts-grid">
          {posts.map((post, idx) => (
            <motion.div 
              className="post-card" 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="post-header">
                <div className="post-avatar">NM</div>
                <div className="post-meta">
                  <div className="post-author">Nitin Mishra</div>
                  <div className="post-date">{post.date}</div>
                </div>
              </div>
              <div className="post-body">
                <p>{post.content}</p>
                <div className="post-tags">
                  {post.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
                {post.image && (
                  <div className="post-image-container">
                    <img src={post.image} alt="Post attachment" className="post-image" />
                  </div>
                )}
              </div>
              <div className="post-footer">
                <div className="post-action"><ThumbsUp size={16} /> {post.likes} Likes</div>
                <div className="post-action"><MessageSquare size={16} /> Comment</div>
                <div className="post-action"><Share2 size={16} /> Share</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
