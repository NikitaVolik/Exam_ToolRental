const tools = [
  ["Дрель", "drill.webp"],
  ["Циркулярная пила", "saw.webp"],
  ["Мойка высокого давления", "washer.webp"],
  ["Строительный комплект", "tools.webp"]
]

export default function HomePage({ user }) {
  return (
    <>
      <section className="grid cols-2 home-hero">
        <img className="hero-image" src="/images/home-hero.webp" alt="" />
        <div className="hero-content stack">
          <h1>ПрокатМастер</h1>
          <p>Заявки на аренду инструмента для ваших проектов.</p>
          <a className="btn" href={user ? "/new" : "/login?next=/new"}>
            Оформить заявку
          </a>
        </div>
      </section>
      <section className="stack">
        <h2>Оборудования</h2>
        <div className="grid cols-2">
          {tools.map(([name, image]) => (
            <article className="card stack" key={name}>
              <img className="card-image" src={"/images/" + image} alt="" />
              <h3>{name}</h3>
              <a href={user ? "/new" : "/login?next=/new"}>Записаться</a>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}