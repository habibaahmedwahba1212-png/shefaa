import { useState } from 'react'
import { Link,useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-primary'

export default function Login() {
        const { login } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
const from = location.state?.from || '/'
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    function submit(e) {
    e.preventDefault()
    if (!email.trim() || !password) {
        setError('Please enter your email and password.')
        return
    }
    const result = login(email, password)
    if (!result.ok) {
        setError(result.error)
        return
    }
    navigate(from)
    }

    return (
    <main className="mx-auto max-w-md px-6 py-16">
        <div className="rounded-2xl border border-line bg-white p-8">
        <h1 className="text-2xl font-bold text-ink">Welcome back</h1>
        <p className="mt-1 text-sm text-ink/60">Log in to manage your appointments.</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
            <label className="mb-1 block text-sm font-medium text-ink">Email</label>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
            />
            </div>

            <div>
            <label className="mb-1 block text-sm font-medium text-ink">Password</label>
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                className={inputClass}
            />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
            type="submit"
            className="w-full rounded-lg bg-primary py-3 font-medium text-white hover:bg-primary-dark"
            >
            Log in
            </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink/70">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-medium text-primary hover:underline">
            Sign up
            </Link>
        </p>
        </div>
    </main>
    )
}