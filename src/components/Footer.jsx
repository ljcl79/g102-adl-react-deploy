export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Tienda. Todos los derechos reservados.</p>
        <p>Demo de arquitectura React con área pública y privada.</p>
      </div>
    </footer>
  )
}
