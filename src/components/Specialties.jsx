import { Link } from 'react-router-dom'
import { Heart, Brain, Bone, Sparkles, Eye, Baby, Smile, Stethoscope } from 'lucide-react'

const specialties = [
    { name: 'Cardiology', desc: 'Heart and blood vessels', icon: Heart },
    { name: 'Neurology', desc: 'Brain and nervous system', icon: Brain },
    { name: 'Orthopedics', desc: 'Bones, joints and muscles', icon: Bone },
    { name: 'Dermatology', desc: 'Skin, hair and nails', icon: Sparkles },
    { name: 'Ophthalmology', desc: 'Eye care and vision', icon: Eye },
    { name: 'Pediatrics', desc: 'Health care for children', icon: Baby },
    { name: 'Dentistry', desc: 'Teeth and oral health', icon: Smile },
    { name: 'General Practice', desc: 'Everyday health concerns', icon: Stethoscope },
]

export default function Specialties() {
    return (
    <section id="specialties" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-bold text-ink">Browse by specialty</h2>
            <p className="mt-3 text-ink/70">
            Choose the area you need and find doctors who can help.
            </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specialties.map((item) => (
            <Link
                key={item.name}
                to={`/doctors?specialty=${encodeURIComponent(item.name)}`}
                className="group rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
            >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tint text-primary transition group-hover:bg-primary group-hover:text-white">
                <item.icon size={24} />
                </div>
                <h3 className="mt-4 font-semibold text-ink">{item.name}</h3>
                <p className="mt-1 text-sm text-ink/60">{item.desc}</p>
            </Link>
            ))}
        </div>
        </div>
    </section>
    )
}