import { Link, useNavigate } from 'react-router-dom'
import { Stethoscope } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    function handleLogout() {
    logout()
    navigate('/')
    }

    return (
    <header className="border-b border-line bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-ink">
            <Stethoscope className="text-primary" size={26} />
            Shefaa
        </Link>

        <ul className="hidden gap-8 text-sm text-ink md:flex">
            <li><Link to="/doctors" className="hover:text-primary">Find doctors</Link></li>
            <li><a href="/#specialties" className="hover:text-primary">Specialties</a></li>
            <li><a href="/#how-it-works" className="hover:text-primary">How it works</a></li>
            {user && (
            <li><Link to="/appointments" className="hover:text-primary">My appointments</Link></li>
            )}
        </ul>

        <div className="flex items-center gap-3">
            {user ? (
            <>
                <span className="hidden text-sm text-ink sm:inline">Hi, {user.name.split(' ')[0]}</span>
                <button
                onClick={handleLogout}
                className="rounded-lg border border-line px-4 py-2 text-sm text-ink hover:border-primary hover:text-primary"
                >
                Log out
                </button>
            </>
            ) : (
            <>
                <Link to="/login" className="text-sm text-ink hover:text-primary">Login</Link>
                <Link
                to="/register"
                className="rounded-lg bg-primary px-4 py-2 text-sm text-white hover:bg-primary-dark"
                >
                Sign up
                </Link>
            </>
            )}
        </div>
        </nav>
    </header>
    )
}