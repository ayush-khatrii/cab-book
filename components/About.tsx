import { Star } from "lucide-react";
import { Barlow_Condensed } from "next/font/google";
import AboutAnimated from "./AboutAnimated";

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const stats = [
  { label: "Happy Customers", value: "1400+" },
  { label: "Google Reviews", value: "4.5", rating: true },
  { label: "Car Models Supported", value: "70+" },
  { label: "Years of Innovation", value: "5+" },
];

export default function About() {
  return (
    <section>
      <AboutAnimated />
      <div className={`${condensed.className} bg-[#1a1a1a] px-[4%] py-6 md:py-10`}>
        <dl
          aria-label="Shivay Safar at a glance"
          className="mx-auto grid max-w-7xl grid-cols-2 gap-x-3 gap-y-10 border-y border-white/10 py-8 text-center md:gap-y-16 md:py-14"
        >
          {stats.map(({ label, value, rating }) => (
            <div key={label} className="flex flex-col-reverse items-center justify-end gap-3 md:gap-6">
              <dt className="text-[clamp(0.75rem,2.8vw,1.75rem)] tracking-widest text-neutral-400 uppercase">
                {label}
              </dt>
              <dd className="flex items-center gap-[0.35em] text-[clamp(1.75rem,6.5vw,4.5rem)] leading-none font-bold text-white">
                {value}
                {rating && (
                  <>
                    <span className="sr-only"> out of 5</span>
                    <span aria-hidden="true" className="flex gap-[0.12em] text-[#ffcf24]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="size-[0.52em] fill-current stroke-none last:text-neutral-700" />
                      ))}
                    </span>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
