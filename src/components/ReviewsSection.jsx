import {
  GOOGLE_RATING,
  GOOGLE_REVIEW,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS,
} from "../constants";

const ReviewsSection = () => (
  <section className="bg-[#0B0F14] px-6 py-20 sm:py-24">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-amber-400 uppercase tracking-[0.3em] mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            What Clients Say
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a
            href={GOOGLE_REVIEW}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 px-5 py-3 text-sm font-bold text-amber-300 transition-colors hover:border-amber-400 hover:bg-amber-400/20"
          >
            {GOOGLE_RATING} ⭐ {GOOGLE_REVIEW_COUNT} Google reviews
          </a>
          <a
            href={GOOGLE_REVIEW}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-amber-300"
          >
            Write a review
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {GOOGLE_REVIEWS.map((review) => (
          <article
            key={review.name}
            className="rounded-3xl border border-[#2D3748] bg-[#111827] p-6 sm:p-7"
          >
            <div
              className="mb-4 flex gap-1 text-amber-400"
              aria-label={`${review.rating} star rating`}
            >
              {Array.from({ length: review.rating }, (_, index) => (
                <span key={index} aria-hidden="true">
                  ★
                </span>
              ))}
            </div>
            <p className="mb-6 text-sm leading-relaxed text-white/65">
              {review.text}
            </p>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-400/20 bg-amber-400/10 text-sm font-bold text-amber-400">
                {review.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-white">{review.name}</p>
                <p className="text-xs text-white/40">{review.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
