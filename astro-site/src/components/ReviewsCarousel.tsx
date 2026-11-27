import { Star } from "lucide-react";
import googleReviews from "../data/google-reviews.json";

// "Loved across Toronto" reviews section — fed by the Google Places API via
// src/data/google-reviews.json, which a daily job refreshes (once a day) from
// Place Details: overall rating, total review count and Google's returned
// reviews, rendered as-is per Google's display rules. The site itself makes
// no live API calls; if the daily refresh ever fails, the last good snapshot
// simply stays up.
const data = googleReviews;

export default function ReviewsCarousel() {
  return (
    <section id="reviews" className="py-24 md:py-32 relative bg-olive overflow-hidden">
      <div className="absolute inset-0 pattern-tile opacity-[0.06] pointer-events-none" />

      <div className="container-x relative z-10">
        <div className="text-center mb-14">
          <h2 className="font-serif text-4xl md:text-6xl mt-3">Loved across Toronto.</h2>
          <div className="mt-5 flex items-center justify-center gap-2 text-saffron">
            <span className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-current" />
              ))}
            </span>
            <span className="text-beige text-lg">
              {data.rating.toFixed(1)} · {data.count} reviews on Google
            </span>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.reviews.map((r, idx) => (
            <figure key={`${r.name}-${idx}`} className="exotic-border corner-ornaments p-8 bg-beige border-saffron text-olive shadow-[inset_0_0_0_1px_rgba(179,101,18,0.2),0_0_25px_-8px_rgba(179,101,18,0.22)] hover:-translate-y-1 hover:shadow-[inset_0_0_0_1px_rgba(179,101,18,0.2),0_10px_40px_-10px_rgba(179,101,18,0.25)] transition-all duration-300">
              <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
              <div className="flex gap-1 text-saffron">
                {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <blockquote className="mt-5 font-serif text-xl leading-snug whitespace-pre-line">"{r.text}"</blockquote>
              <figcaption className="mt-6 text-sm text-olive/80">
                — {r.name}, via Google{r.when ? ` · ${r.when}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-beige/60">
          Reviews from Google ·{" "}
          <a href={data.mapsUri} target="_blank" rel="noopener noreferrer" className="text-saffron hover:underline">
            Read all {data.count} reviews
          </a>
        </p>
      </div>
    </section>
  );
}
