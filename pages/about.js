
import Head from 'next/head'
import Header from '../components/Header'

export default function About(){
  return (
    <>
      <Head><title>О компании — Aromika_Perfume</title></Head>
      <Header />
      <main className="container">
        <section className="hero">
          <img src="/logo.png" className="logo" alt="Aromika" />
          <h1>О компании Aromika_Perfume</h1>
          <p>Премиальные масляные духи по мотивам известных брендов</p>
        </section>
        <div className="notice" style={{maxWidth:800}}>
          🌿 Компания <b>Aromika_Perfume</b> работает с <b>2023</b> года. Мы создаём ароматы по мотивам известных брендов
          и поставляем только качественный продукт нашим клиентам. 💎 Наш приоритет — сочетание премиального качества и доступной цены.
        </div>
      </main>
      <footer>© Aromika_Perfume, 2023—{new Date().getFullYear()}</footer>
    </>
  )
}
