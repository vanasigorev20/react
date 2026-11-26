import { useEffect, useState } from 'react'
import ItemCard from '../components/ItemCard'

export default function ItemsPage() {
  const [items, setItems] = useState([])

  useEffect(() => {
    fetch('http://localhost/api/items.php', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setItems(data))
  }, [])

  return (
    <div>
      <h1>Каталог фильмов</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
        {items.map(item => <ItemCard key={item.id} item={item} />)}
      </div>
    </div>
  )
}