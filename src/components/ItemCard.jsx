import { Link } from 'react-router-dom'

export default function ItemCard({ item }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', width: '220px', background: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      
      {/* Блок с картинкой. Если ссылка битая, показывается заглушка */}
      <div style={{ width: '100%', height: '320px', background: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <img 
          src={item.poster} 
          alt={item.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} 
          onError={(e) => { e.target.style.display = 'none' }} 
        />
        <span style={{ color: '#fff', fontSize: '48px', zIndex: 1 }}>🎬</span>
      </div>

      <div style={{ padding: '10px' }}>
        <h3 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>{item.title}</h3>
        <p style={{ margin: '0 0 10px 0', color: '#666' }}>{item.year} г.</p>
        <Link to={`/items/${item.id}`} style={{ display: 'inline-block', padding: '5px 10px', background: '#007bff', color: '#fff', textDecoration: 'none', borderRadius: '4px' }}>Подробнее</Link>
      </div>
    </div>
  )
}