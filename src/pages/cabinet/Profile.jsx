import { useEffect, useState } from 'react'

export default function Profile() {
  const [form, setForm] = useState({ name: '', email: '' })
  const [msg, setMsg] = useState('')

  useEffect(() => {
    fetch('http://localhost/api/cabinet_profile.php', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setForm({ name: data.name, email: data.email }))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://localhost/api/cabinet_profile.php', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(form)
    })
    if (res.ok) setMsg('Профиль обновлён')
  }

  return (
    <div>
      <h1>Профиль</h1>
      {msg && <p style={{ color: 'green' }}>{msg}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
        <input placeholder="Имя" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required style={{ padding: '10px' }} />
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none' }}>Сохранить</button>
      </form>
    </div>
  )
}