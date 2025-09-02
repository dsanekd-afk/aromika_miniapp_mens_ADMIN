
export const COMMON_SIZES = [
  { label: '10 мл', price: 600 },
  { label: '20 мл', price: 1100 },
  { label: '30 мл', price: 1500 },
  { label: '50 мл', price: 2400 },
  { label: 'Ароматизатор 6 мл', price: 450 },
  { label: 'Диффузор 50 мл', price: 1900 },
]

export const SEED_PRODUCTS = [
  { name: 'Giorgio Armani / CODE', subtitle: 'Восточные фужерные', img: '/bottles/bottle-men.png', sizes: COMMON_SIZES, tag:'Мужской аромат', category:'men' },
  { name: 'Versace / Eros', subtitle: 'Фужерные', img: '/bottles/bottle-men.png', sizes: COMMON_SIZES, tag:'Мужской аромат', category:'men' },
  { name: 'Dior / J\\'adore', subtitle: 'Цветочные', img: '/bottles/bottle-women.png', sizes: COMMON_SIZES, tag:'Женский аромат', category:'women' },
  { name: 'Maison Francis / Baccarat Rouge 540', subtitle: 'Унисекс', img: '/bottles/bottle-unisex.png', sizes: COMMON_SIZES, tag:'Unisex', category:'unisex' },
]

export const STORE = {
  products: [...SEED_PRODUCTS],
  reviews: [
    { id: 1, name:'Анна', rating:5, text:'Очень понравились ароматы! Долговечные и благородные.', approved:true, createdAt: new Date().toISOString() },
  ]
}
