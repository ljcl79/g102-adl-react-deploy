import { createContext, useContext, useEffect, useMemo, useState } from "react"

const AuthContext = createContext(null)

const USERS_KEY = "app.users"
const SESSION_KEY = "app.session"

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch {
    return []
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restaura la sesión al montar la app
  useEffect(() => {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY))
      if (session) setUser(session)
    } catch {
      // sesión inválida, se ignora
    } finally {
      setLoading(false)
    }
  }, [])

  function register({ name, email, password }) {
    const users = readUsers()
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase())
    if (exists) {
      throw new Error("Ya existe una cuenta con ese correo.")
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password, // Nota: demo frontend. En producción NUNCA guardes contraseñas en el cliente.
      createdAt: new Date().toISOString(),
    }

    writeUsers([...users, newUser])

    const session = { id: newUser.id, name: newUser.name, email: newUser.email, createdAt: newUser.createdAt }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return session
  }

  function login({ email, password }) {
    const users = readUsers()
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
    )
    if (!found) {
      throw new Error("Correo o contraseña incorrectos.")
    }

    const session = { id: found.id, name: found.name, email: found.email, createdAt: found.createdAt }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return session
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, loading, isAuthenticated: Boolean(user), register, login, logout }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider")
  }
  return context
}
