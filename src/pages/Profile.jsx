import { useNavigate } from "react-router-dom"
import { Mail, Calendar, User, LogOut } from "lucide-react"
import { useAuth } from "../context/AuthContext.jsx"
import Button from "../components/ui/Button.jsx"

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/")
  }

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

  const memberSince = new Date(user.createdAt).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-2xl font-bold text-foreground">Mi perfil</h1>
      <p className="mt-1 text-sm text-muted-foreground">Área privada. Solo tú puedes ver esta información.</p>

      <div className="mt-8 overflow-hidden rounded-[var(--radius)] border border-border bg-card">
        <div className="flex items-center gap-4 border-b border-border bg-primary/5 p-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
            {initials}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">{user.name}</h2>
            <p className="text-sm text-muted-foreground">Cuenta verificada</p>
          </div>
        </div>

        <dl className="divide-y divide-border">
          <div className="flex items-center gap-3 px-6 py-4">
            <User size={18} className="text-primary" />
            <dt className="w-32 text-sm text-muted-foreground">Nombre</dt>
            <dd className="text-sm font-medium text-foreground">{user.name}</dd>
          </div>
          <div className="flex items-center gap-3 px-6 py-4">
            <Mail size={18} className="text-primary" />
            <dt className="w-32 text-sm text-muted-foreground">Correo</dt>
            <dd className="text-sm font-medium text-foreground">{user.email}</dd>
          </div>
          <div className="flex items-center gap-3 px-6 py-4">
            <Calendar size={18} className="text-primary" />
            <dt className="w-32 text-sm text-muted-foreground">Miembro desde</dt>
            <dd className="text-sm font-medium text-foreground">{memberSince}</dd>
          </div>
        </dl>

        <div className="border-t border-border p-6">
          <Button variant="destructive" onClick={handleLogout}>
            <LogOut size={16} />
            Cerrar sesión
          </Button>
        </div>
      </div>
    </div>
  )
}
