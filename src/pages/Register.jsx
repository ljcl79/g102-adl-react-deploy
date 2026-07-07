import { useState } from "react"
import { Link, useNavigate, Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext.jsx"
import Button from "../components/ui/Button.jsx"
import Input from "../components/ui/Input.jsx"

export default function Register() {
  const { register, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/perfil" replace />
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function validate() {
    const next = {}
    if (form.name.trim().length < 2) next.name = "Ingresa tu nombre completo."
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Correo electrónico no válido."
    if (form.password.length < 6) next.password = "Mínimo 6 caracteres."
    if (form.password !== form.confirm) next.confirm = "Las contraseñas no coinciden."
    return next
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validation = validate()
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    setSubmitting(true)
    try {
      register({ name: form.name, email: form.email, password: form.password })
      navigate("/perfil", { replace: true })
    } catch (err) {
      setErrors({ email: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16">
      <div className="rounded-[var(--radius)] border border-border bg-card p-8">
        <h1 className="text-2xl font-bold text-foreground">Crear cuenta</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Regístrate para acceder a tu área privada.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
          <Input
            id="name"
            name="name"
            label="Nombre completo"
            placeholder="Juan Pérez"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <Input
            id="email"
            name="email"
            type="email"
            label="Correo electrónico"
            placeholder="tucorreo@ejemplo.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <Input
            id="password"
            name="password"
            type="password"
            label="Contraseña"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          <Input
            id="confirm"
            name="confirm"
            type="password"
            label="Confirmar contraseña"
            placeholder="••••••••"
            value={form.confirm}
            onChange={handleChange}
            error={errors.confirm}
          />

          <Button type="submit" size="lg" disabled={submitting}>
            {submitting ? "Creando cuenta..." : "Registrarme"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  )
}
