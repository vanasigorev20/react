import { useState } from 'react'

export default function ContactsPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://localhost/api/contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (res.ok) {
      setStatus('Сообщение отправлено!')
      setForm({ name: '', email: '', message: '' })
    } else {
      setStatus(data.error || 'Ошибка')
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h1>Контакты</h1>
      <p>Свяжитесь с нами:</p>
      {status && <p style={{ color: status.includes('отправлено') ? 'green' : 'red' }}>{status}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input placeholder="Имя" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required style={{ padding: '10px' }} />
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required style={{ padding: '10px' }} />
        <textarea placeholder="Сообщение" value={form.message} onChange={e => setForm({...form, message: e.target.value})} required rows="4" style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '5px' }}>Отправить</button>
      </form>
    </div>
  )
}