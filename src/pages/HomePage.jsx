import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ItemCard from '../components/ItemCard'

export default function HomePage() {
  const [items, setItems] = useState([])

  useEffect(() => {
    fetch('http://localhost/api/items.php?limit=5', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div>
      <div style={{ textAlign: 'center', margin: '40px 0', padding: '40px', background: '#f8f9fa', borderRadius: '8px' }}>
        <h1>Добро пожаловать в Кино-Каталог!</h1>
        <p>Лучшие фильмы в одном месте. Смотрите, добавляйте, обсуждайте.</p>
        <Link to="/items" style={{ padding: '10px 20px', background: '#28a745', color: '#fff', textDecoration: 'none', borderRadius: '5px', display: 'inline-block', marginTop: '15px' }}>Перейти в каталог</Link>
      </div>
      <h2>Популярные фильмы</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
        {items.map(item => <ItemCard key={item.id} item={item} />)}
      </div>
    </div>
  )
}