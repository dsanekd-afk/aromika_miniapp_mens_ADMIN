
import Head from 'next/head'
import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import { STORE } from '../products'
import Link from 'next/link'

const TABS = [
  { key:'all', title:'Все' },
  { key:'men', title:'Мужские' },
  { key:'women', title:'Женские' },
  { key:'unisex', title:'Unisex' },
]

export default function Home() {
  const [cart, setCart] = useState([])
  const [selected, setSelected] = useState({})
  const [visible, setVisible] = useState(6)
  const [tab, setTab] = useState('all')

  useEffect(() => { const tg = window?.Telegram?.WebApp; tg?.ready?.() }, [])

  const addToCart = (name) => {
    const sel = selected[name]
    if (!sel) { alert('Выберите объём'); return }
    const item = { name, size: sel.label, price: sel.price, qty: 1 }
    const current = JSON.parse(localStorage.getItem('cart') || '[]')
    current.push(item)
    localStorage.setItem('cart', JSON.stringify(current))
    setCart(current)
    window.dispatchEvent(new Event('cart:changed'))
  }

  const chooseSize = (productName, s) => setSelected(prev => ({ ...prev, [productName]: { label: s.label, price: s.price } }))

  const products = useMemo(() => {
    const list = STORE.products || []
    if (tab==='all') return list
    return list.filter(p => p.category===tab)
  }, [tab])

  return (
    <>
      <Head><title>Aromika_Perfume — Каталог</title><meta name="viewport" content="width=device-width, initial-scale=1" /></Head>
      <Header />
      <main className="container">
        <section className="hero">
          <img src="/logo.png" alt="Aromika" className="logo" />
          <h1>Премиальные масляные духи</h1>
          <p>Каталог ароматов</p>
          <div style={{display:'flex', gap:8, flexWrap:'wrap', justifyContent:'center', marginTop:12}}>
            {TABS.map(t=> (<button key={t.key} className="link" onClick={()=>setTab(t.key)}>{t.title}</button>))}
            <Link href="/reviews" className="cta">Отзывы</Link>
          </div>
        </section>

        <div className="notice">⚜️ Ароматы Aromika_Perfume созданы по мотивам известных брендов. ❗ Не являются оригинальной продукцией.</div>

        <div id="catalog" className="grid">
          {products.slice(0, visible).map((p) => (
            <ProductCard key={p.name} name={p.name} subtitle={p.subtitle} img={p.img} sizes={p.sizes} tag={p.tag} onChoose={(s) => chooseSize(p.name, s)} onAdd={() => addToCart(p.name)} />
          ))}
        </div>

        {visible < products.length && (<button className="add" style={{display:'block', margin:'16px auto'}} onClick={() => setVisible(v => v + 6)}>Показать ещё</button>)}
      </main>
      <footer>© Aromika_Perfume, 2023—{new Date().getFullYear()}</footer>
    </>
  )
}
