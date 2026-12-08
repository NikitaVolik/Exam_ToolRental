export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container grid cols-3">
        <div className="stack">
          <strong>ПрокатМастер</strong>
          <small>Учебный сервис</small>
        </div>
        <nav className="stack" aria-label="Навигация в подвале">
          <a href="/">Главная</a>
          <a href="/account">Личный кабинет</a>
          <a href="/new">Новая заявка</a>
        </nav>
        <div className="stack">
          <p>Контакты</p>
          <p>ул. Учебная, д. 20, Екатеринбург</p>
          <p>Пн–Сб, 10:00–19:00</p>
          <a href="mailto:hello@example.com">hello@example.com</a>
        </div>
      </div>
    </footer>
  )
}