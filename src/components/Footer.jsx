import { Link } from 'react-router-dom'
import { Stethoscope } from 'lucide-react'

export default function Footer() {
    return (
    <footer className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
                <Link to="/" className="flex items-center gap-2 text-xl font-bold text-ink">
            <Stethoscope className="text-primary" size={24} />
            Shefaa
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink/70">
            Find trusted doctors and book your appointment online in minutes.
            </p>
        </div>

        <div>
            <h4 className="font-semibold text-ink">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm text-ink/70">
            <li><Link to="/doctors" className="hover:text-primary">Find doctors</Link></li>
            <li><a href="/#specialties" className="hover:text-primary">Specialties</a></li>
            <li><a href="/#how-it-works" className="hover:text-primary">How it works</a></li>
            </ul>
        </div>

        <div>
            <h4 className="font-semibold text-ink">Account</h4>
            <ul className="mt-3 space-y-2 text-sm text-ink/70">
            <li><Link to="/login" className="hover:text-primary">Login</Link></li>
            <li><Link to="/register" className="hover:text-primary">Sign up</Link></li>
            <li><Link to="/appointments" className="hover:text-primary">My appointments</Link></li>
            </ul>
        </div>
        </div>

        <div className="border-t border-line py-4 text-center text-xs text-ink/60">
        © {new Date().getFullYear()} Shefaa. All rights reserved.
        </div>
    </footer>
    )
}