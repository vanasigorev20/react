import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { checkAuth } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://localhost/api/auth_register.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (res.ok) {
      await checkAuth()
      navigate('/cabinet')
    } else {
      setError(data.error)
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto' }}>
      <h1>Регистрация</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input placeholder="Имя" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required style={{ padding: '10px' }} />
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required style={{ padding: '10px' }} />
        <input type="password" placeholder="Пароль (мин. 6 символов)" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required minLength="6" style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '10px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '5px' }}>Зарегистрироваться</button>
      </form>
    </div>
  )
}