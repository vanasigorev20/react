import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function CreateItem() {
  const [form, setForm] = useState({ title: '', description: '', poster: '', year: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://localhost/api/cabinet_items.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(form)
    })
    if (res.ok) navigate('/cabinet/items')
    else setError('Ошибка при создании')
  }

  return (
    <div>
      <h1>Добавить фильм</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
        <input placeholder="Название" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required style={{ padding: '10px' }} />
        <textarea placeholder="Описание" value={form.description} onChange={e => setForm({...form, description: e.target.value})} style={{ padding: '10px' }} />
        <input placeholder="Ссылка на постер" value={form.poster} onChange={e => setForm({...form, poster: e.target.value})} style={{ padding: '10px' }} />
        <input type="number" placeholder="Год" value={form.year} onChange={e => setForm({...form, year: e.target.value})} style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none' }}>Сохранить</button>
      </form>
    </div>
  )
}