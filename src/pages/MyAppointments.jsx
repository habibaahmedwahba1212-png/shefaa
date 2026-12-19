import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarX, MapPin, Clock } from 'lucide-react'
import { doctors } from '../data/doctors'
import { useAuth } from '../context/AuthContext'

function loadAppointments() {
    try {
    return JSON.parse(localStorage.getItem('appointments')) || []
    } catch {
    return []
    }
}

function formatDate(key) {
    return new Date(`${key}T00:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    })
}

export default function MyAppointments() {
    const [appointments, setAppointments] = useState(loadAppointments)
    const [cancelId, setCancelId] = useState(null)
    const { user } = useAuth()

    const list = appointments
    .filter((a) => a.userId === user.id)
    .map((a) => ({ ...a, doctor: doctors.find((d) => d.id === a.doctorId) }))
    .filter((a) => a.doctor)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    function cancel(id) {
    const next = appointments.filter((a) => a.id !== id)
    localStorage.setItem('appointments', JSON.stringify(next))
    setAppointments(next)
    setCancelId(null)
    }

    return (
    <main className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-bold text-ink">My appointments</h1>
        <p className="mt-2 text-ink/70">Manage your upcoming visits.</p>

        {list.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line bg-white px-6 py-16 text-center">
            <CalendarX className="mx-auto text-primary" size={40} />
            <p className="mt-4 font-medium text-ink">No appointments yet</p>
            <p className="mt-1 text-sm text-ink/60">Find a doctor and book your first visit.</p>
            <Link
            to="/doctors"
            className="mt-6 inline-block rounded-lg bg-primary px-5 py-2 text-sm text-white hover:bg-primary-dark"
            >
            Find doctors
            </Link>
        </div>
        ) : (
        <div className="mt-8 space-y-4">
            {list.map((a) => (
            <div key={a.id} className="rounded-2xl border border-line bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-lg font-semibold text-ink">{a.doctor.name}</p>
                    <p className="text-sm text-primary-dark">{a.doctor.specialty}</p>
                </div>
                <span className="rounded-full bg-tint px-3 py-1 text-xs font-medium text-primary-dark">
                    Upcoming
                </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70">
                <p className="flex items-center gap-2"><Clock size={16} /> {formatDate(a.date)} at {a.time}</p>
                <p className="flex items-center gap-2"><MapPin size={16} /> {a.doctor.city}</p>
                </div>

                <div className="mt-5 flex items-center justify-end gap-3">
                {cancelId === a.id ? (
                    <>
                    <span className="text-sm text-ink/70">Cancel this appointment?</span>
                    <button
                        onClick={() => setCancelId(null)}
                        className="rounded-lg border border-line px-4 py-2 text-sm text-ink hover:bg-surface"
                    >
                        Keep it
                    </button>
                    <button
                        onClick={() => cancel(a.id)}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                    >
                        Yes, cancel
                    </button>
                    </>
                ) : (
                    <button
                    onClick={() => setCancelId(a.id)}
                    className="rounded-lg border border-line px-4 py-2 text-sm text-ink hover:border-red-300 hover:text-red-600"
                    >
                    Cancel appointment
                    </button>
                )}
                </div>
            </div>
            ))}
        </div>
        )}
    </main>
    )
}