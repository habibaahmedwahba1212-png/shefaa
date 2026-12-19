import { Search, CalendarCheck, HeartPulse } from 'lucide-react'

const steps = [
    {
    icon: Search,
    title: 'Search',
    desc: 'Find doctors by specialty, city or name and compare experience and ratings.',
    },
    {
    icon: CalendarCheck,
    title: 'Book',
    desc: 'Pick a day and a time that suits you and confirm your appointment instantly.',
    },
    {
    icon: HeartPulse,
    title: 'Get care',
    desc: 'Visit your doctor at the chosen time and manage your visits from one place.',
    },
]

export default function HowItWorks() {
    return (
    <section id="how-it-works" className="py-16">
        <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-bold text-ink">How it works</h2>
            <p className="mt-3 text-ink/70">Three simple steps to see a doctor.</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
            <div key={step.title} className="rounded-2xl border border-line bg-white p-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-tint text-primary">
                <step.icon size={26} />
                </div>
                <p className="mt-4 text-sm font-medium text-primary-dark">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{step.desc}</p>
            </div>
            ))}
        </div>
        </div>
    </section>
    )
}