import { useEffect, useState } from 'react'
import { useAuth } from '../../AuthContext'

export default function CabinetHome() {
  const { user } = useAuth()
  const [count, setCount] = useState(0)

  useEffect(() => {
    fetch('http://localhost/api/cabinet_summary.php', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setCount(data.count || 0))
  }, [])

  return (
    <div>
      <h1>Привет, {user?.name}!</h1>
      <p>У вас <strong>{count}</strong> записей в каталоге.</p>
      <p>Дата регистрации: {new Date(user?.created_at).toLocaleDateString()}</p>
    </div>
  )
}