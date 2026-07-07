import { Star } from "lucide-react"
import Button from "./ui/Button.jsx"

export default function ProductCard({ product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius)] border border-border bg-card transition-shadow hover:shadow-md">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {product.category}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-foreground">
            <Star size={14} className="fill-accent text-accent" />
            {product.rating}
          </span>
        </div>

        <h3 className="text-base font-semibold leading-tight text-foreground text-balance">
          {product.name}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-bold text-foreground">${product.price.toFixed(2)}</span>
          <Button size="sm">Agregar</Button>
        </div>
      </div>
    </article>
  )
}
