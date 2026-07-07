import { Link, NavLink, useNavigate } from "react-router-dom"
import { ShoppingBag, User, LogOut, LogIn } from "lucide-react"
import { useAuth } from "../context/AuthContext.jsx"
import Button from "./ui/Button.jsx"

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/")
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius)] bg-primary text-primary-foreground">
            <ShoppingBag size={18} />
          </span>
          Tienda
        </Link>

        <div className="flex items-center gap-6">
          <NavLink to="/" className={linkClass} end>
            Productos
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/perfil" className={linkClass}>
                Perfil
              </NavLink>
              <div className="hidden items-center gap-3 sm:flex">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <User size={16} />
                  {user.name}
                </span>
                <Button size="sm" variant="outline" onClick={handleLogout}>
                  <LogOut size={16} />
                  Salir
                </Button>
              </div>
            </>
          ) : (
            <Button as={Link} to="/login" size="sm">
              <LogIn size={16} />
              Ingresar
            </Button>
          )}
        </div>
      </nav>
    </header>
  )
}
