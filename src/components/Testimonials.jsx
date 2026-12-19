import { Star } from 'lucide-react'

const reviews = [
    {
    name: 'Sample patient',
    text: 'Booking took less than a minute and the appointment time was confirmed right away.',
    },
    {
    name: 'Sample patient',
    text: 'I could compare doctors by experience and rating before choosing the right one.',
    },
    {
    name: 'Sample patient',
    text: 'Managing and cancelling my appointments from one page is very convenient.',
    },
]

export default function Testimonials() {
    return (
    <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-bold text-ink">What patients say</h2>
            <p className="mt-3 text-ink/70">Sample feedback shown for demonstration.</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
                {reviews.map((r, i) => (
            <figure key={i} className="rounded-2xl border border-line bg-surface p-6">
                <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={16} className="fill-primary text-primary" />
                ))}
                </div>
                <blockquote className="mt-4 text-sm text-ink/80">{r.text}</blockquote>
                <figcaption className="mt-4 text-sm font-medium text-ink">{r.name}</figcaption>
            </figure>
            ))}
        </div>
        </div>
    </section>
    )
}