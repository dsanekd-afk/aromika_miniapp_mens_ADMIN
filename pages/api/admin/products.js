
import { STORE, COMMON_SIZES } from '../../../products'
export default function handler(req, res){
  const pass = req.headers['x-admin-pass']
  const real = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'aromika2025'
  if (pass !== real) return res.status(401).json({ ok:false, error:'unauthorized' })
  if (req.method === 'GET'){ return res.status(200).json({ items: STORE.products || [] }) }
  if (req.method === 'POST'){
    const { name, subtitle='', img='', tag='Unisex', category='unisex' } = req.body || {}
    if (!name) return res.status(400).json({ ok:false, error:'name required' })
    STORE.products.push({ name, subtitle, img: img || '/bottles/bottle-unisex.png', tag, category, sizes: COMMON_SIZES })
    return res.status(200).json({ ok:true })
  }
  if (req.method === 'DELETE'){
    const { name } = req.body || {}
    STORE.products = (STORE.products||[]).filter(p => p.name !== name)
    return res.status(200).json({ ok:true })
  }
  return res.status(405).json({ ok:false })
}
