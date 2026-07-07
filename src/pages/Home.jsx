import { useMemo, useState } from "react"
import { products, categories } from "../data/products.js"
import ProductCard from "../components/ProductCard.jsx"

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Todos")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = activeCategory === "Todos" || p.category === activeCategory
      const matchQuery = p.name.toLowerCase().includes(query.toLowerCase())
      return matchCategory && matchQuery
    })
  }, [activeCategory, query])

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-16">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Catálogo público
          </span>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight text-foreground text-balance sm:text-5xl">
            Descubre productos seleccionados para tu día a día
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
            Explora nuestra colección de tecnología y accesorios. Crea una cuenta para gestionar tu
            perfil y acceder a tu área privada.
          </p>
        </div>
      </section>

      {/* Catálogo */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar productos..."
            className="h-10 w-full rounded-[var(--radius)] border border-border bg-card px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:w-64"
          />
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-sm text-muted-foreground">
            No se encontraron productos que coincidan con tu búsqueda.
          </p>
        )}
      </section>
    </div>
  )
}
