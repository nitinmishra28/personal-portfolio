import { motion } from 'framer-motion'
import { ThumbsUp } from 'lucide-react'

const posts = [
  {
    content:
      'Completed 50+ days of consistent problem solving on LeetCode in 2026! This journey taught me: Consistency > motivation, Thinking patterns matter more than memorizing, Debugging is where real learning happens. Next goal: 100 days streak! 🚀',
    tags: ['#DSA', '#LeetCode', '#Consistency'],
    date: '1 month ago',
    likes: 12,
    image: '/images/leetcode.png',
  },
  {
    content:
      'How Python Manages Memory Automatically – Garbage Collection 🧠\nPython mainly manages this using two techniques: Reference Counting and Generational Garbage Collection. Always fascinating to learn what happens behind the scenes in Python.',
    tags: ['#Python', '#BackendDevelopment', '#GarbageCollection'],
    date: '2 months ago',
    likes: 6,
    image: null,
  },
  {
    content:
      '🚀 Just wrapped up implementing Role-Based Access Control (RBAC) using React + Flask API. Instead of assigning permissions one by one, you simply assign users a role. Simple, scalable, and secure. Big wins: Better security, Scales easily, Cleaner UI.',
    tags: ['#RBAC', '#AccessControl', '#ReactJS', '#FlaskAPI'],
    date: '9 months ago',
    likes: 9,
    image: null,
  },
  {
    content:
      '🚀 Just wrapped up implementing Single Sign-On (SSO) with Vite + React (frontend) and Python (backend)! Dived into integrating Microsoft SSO using MSAL to securely authenticate users and manage tokens.',
    tags: ['#SSO', '#MSAL', '#Authentication', '#Python'],
    date: '10 months ago',
    likes: 18,
    image: null,
  },
]

export default function Activity() {
  return (
    <section className="section" id="writing">
      <div className="container">
        <div className="section-header-editorial">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Engineering Notes
            </div>
            <h2 className="section-title">Recent Writing &amp; Activity</h2>
          </div>
          <p className="section-subtitle">
            Technical learnings, architecture notes, and updates from LinkedIn.
          </p>
        </div>

        <div className="posts-grid">
          {posts.map((post, idx) => (
            <motion.article
              key={idx}
              className="post-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <div>
                <div className="post-top" style={{ marginBottom: '0.85rem' }}>
                  <div className="post-author-row">
                    <div className="post-avatar">NM</div>
                    <span className="post-author">Nitin Mishra</span>
                  </div>
                  <span className="post-date">{post.date}</span>
                </div>

                <p className="post-body">{post.content}</p>

                {post.image && (
                  <div style={{ marginTop: '0.9rem' }}>
                    <img
                      src={post.image}
                      alt="Post attachment"
                      className="post-image"
                    />
                  </div>
                )}
              </div>

              <div className="post-bottom">
                <div className="post-tags">
                  {post.tags.map((tag) => (
                    <span key={tag} className="post-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="post-likes">
                  <ThumbsUp size={13} /> {post.likes}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
