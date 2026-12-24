import { ArrowUpRight, Star } from 'lucide-react'
import { Barlow_Condensed } from 'next/font/google'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'
const Hero = dynamic(() => import('@/components/Hero'))
const About = dynamic(() => import('@/components/About'))
const BookCab = dynamic(() => import('@/components/BookCab'))
const Cab = dynamic(() => import('@/components/Cab'))
const CabRoutes = dynamic(() => import('@/components/CabRoutes'))
const Features = dynamic(() => import('@/components/Features'))
const Packages = dynamic(() => import('@/components/Packages'))
const Cta = dynamic(() => import('@/components/Cta'))
const Socials = dynamic(() => import('@/components/Socials'))

const condensed = Barlow_Condensed({ subsets: ['latin'], weight: ['400', '700'] })

function ServiceStats() {
  return (
    <section
      aria-label="Shivay Safar at a glance"
      className={`${condensed.className} mx-auto max-w-7xl px-[4%] text-center`}
    >
      <div className="grid grid-cols-2 gap-x-2 gap-y-9 border-y py-10 text-[clamp(2.25rem,5vw,4.5rem)] leading-none font-bold md:grid-cols-3 md:py-14">
        {[
          { value: '1500+', label: 'Happy Customers' },
          { value: '3+', label: 'Years of Experience' },
        ].map(({ value, label }) => (
          <p key={label}>
            {value}
            <span className="mt-3 block text-sm font-normal tracking-widest text-muted-foreground uppercase sm:text-lg lg:text-xl">
              {label}
            </span>
          </p>
        ))}
        {/* Static Google listing snapshot, 24 December 2026. */}
        <a
          href="https://search.google.com/local/reviews?placeid=ChIJ12wXq1vl5oMR-YYespRrJF8"
          target="_blank"
          rel="noopener noreferrer"
          className="group col-span-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:col-span-1"
        >
          <span className="flex items-center justify-center gap-3">
            5.0<span className="sr-only"> out of 5</span>
            <span aria-hidden="true" className="flex gap-1 text-yellow-400">
              {[1, 2, 3, 4, 5].map(star => (
                <Star key={star} className="size-[0.5em] fill-current" />
              ))}
            </span>
          </span>
          <span className="mt-3 flex items-center justify-center gap-1 text-sm font-normal tracking-widest text-muted-foreground uppercase underline-offset-4 group-hover:underline sm:text-lg lg:text-xl">
            64 Google Reviews
            <ArrowUpRight aria-hidden="true" className="size-4 text-primary" />
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
        </a>
      </div>
    </section>
  )
}

export const metadata = {
  title: "Shivay Safar | Best Cab Service in Gandhidham",
  description: "24/7 cab booking in Gandhidham with professional drivers. Book your safe and comfortable ride now!",
  keywords: "cab service Gandhidham, taxi Gandhidham, book cab Gandhidham, shivay safar",
};
export default function page() {
  return (
    <main>
      <Hero />
      <About />
      <Suspense fallback={
        <section id="booking" className="container mx-auto px-4 py-16" aria-busy="true">
          <h1 className="mb-6 text-2xl font-bold text-primary md:text-4xl">Start Your Travel Booking</h1>
          <p role="status" className="text-muted-foreground">Loading booking form…</p>
        </section>
      }>
        <BookCab />
      </Suspense>
      <Cab />
      <CabRoutes />
      <Features />
      <Packages />
      <Cta />
      <Socials />
      <ServiceStats />
    </main>
  )
}
