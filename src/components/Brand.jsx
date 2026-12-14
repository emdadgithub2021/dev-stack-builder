import { Code2 } from 'lucide-react'

export default function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#home" aria-label="Dev Stack home">
      <span className="brand-mark"><Code2 size={20} strokeWidth={2.4} /></span>
      <span className="brand-name">Dev <span>Stack</span></span>
    </a>
  )
}