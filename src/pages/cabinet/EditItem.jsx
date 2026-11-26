import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function EditItem() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', poster: '', year: '' })

  useEffect(() => {
    // Загружаем текущие данные из открытого API для предзаполнения формы
    fetch(`http://localhost/api/item.php?id=${id}`)
      .then(res => res.json())
      .then(data => setForm({ title: data.title, description: data.description, poster: data.poster, year: data.year }))
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await fetch(`http://localhost/api/cabinet_item.php?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(form)
    })
    navigate('/cabinet/items')
  }

  return (
    <div>
      <h1>Редактировать фильм</h1>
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