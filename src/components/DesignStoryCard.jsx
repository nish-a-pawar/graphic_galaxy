/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

const DesignStoryCard = ({ title, category, image, alt, url }) => (
  <Link
    to={url}
    aria-label={`View ${title} story`}
    className="group relative block h-64 overflow-hidden rounded-xl border border-white/5 bg-[#0B0F14] transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:shadow-[0_18px_60px_rgba(0,0,0,0.35)]"
  >
    <img
      src={image}
      alt={alt}
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

    <div className="absolute inset-0 bg-black/10 transition duration-300 group-hover:bg-black/60" />

    <div className="absolute left-3 top-3 z-20 md:hidden">
      <span className="rounded-full border border-amber-400/30 bg-black/50 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md">
        {category}
      </span>
    </div>

    <div className="absolute right-3 top-3 z-20 md:hidden">
      <span className="rounded-full border border-white/10 bg-black/40 px-3 py-2 text-xs text-white backdrop-blur-md">
        Tap to View ↗
      </span>
    </div>

    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end p-6 opacity-0 transition-opacity duration-300 md:group-hover:opacity-100">
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-400">
        {category}
      </p>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      <span className="mt-3 text-sm font-bold text-white">View story →</span>
    </div>
  </Link>
);

export default DesignStoryCard;
