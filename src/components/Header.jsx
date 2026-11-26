import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <header style={{ background: '#222', color: '#fff', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
      <h2><Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>🎬 Кино-Каталог</Link></h2>
      <nav style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <NavLink to="/" style={({isActive}) => ({ color: isActive ? '#4CAF50' : '#fff', textDecoration: 'none' })}>Главная</NavLink>
        <NavLink to="/items" style={({isActive}) => ({ color: isActive ? '#4CAF50' : '#fff', textDecoration: 'none' })}>Каталог</NavLink>
        <NavLink to="/about" style={({isActive}) => ({ color: isActive ? '#4CAF50' : '#fff', textDecoration: 'none' })}>О проекте</NavLink>
        <NavLink to="/contacts" style={({isActive}) => ({ color: isActive ? '#4CAF50' : '#fff', textDecoration: 'none' })}>Контакты</NavLink>
        
        {user ? (
          <>
            <NavLink to="/cabinet" style={({isActive}) => ({ color: isActive ? '#4CAF50' : '#ff9800', textDecoration: 'none', fontWeight: 'bold' })}>Кабинет</NavLink>
            <button onClick={handleLogout} style={{ background: 'none', border: '1px solid #fff', color: '#fff', cursor: 'pointer', borderRadius: '4px' }}>Выйти</button>
          </>
        ) : (
          <>
            <NavLink to="/login" style={({isActive}) => ({ color: isActive ? '#4CAF50' : '#fff', textDecoration: 'none' })}>Вход</NavLink>
            <NavLink to="/register" style={({isActive}) => ({ color: isActive ? '#4CAF50' : '#fff', textDecoration: 'none' })}>Регистрация</NavLink>
          </>
        )}
      </nav>
    </header>
  )
}