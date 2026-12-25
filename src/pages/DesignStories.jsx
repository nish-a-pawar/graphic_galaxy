import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles, Layers } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DesignStoryCard from "../components/DesignStoryCard";
import SEO from "../seo/SEO";
import { DESIGN_STORIES } from "../constants";

const categories = [
  "All",
  "Logo & Branding",
  "Packaging",
  "Book Cover",
  "Booklet / Magazine Design",
  "Event Branding",
].filter(
  (category) =>
    category === "All" ||
    DESIGN_STORIES.some((story) => story.category === category)
);

const designStoriesSchema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Design Stories | Graphic Galaxy Sangli",
    headline: "Design Stories & Visual Case Studies by Graphic Galaxy",
    url: "https://graphicgalaxystudio.netlify.app/design-stories",
    description:
      "Curated visual case studies of selected branding, logo design, packaging, and sports event identity projects designed by Graphic Galaxy in Sangli, Maharashtra.",
    provider: {
      "@type": "LocalBusiness",
      name: "Graphic Galaxy",
      url: "https://graphicgalaxystudio.netlify.app",
      telephone: "+91 84597 63568",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Near Pramod Dairy, Vishrambag",
        addressLocality: "Sangli",
        postalCode: "416415",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: DESIGN_STORIES.length,
      itemListElement: DESIGN_STORIES.map((story, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: story.title,
          url: `https://graphicgalaxystudio.netlify.app${story.url}`,
          image: story.image,
        },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://graphicgalaxystudio.netlify.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Design Stories",
        item: "https://graphicgalaxystudio.netlify.app/design-stories",
      },
    ],
  },
];

const DesignStories = () => {
  const location = useLocation();
  const [active, setActive] = useState("All");

  useEffect(() => {
    const category = new URLSearchParams(location.search).get("category");
    setActive(categories.includes(category) ? category : "All");
  }, [location.search]);

  const filteredStories =
    active === "All"
      ? DESIGN_STORIES
      : DESIGN_STORIES.filter((story) => story.category === active);

  return (
    <div className="bg-[#0B0F14] text-[#F9FAFB] min-h-screen font-inter selection:bg-amber-400/30 selection:text-amber-200">
      <SEO
        title="Design Stories & Visual Case Studies | Graphic Galaxy Sangli"
        description="Explore selected visual case studies by Graphic Galaxy. Discover the design thinking behind our logo design, packaging, brand identity, and event branding projects in Sangli."
        canonical="https://graphicgalaxystudio.netlify.app/design-stories"
        ogTitle="Design Stories & Visual Case Studies | Graphic Galaxy"
        ogDescription="Explore curated visual case studies showcasing selected logo design, brand identity, packaging, and sports event projects."
        ogUrl="https://graphicgalaxystudio.netlify.app/design-stories"
        ogImage="https://res.cloudinary.com/daxfbjcpc/image/upload/v1790852590/Sajavat_Studio_Final_Logo_Full_vwwfdj.jpg"
        robots="index, follow"
        schema={designStoriesSchema}
      />

      <Navbar />

      <main className="pt-32 pb-24 max-w-7xl mx-auto px-6">
        {/* Minimal Hero Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-[0.2em] mb-6">
            <Sparkles size={13} />
            <span>Curated Case Studies</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
            Design <span className="text-gradient">Stories.</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/60 font-medium leading-relaxed">
            Selected high-value projects unpacked as short visual case studies.
            Step through the creative rationale, visual identity systems, and
            on-ground brand touchpoints crafted by Graphic Galaxy.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3 px-4">
          {categories.map((category) => {
            const isActive = active === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(category)}
                className={`relative rounded-full px-5 py-1 font-bold text-xs transition-colors duration-300 sm:py-2 sm:text-sm ${
                  isActive
                    ? "text-black"
                    : "bg-gray-800 text-white hover:bg-gray-700"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeStoryTab"
                    className="absolute inset-0 rounded-full bg-amber-400"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    style={{ zIndex: 0 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <section
          id="design-stories-grid"
          className="scroll-mt-24 min-h-[500px] pb-16"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredStories.map((story) => (
                <DesignStoryCard key={story.id} {...story} />
              ))}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Minimal Bottom Bridge to Full Portfolio */}
        <section className="mt-20 pt-12 border-t border-[#2D3748]/60 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-white/40 uppercase tracking-widest mb-1">
              <Layers size={14} className="text-amber-400" />
              <span>Looking for more work?</span>
            </div>
            <p className="text-white/80 font-medium text-sm sm:text-base">
              Browse our comprehensive multi-category portfolio gallery.
            </p>
          </div>

          <Link
            to="/portfolio-graphic-designer-sangli"
            className="px-6 py-3 rounded-2xl bg-white/5 border border-[#2D3748] hover:border-amber-400 text-white font-bold text-sm inline-flex items-center gap-2 hover:bg-amber-400 hover:text-[#0B0F14] transition-all shrink-0"
          >
            <span>Explore Full Portfolio</span>
            <ArrowRight size={16} />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DesignStories;
