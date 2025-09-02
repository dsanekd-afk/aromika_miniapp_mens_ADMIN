
import { STORE } from '../../products'
export default function handler(req, res){
  if (req.method === 'GET'){ return res.status(200).json({ items: (STORE.reviews||[]).filter(r=>r.approved) }) }
  if (req.method === 'POST'){
    const { name, text, rating=5 } = req.body || {}
    const id = Date.now()
    STORE.reviews.push({ id, name, text, rating, approved:false, createdAt: new Date().toISOString() })
    return res.status(200).json({ ok:true })
  }
  return res.status(405).json({ ok:false })
}
