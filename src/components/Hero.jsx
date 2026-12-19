import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, MapPin, Stethoscope, CalendarCheck, Star, Check } from 'lucide-react'
import { specialtyList, cityList } from '../data/doctors'

const perks = ['Free to use', 'Instant confirmation', 'Arabic & English']

export default function Hero() {
    const navigate = useNavigate()
    const [specialty, setSpecialty] = useState('')
    const [city, setCity] = useState('')

    function handleSearch(e) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (specialty) params.set('specialty', specialty)
    if (city) params.set('city', city)
    const query = params.toString()
    navigate(query ? `/doctors?${query}` : '/doctors')
    }

    return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
        <span className="inline-block rounded-full bg-tint px-4 py-1 text-sm font-medium text-primary-dark">
            Your health, one click away
        </span>

        <h1 className="mt-5 text-4xl font-bold leading-tight text-ink md:text-5xl">
            Book the right doctor in minutes
        </h1>

        <p className="mt-4 max-w-md text-lg text-ink/70">
            Search trusted specialists, compare experience and ratings, and reserve your appointment online.
        </p>

        <form
            onSubmit={handleSearch}
            className="mt-8 grid gap-3 rounded-2xl border border-line bg-white p-3 shadow-sm sm:grid-cols-[1fr_1fr_auto]"
        >
            <label className="flex items-center gap-2 rounded-xl bg-surface px-3 py-3">
            <Stethoscope size={18} className="text-primary" />
            <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
            >
                <option value="">All specialties</option>
                {specialtyList.map((s) => (
                <option key={s} value={s}>{s}</option>
                ))}
            </select>
            </label>

            <label className="flex items-center gap-2 rounded-xl bg-surface px-3 py-3">
            <MapPin size={18} className="text-primary" />
            <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
            >
                <option value="">All cities</option>
                {cityList.map((c) => (
                <option key={c} value={c}>{c}</option>
                ))}
            </select>
            </label>

            <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-primary-dark"
            >
            <Search size={18} />
            Search
            </button>
        </form>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/80">
            {perks.map((perk) => (
            <li key={perk} className="flex items-center gap-2">
                <Check size={16} className="text-primary" />
                {perk}
            </li>
            ))}
        </ul>
        </div>

        <div className="hidden md:block">
        <div className="rounded-3xl bg-tint p-8">
            <div className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tint font-medium text-primary-dark">
                OH
                </div>
                <div>
                <p className="font-medium text-ink">Dr. Omar Hassan</p>
                <p className="text-sm text-ink/60">Cardiology</p>
                </div>
                <div className="ml-auto flex items-center gap-1 text-sm text-ink">
                <Star size={16} className="fill-primary text-primary" />
                4.8
                </div>
            </div>
            <Link
                to="/doctors/1"
                className="mt-4 block w-full rounded-lg bg-primary py-2 text-center text-sm font-medium text-white hover:bg-primary-dark"
            >
                Book now
            </Link>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
            <CalendarCheck className="text-primary" />
            <div>
                <p className="text-sm font-medium text-ink">Appointment confirmed</p>
                    <p className="text-xs text-ink/60">Sunday, 10:30 AM</p>
            </div>
            </div>
        </div>
        </div>
    </section>
    )
}