import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function MyItems() {
  const [items, setItems] = useState([])

  const load = () => {
    fetch('http://localhost/api/cabinet_items.php', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setItems(data))
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить этот фильм?')) return
    await fetch(`http://localhost/api/cabinet_item.php?id=${id}`, { method: 'DELETE', credentials: 'include' })
    load()
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1>Мои фильмы</h1>
        <Link to="/cabinet/items/create" style={{ padding: '10px', background: '#28a745', color: '#fff', textDecoration: 'none', borderRadius: '5px' }}>+ Добавить</Link>
      </div>
      <ul style={{ padding: 0, listStyle: 'none' }}>
        {items.map(item => (
          <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #ccc' }}>
            <span>{item.title} ({item.year})</span>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to={`/cabinet/items/edit/${item.id}`} style={{ color: '#007bff' }}>Ред.</Link>
              <button onClick={() => handleDelete(item.id)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>Удалить</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}