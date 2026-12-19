import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, Briefcase, Star, Check } from 'lucide-react'
import { doctors } from '../data/doctors'
import { useAuth } from '../context/AuthContext'

const slots = ['10:00', '10:30', '11:00', '12:00', '17:00', '18:30']

function getAppointments() {
    try {
    return JSON.parse(localStorage.getItem('appointments')) || []
    } catch {
    return []
    }
}

function nextDays(count) {
    const list = []
    for (let i = 1; i <= count; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const label = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
    list.push({ key, label })
    }
    return list
}

export default function DoctorDetails() {
    const { id } = useParams()
    const doctor = doctors.find((d) => d.id === Number(id))
    const { user } = useAuth()

    const [appointments, setAppointments] = useState(getAppointments)
    const [day, setDay] = useState('')
    const [time, setTime] = useState('')
    const [error, setError] = useState('')
    const [booked, setBooked] = useState(null)

    const days = nextDays(7)

    if (!doctor) {
    return (
        <main className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="text-ink/70">Doctor not found.</p>
        <Link to="/doctors" className="mt-4 inline-block text-primary hover:underline">
            Back to doctors
        </Link>
        </main>
    )
    }

    const isTaken = (t) =>
    appointments.some((a) => a.doctorId === doctor.id && a.date === day && a.time === t)

    function confirmBooking() {
    if (!day || !time) {
        setError('Please choose a day and a time.')
        return
    }
    const appointment = { id: Date.now(), doctorId: doctor.id, userId: user.id, date: day, time, status: 'upcoming' }
    const next = [...appointments, appointment]
    localStorage.setItem('appointments', JSON.stringify(next))
    setAppointments(next)
    setBooked(appointment)
    setError('')
    setTime('')
    }

    const initials = doctor.name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')

    return (
    <main className="mx-auto max-w-3xl px-6 py-10">
        <Link to="/doctors" className="inline-flex items-center gap-2 text-sm text-ink/70 hover:text-primary">
        <ArrowLeft size={16} /> Back to doctors
        </Link>

        <div className="mt-6 rounded-2xl border border-line bg-white p-6">
        <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-tint text-lg font-medium text-primary-dark">
            {initials}
            </div>
            <div>
            <h1 className="text-2xl font-bold text-ink">{doctor.name}</h1>
            <p className="text-primary-dark">{doctor.specialty}</p>
            </div>
        </div>

        <div className="mt-5 grid gap-3 text-sm text-ink/70 sm:grid-cols-3">
                <p className="flex items-center gap-2"><MapPin size={16} /> {doctor.city}</p>
                <p className="flex items-center gap-2"><Briefcase size={16} /> {doctor.experience} years experience</p>
            <p className="flex items-center gap-2">
            <Star size={16} className="fill-primary text-primary" />
            {doctor.rating} ({doctor.reviews} reviews)
            </p>
        </div>
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-white p-6">
        <h2 className="text-lg font-semibold text-ink">Book an appointment</h2>
        <p className="mt-1 text-sm text-ink/60">Consultation fee: {doctor.fee} EGP</p>

        <p className="mt-6 text-sm font-medium text-ink">Choose a day</p>
        <div className="mt-2 flex flex-wrap gap-2">
            {days.map((d) => (
            <button
                key={d.key}
                onClick={() => { setDay(d.key); setTime(''); setError(''); setBooked(null) }}
                className={`rounded-lg border px-3 py-2 text-sm transition ${
                day === d.key
                    ? 'border-primary bg-primary text-white'
                    : 'border-line bg-surface text-ink hover:border-primary'
                }`}
            >
                {d.label}
            </button>
            ))}
        </div>

        <p className="mt-6 text-sm font-medium text-ink">Choose a time</p>
        <div className="mt-2 flex flex-wrap gap-2">
            {slots.map((t) => {
            const taken = day && isTaken(t)
            return (
                <button
                key={t}
                disabled={taken}
                onClick={() => { setTime(t); setError(''); setBooked(null) }}
                className={`rounded-lg border px-3 py-2 text-sm transition ${
                    taken
                    ? 'cursor-not-allowed border-line bg-line/40 text-ink/30 line-through'
                    : time === t
                    ? 'border-primary bg-primary text-white'
                    : 'border-line bg-surface text-ink hover:border-primary'
                }`}
                >
                {t}
                </button>
            )
            })}
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        {booked && (
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-tint p-4 text-sm text-primary-dark">
            <Check size={18} className="mt-0.5" />
            <p>Your appointment is booked for {booked.date} at {booked.time}.</p>
            </div>
        )}

        <button
            onClick={confirmBooking}
            className="mt-6 w-full rounded-lg bg-primary py-3 font-medium text-white hover:bg-primary-dark"
        >
            Confirm booking
        </button>
        </div>
    </main>
    )
}