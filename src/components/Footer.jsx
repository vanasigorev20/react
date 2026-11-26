export default function Footer() {
  return (
    <footer style={{ background: '#333', color: '#aaa', textAlign: 'center', padding: '20px', marginTop: 'auto' }}>
      <p>&copy; {new Date().getFullYear()} Кино-Каталог. Все права защищены.</p>
    </footer>
  )
}