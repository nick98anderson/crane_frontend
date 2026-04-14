const brands = [
  { name: 'Terex', href: '/new-equipment/by-brand/terex-cranes' },
  { name: 'Potain', href: '/new-equipment/by-brand/potain-self-erecting-cranes' },
  { name: 'Broderson', href: '/new-equipment/by-brand/broderson-crane' },
  { name: 'MAEDA', href: '/new-equipment/by-brand/maeda' },
  { name: 'Jekko', href: '/new-equipment/by-brand/jekko-mini-crane' },
  { name: 'Smartlift', href: '/new-equipment/by-brand/smartlift-glass-lifting-equipment' },
  { name: 'Butti', href: '/new-equipment/by-brand/butti-crane-attachments' },
]

export default function Brands() {
  return (
    <section className="brands">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Our Partners</p>
          <h2 className="section-title">Industry-Leading Brands</h2>
        </div>
        <div className="brands-row">
          {brands.map((brand) => (
            <a key={brand.name} href={brand.href} className="brand-item">
              {brand.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
