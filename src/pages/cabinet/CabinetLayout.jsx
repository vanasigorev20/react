import { Outlet, NavLink } from 'react-router-dom'

export default function CabinetLayout() {
  return (
    <div style={{ display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
      <aside style={{ minWidth: '200px', background: '#f4f4f4', padding: '15px', borderRadius: '8px' }}>
        <h3>Меню ЛК</h3>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <li><NavLink to="/cabinet" end style={({isActive}) => ({ color: isActive ? '#007bff' : '#333', fontWeight: isActive ? 'bold' : 'normal' })}>Главная ЛК</NavLink></li>
          <li><NavLink to="/cabinet/items" style={({isActive}) => ({ color: isActive ? '#007bff' : '#333', fontWeight: isActive ? 'bold' : 'normal' })}>Мои фильмы</NavLink></li>
          <li><NavLink to="/cabinet/items/create" style={({isActive}) => ({ color: isActive ? '#007bff' : '#333', fontWeight: isActive ? 'bold' : 'normal' })}>Добавить фильм</NavLink></li>
          <li><NavLink to="/cabinet/profile" style={({isActive}) => ({ color: isActive ? '#007bff' : '#333', fontWeight: isActive ? 'bold' : 'normal' })}>Профиль</NavLink></li>
          <li><NavLink to="/cabinet/change-password" style={({isActive}) => ({ color: isActive ? '#007bff' : '#333', fontWeight: isActive ? 'bold' : 'normal' })}>Сменить пароль</NavLink></li>
        </ul>
      </aside>
      <div style={{ flex: 1, minWidth: '300px' }}>
        <Outlet /> {/* Здесь будут страницы ЛК */}
      </div>
    </div>
  )
}