
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function Header() {
  const [qty, setQty] = useState(0)
  useEffect(() => {
    const stored = JSON.parse(typeof window!=='undefined' ? (localStorage.getItem('cart') || '[]') : '[]')
    setQty(stored.reduce((s, i) => s + (i.qty||1), 0))
    const handler = () => {
      const s = JSON.parse(localStorage.getItem('cart') || '[]')
      setQty(s.reduce((sum, i) => sum + (i.qty||1), 0))
    }
    window.addEventListener('cart:changed', handler)
    return () => window.removeEventListener('cart:changed', handler)
  }, [])

  return (
    <header>
      <div className="header-inner">
        <div className="brand">
          <Image src="/logo.png" alt="Aromika_Perfume" width={80} height={80} className="logo"/>
          <div className="brand-title">Aromika_Perfume</div>
        </div>
        <nav className="nav">
          <Link className="link" href="/">Каталог</Link>
          <Link className="link" href="/reviews">Отзывы</Link>
          <Link className="link" href="/about">О компании</Link>
          <Link className="link" href="/admin">Админка</Link>
          <Link className="link cart-link" href="/cart">
            Корзина
            {qty > 0 && <span className="cart-badge">{qty}</span>}
          </Link>
        </nav>
      </div>
    </header>
  )
}
