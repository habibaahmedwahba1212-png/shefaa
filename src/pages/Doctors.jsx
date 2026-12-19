import { useState } from 'react'
import {  Link, useSearchParams } from 'react-router-dom'
import { Search, Star, MapPin, Briefcase } from 'lucide-react'
import { doctors, specialtyList, cityList } from '../data/doctors'

function initials(name) {
    return name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')
}

export default function Doctors() {
    const [params] = useSearchParams()
    const [query, setQuery] = useState('')
    const [specialty, setSpecialty] = useState(params.get('specialty') || '')
    const [city, setCity] = useState(params.get('city') || '')

    const results = doctors.filter(
    (d) =>
        d.name.toLowerCase().includes(query.toLowerCase()) &&
        (!specialty || d.specialty === specialty) &&
        (!city || d.city === city)
    )

    return (
        <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold text-ink">Find a doctor</h1>
        <p className="mt-2 text-ink/70">Search by name, specialty or city.</p>

        <div className="mt-8 grid gap-3 rounded-2xl border border-line bg-white p-3 md:grid-cols-[2fr_1fr_1fr]">
        <label className="flex items-center gap-2 rounded-xl bg-surface px-3 py-3">
            <Search size={18} className="text-primary" />
            <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by doctor name..."
            className="w-full bg-transparent text-sm outline-none"
            />
        </label>

        <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="rounded-xl bg-surface px-3 py-3 text-sm outline-none"
        >
            <option value="">All specialties</option>
            {specialtyList.map((s) => (
            <option key={s} value={s}>{s}</option>
            ))}
        </select>

        <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl bg-surface px-3 py-3 text-sm outline-none"
        >
            <option value="">All cities</option>
            {cityList.map((c) => (
            <option key={c} value={c}>{c}</option>
            ))}
        </select>
        </div>

        <p className="mt-6 text-sm text-ink/60">{results.length} doctors found</p>

        {results.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line bg-white py-16 text-center text-ink/60">
            No doctors match your search. Try changing the filters.
        </div>
        ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((d) => (
            <div key={d.id} className="rounded-2xl border border-line bg-white p-5 transition hover:shadow-md">
                <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tint font-medium text-primary-dark">
                    {initials(d.name)}
                </div>
                <div>
                    <p className="font-semibold text-ink">{d.name}</p>
                    <p className="text-sm text-primary-dark">{d.specialty}</p>
                </div>
                </div>

                <div className="mt-4 space-y-2 text-sm text-ink/70">
                <p className="flex items-center gap-2"><MapPin size={16} /> {d.city}</p>
                <p className="flex items-center gap-2"><Briefcase size={16} /> {d.experience} years experience</p>
                <p className="flex items-center gap-2">
                    <Star size={16} className="fill-primary text-primary" />
                    {d.rating} ({d.reviews} reviews)
                </p>
                </div>

                <div className="mt-5 flex items-center justify-between">
                <p className="text-sm text-ink/70">Fee: <span className="font-semibold text-ink">{d.fee} EGP</span></p>
                <Link
        to={`/doctors/${d.id}`}
    className="rounded-lg bg-primary px-4 py-2 text-sm text-white hover:bg-primary-dark"
>
    Book now
</Link>
                </div>
            </div>
            ))}
        </div>
        )}
    </main>
    )
}