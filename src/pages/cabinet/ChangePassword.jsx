import { useState } from 'react'

export default function ChangePassword() {
  const [form, setForm] = useState({ old_password: '', new_password: '' })
  const [msg, setMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://localhost/api/cabinet_password.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (res.ok) setMsg('Пароль изменён!')
    else setMsg(data.error)
  }

  return (
    <div>
      <h1>Смена пароля</h1>
      {msg && <p style={{ color: msg.includes('изменён') ? 'green' : 'red' }}>{msg}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
        <input type="password" placeholder="Старый пароль" value={form.old_password} onChange={e => setForm({...form, old_password: e.target.value})} required style={{ padding: '10px' }} />
        <input type="password" placeholder="Новый пароль" value={form.new_password} onChange={e => setForm({...form, new_password: e.target.value})} required style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none' }}>Изменить</button>
      </form>
    </div>
  )
}