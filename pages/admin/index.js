
import Head from 'next/head'
import { useEffect, useState } from 'react'
import Header from '../../components/Header'

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'aromika2025'

export default function Admin(){
  const [ok, setOk] = useState(false)
  const [pass, setPass] = useState('')
  const [tab, setTab] = useState('products')
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({ name:'', subtitle:'', img:'', tag:'Мужской аромат', category:'men' })
  const [reviews, setReviews] = useState([])

  const headers = { 'Content-Type':'application/json', 'x-admin-pass': pass }

  const loadProducts = async () => { const r = await fetch('/api/admin/products', { headers }); const d = await r.json(); setProducts(d.items||[]) }
  const loadReviews = async () => { const r = await fetch('/api/admin/reviews', { headers }); const d = await r.json(); setReviews(d.items||[]) }

  const login = async () => {
    if (pass !== ADMIN_PASSWORD){ alert('Неверный пароль'); return }
    setOk(true); await Promise.all([loadProducts(), loadReviews()])
  }

  const addProduct = async () => {
    if (!form.name){ alert('Название обязательно'); return }
    const r = await fetch('/api/admin/products', { method:'POST', headers, body: JSON.stringify(form) })
    const d = await r.json(); if (d.ok){ setForm({ name:'', subtitle:'', img:'', tag:'Мужской аромат', category:'men' }); loadProducts() }
  }
  const removeProduct = async (name) => {
    if (!confirm('Удалить товар?')) return
    const r = await fetch('/api/admin/products', { method:'DELETE', headers, body: JSON.stringify({ name }) })
    const d = await r.json(); if (d.ok) loadProducts()
  }
  const approveReview = async (id) => { const r = await fetch('/api/admin/reviews', { method:'POST', headers, body: JSON.stringify({ action:'approve', id }) }); const d = await r.json(); if (d.ok) loadReviews() }
  const deleteReview = async (id) => {
    if (!confirm('Удалить отзыв?')) return
    const r = await fetch('/api/admin/reviews', { method:'POST', headers, body: JSON.stringify({ action:'delete', id }) }); const d = await r.json(); if (d.ok) loadReviews()
  }

  return (
    <>
      <Head><title>Админка — Aromika_Perfume</title></Head>
      <Header />
      <main className="container">
        <h2 className="title">Админ-панель</h2>
        {!ok ? (
          <div className="form" style={{maxWidth:420}}>
            <input className="input" type="password" placeholder="Пароль" value={pass} onChange={e=>setPass(e.target.value)} />
            <button className="btn primary" onClick={login}>Войти</button>
            <div className="subtitle">Пароль по умолчанию: <b>{ADMIN_PASSWORD}</b> (измените через <code>NEXT_PUBLIC_ADMIN_PASSWORD</code>)</div>
          </div>
        ) : (
          <>
            <div style={{display:'flex', gap:8, marginTop:8}}>
              <button className="link" onClick={()=>setTab('products')}>Товары</button>
              <button className="link" onClick={()=>setTab('reviews')}>Отзывы</button>
            </div>

            {tab==='products' && (
              <div className="grid" style={{gridTemplateColumns:'1fr'}}>
                <div className="card">
                  <h3 className="title">Добавить товар</h3>
                  <input className="input" placeholder="Название" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
                  <input className="input" placeholder="Подзаголовок (семейство)" value={form.subtitle} onChange={e=>setForm({...form, subtitle:e.target.value})} />
                  <input className="input" placeholder="URL изображения (или /bottles/...)" value={form.img} onChange={e=>setForm({...form, img:e.target.value})} />
                  <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
                    <select className="input" value={form.tag} onChange={e=>setForm({...form, tag:e.target.value})}>
                      <option>Мужской аромат</option>
                      <option>Женский аромат</option>
                      <option>Unisex</option>
                    </select>
                    <select className="input" value={form.category} onChange={e=>setForm({...form, category:e.target.value})}>
                      <option value="men">men</option>
                      <option value="women">women</option>
                      <option value="unisex">unisex</option>
                    </select>
                  </div>
                  <button className="btn primary" onClick={addProduct}>Добавить</button>
                </div>

                <div className="card">
                  <h3 className="title">Список товаров</h3>
                  {products.length===0 ? <p className="subtitle">Пусто</p> : (
                    <table className="table">
                      <thead><tr><th>Название</th><th>Категория</th><th>Тег</th><th></th></tr></thead>
                      <tbody>
                        {products.map(p => (
                          <tr key={p.name}>
                            <td>{p.name}</td><td>{p.category}</td><td>{p.tag}</td>
                            <td><button className="btn" onClick={()=>removeProduct(p.name)}>Удалить</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {tab==='reviews' && (
              <div className="grid" style={{gridTemplateColumns:'1fr'}}>
                <div className="card">
                  <h3 className="title">Новые отзывы (на модерации)</h3>
                  {reviews.filter(r=>!r.approved).length===0 ? <p className="subtitle">Нет новых отзывов</p> : reviews.filter(r=>!r.approved).map(r => (
                    <div key={r.id} style={{borderBottom:'1px solid rgba(255,255,255,.06)', padding:'10px 0'}}>
                      <b>{r.name}</b> — {r.rating} ★
                      <div>{r.text}</div>
                      <div className="subtitle">{new Date(r.createdAt).toLocaleString()}</div>
                      <div style={{display:'flex', gap:8, marginTop:6}}>
                        <button className="btn primary" onClick={()=>approveReview(r.id)}>Опубликовать</button>
                        <button className="btn" onClick={()=>deleteReview(r.id)}>Удалить</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card">
                  <h3 className="title">Опубликованные отзывы</h3>
                  {reviews.filter(r=>r.approved).length===0 ? <p className="subtitle">Пока нет опубликованных</p> : reviews.filter(r=>r.approved).map(r => (
                    <div key={r.id} style={{borderBottom:'1px solid rgba(255,255,255,.06)', padding:'10px 0'}}>
                      <b>{r.name}</b> — {r.rating} ★
                      <div>{r.text}</div>
                      <div className="subtitle">{new Date(r.createdAt).toLocaleString()}</div>
                      <div style={{display:'flex', gap:8, marginTop:6}}>
                        <button className="btn" onClick={()=>deleteReview(r.id)}>Удалить</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>
      <footer>© Aromika_Perfume, 2023—{new Date().getFullYear()}</footer>
    </>
  )
}
