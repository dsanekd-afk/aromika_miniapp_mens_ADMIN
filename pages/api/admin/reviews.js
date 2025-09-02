
import { STORE } from '../../../products'
export default function handler(req, res){
  const pass = req.headers['x-admin-pass']
  const real = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'aromika2025'
  if (pass !== real) return res.status(401).json({ ok:false, error:'unauthorized' })
  if (req.method === 'GET'){ return res.status(200).json({ items: STORE.reviews || [] }) }
  if (req.method === 'POST'){
    const { action, id } = req.body || {}
    if (action === 'approve'){ STORE.reviews = (STORE.reviews||[]).map(r => r.id===id ? { ...r, approved:true } : r); return res.status(200).json({ ok:true }) }
    if (action === 'delete'){ STORE.reviews = (STORE.reviews||[]).filter(r => r.id!==id); return res.status(200).json({ ok:true }) }
  }
  return res.status(405).json({ ok:false })
}
