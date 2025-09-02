
import Head from 'next/head'
import { useEffect, useState } from 'react'
import Header from '../components/Header'

function Stars({value=0}){ return <span>{'★'.repeat(value)}{'☆'.repeat(5-value)}</span> }

export default function Reviews(){
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [rating, setRating] = useState(5)

  const load = async () => {
    const res = await fetch('/api/reviews'); const data = await res.json(); setItems(data.items || [])
  }
  useEffect(()=>{ load() }, [])

  const submit = async () => {
    if (!name || !text) return alert('Заполните имя и отзыв')
    const res = await fetch('/api/reviews', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name, text, rating }) })
    const data = await res.json()
    if (data.ok){ alert('Спасибо! Отзыв отправлен на модерацию.'); setName(''); setText(''); setRating(5); load() } else { alert('Ошибка отправки') }
  }

  return (
    <>
      <Head><title>Отзывы — Aromika_Perfume</title></Head>
      <Header />
      <main className="container">
        <h2 className="title">Отзывы</h2>
        <div className="grid" style={{gridTemplateColumns:'1fr'}}>
          <div className="card">
            <h3 className="title">Оставить отзыв</h3>
            <input className="input" placeholder="Ваше имя" value={name} onChange={e=>setName(e.target.value)} />
            <textarea className="input" rows={4} placeholder="Ваш отзыв" value={text} onChange={e=>setText(e.target.value)} />
            <div>Оценка: {[1,2,3,4,5].map(i => (<button key={i} className="link" onClick={()=>setRating(i)}>{i} ★</button>))}</div>
            <button className="btn primary" onClick={submit}>Отправить</button>
          </div>

          <div className="card">
            <h3 className="title">Опубликованные отзывы</h3>
            {items.length===0 ? <p className="subtitle">Пока нет отзывов</p> : items.map((r)=> (
              <div key={r.id} style={{borderBottom:'1px solid rgba(255,255,255,.06)', padding:'10px 0'}}>
                <div style={{display:'flex',justifyContent:'space-between'}}><b>{r.name}</b> <Stars value={r.rating||5} /></div>
                <div className="subtitle">{new Date(r.createdAt).toLocaleDateString()}</div>
                <div>{r.text}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer>© Aromika_Perfume, 2023—{new Date().getFullYear()}</footer>
    </>
  )
}
