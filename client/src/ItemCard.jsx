const imageNames = new Map([
  ["Дрель", "drill.webp"],
  ["Циркулярная пила", "saw.webp"],
  ["Мойка высокого давления", "washer.webp"],
  ["Строительный комплект", "tools.webp"]
])

export default function ItemCard({ item, children }) {
  const image = imageNames.get(item.title)

  return (
    <>
      <article className="card item-card">
        <img className="card-cover" src={"/images/" + image} alt="" loading="lazy" />
        <div className="card-body">
          {children}
        </div>
      </article>
    </>
  )
}