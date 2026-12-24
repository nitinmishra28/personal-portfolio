export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Nitin Mishra. All rights reserved.</span>
        <span className="mono">Built with React 19 · Vite · FastAPI</span>
      </div>
    </footer>
  )
}
