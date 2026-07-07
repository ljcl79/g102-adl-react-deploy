import { Link } from "react-router-dom"
import Button from "../components/ui/Button.jsx"

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="text-xl font-semibold text-foreground">Página no encontrada</h1>
      <p className="text-sm text-muted-foreground">
        La página que buscas no existe o fue movida.
      </p>
      <Button as={Link} to="/">
        Volver al inicio
      </Button>
    </div>
  )
}
