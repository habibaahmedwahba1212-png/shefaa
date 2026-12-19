import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const inputClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-primary'

export default function Register() {
    const { register } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
const from = location.state?.from || '/'
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'patient' })
    const [error, setError] = useState('')

    function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    }

    function submit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.password) {
        setError('Please fill in all fields.')
        return
    }
    if (form.password.length < 6) {
        setError('Password must be at least 6 characters.')
        return
    }
    if (form.password !== form.confirm) {
        setError('Passwords do not match.')
        return
    }
    const result = register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
    })
    if (!result.ok) {
        setError(result.error)
        return
    }
    navigate(from)
    }

    return (
    <main className="mx-auto max-w-md px-6 py-16">
        <div className="rounded-2xl border border-line bg-white p-8">
        <h1 className="text-2xl font-bold text-ink">Create your account</h1>
        <p className="mt-1 text-sm text-ink/60">Join Shefaa and book doctors in minutes.</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-2">
            {[
                { value: 'patient', label: 'I am a patient' },
                { value: 'doctor', label: 'I am a doctor' },
            ].map((r) => (
                <button
                key={r.value}
                type="button"
                onClick={() => setForm({ ...form, role: r.value })}
                className={`rounded-xl border px-3 py-3 text-sm transition ${
                    form.role === r.value
                    ? 'border-primary bg-tint text-primary-dark'
                    : 'border-line bg-surface text-ink hover:border-primary'
                }`}
                >
                {r.label}
                </button>
            ))}
            </div>

            <div>
            <label className="mb-1 block text-sm font-medium text-ink">Full name</label>
            <input name="name" value={form.name} onChange={update} placeholder="Your name" className={inputClass} />
            </div>

            <div>
            <label className="mb-1 block text-sm font-medium text-ink">Email</label>
            <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="you@example.com"
                className={inputClass}
            />
            </div>

            <div>
            <label className="mb-1 block text-sm font-medium text-ink">Password</label>
            <input
                name="password"
                type="password"
                value={form.password}
                onChange={update}
                placeholder="At least 6 characters"
                className={inputClass}
            />
            </div>

            <div>
            <label className="mb-1 block text-sm font-medium text-ink">Confirm password</label>
            <input
                name="confirm"
                type="password"
                value={form.confirm}
                onChange={update}
                placeholder="Repeat your password"
                className={inputClass}
            />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
            type="submit"
            className="w-full rounded-lg bg-primary py-3 font-medium text-white hover:bg-primary-dark"
            >
            Create account
            </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink/70">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-primary hover:underline">
            Log in
            </Link>
        </p>
        </div>
    </main>
    )
}