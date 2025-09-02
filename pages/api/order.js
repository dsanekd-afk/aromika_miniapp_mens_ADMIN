
export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).json({ ok:false, error:'Method not allowed' })
  try{
    const { items=[], name, phone, userId } = req.body || {}
    const token = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_OWNER_CHAT_ID
    if (!token || !chatId) return res.status(500).json({ ok:false, error:'Missing TELEGRAM envs' })
    const total = items.reduce((s,i)=> s + (i.price||0) * (i.qty||1), 0)
    const lines = items.map(i => `• ${i.name} — ${i.size} ×${i.qty||1} = ${ (i.price||0)*(i.qty||1)} ₽`).join('\\n')
    const text = `🛒 *Новый заказ*\\nИмя: ${name}\\nТелефон: ${phone}\\nTelegram ID: ${userId||'-'}\\n\\n${lines}\\n\\nИтого: *${total} ₽*`
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ chat_id: chatId, text, parse_mode:'Markdown' })
    })
    return res.status(200).json({ ok:true })
  }catch(e){
    console.error(e); return res.status(500).json({ ok:false, error:String(e) })
  }
}
