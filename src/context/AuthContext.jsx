import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

function read(key, fallback) {
    try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
    } catch {
    return fallback
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => read('currentUser', null))

    function startSession(account) {
    const session = { id: account.id, name: account.name, email: account.email, role: account.role }
    localStorage.setItem('currentUser', JSON.stringify(session))
    setUser(session)
    }

    function register({ name, email, password, role }) {
    const users = read('users', [])
    const cleanEmail = email.trim().toLowerCase()

    if (users.some((u) => u.email === cleanEmail)) {
        return { ok: false, error: 'An account with this email already exists.' }
    }

    const account = { id: Date.now(), name: name.trim(), email: cleanEmail, password, role }
    localStorage.setItem('users', JSON.stringify([...users, account]))
    startSession(account)
    return { ok: true }
    }

    function login(email, password) {
    const users = read('users', [])
    const cleanEmail = email.trim().toLowerCase()
    const account = users.find((u) => u.email === cleanEmail && u.password === password)

    if (!account) {
        return { ok: false, error: 'Invalid email or password.' }
    }

    startSession(account)
    return { ok: true }
    }

    function logout() {
    localStorage.removeItem('currentUser')
    setUser(null)
    }

    return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
        {children}
    </AuthContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    return useContext(AuthContext)
}