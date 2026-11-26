import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ItemDetailsPage() {
  const { id } = useParams()
  const [item, setItem] = useState(null)

  useEffect(() => {
    fetch(`http://localhost/api/item.php?id=${id}`, { credentials: 'include' })
      .then(res => res.json())
      .then(data => setItem(data))
  }, [id])

  if (!item) return <p>Загрузка...</p>

  return (
    <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginTop: '20px' }}>
      <img src={item.poster} alt={item.title} style={{ width: '300px', borderRadius: '10px' }} />
      <div>
        <h1>{item.title}</h1>
        <p><strong>Год:</strong> {item.year}</p>
        <p>{item.description}</p>
        <Link to="/items">← Назад в каталог</Link>
      </div>
    </div>
  )
}