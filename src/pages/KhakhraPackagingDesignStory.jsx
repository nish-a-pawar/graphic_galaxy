import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, MessageSquare } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../seo/SEO";
import {
  KRISHA_KHAKHRA_CASE_STUDY,
  SEO_DATA,
  WHATSAPP_LINK,
} from "../constants";

const KhakhraPackagingDesignStory = () => {
  const story = KRISHA_KHAKHRA_CASE_STUDY;
  const seo = SEO_DATA.khakhraCaseStudy;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "One Master Design, Many Flavours: Krisha Khakhra Packaging Sticker Design",
    description: seo.description,
    image: story.heroImage,
    author: {
      "@type": "Organization",
      name: "Graphic Galaxy",
      url: "https://graphicgalaxystudio.netlify.app",
    },
    publisher: {
      "@type": "Organization",
      name: "Graphic Galaxy",
      url: "https://graphicgalaxystudio.netlify.app",
    },
    mainEntityOfPage: seo.url,
  };

  return (
    <div className="bg-[#0B0F14] text-[#F9FAFB] min-h-screen font-inter selection:bg-amber-400/30 selection:text-amber-200">
      <SEO
        title={seo.title}
        description={seo.description}
        canonical={seo.url}
        ogTitle={seo.title}
        ogDescription={seo.description}
        ogUrl={seo.url}
        ogImage={story.ogImage}
        robots="index, follow"
        schema={articleSchema}
      />

      <Navbar />

      <main className="pt-32 pb-24 max-w-5xl mx-auto px-6">
        <div className="mb-8">
          <Link
            to="/packaging-design-in-sangli"
            className="inline-flex items-center gap-2 text-white/50 hover:text-amber-400 text-sm font-semibold transition-colors"
          >
            <ArrowLeft size={16} /> Packaging Design in Sangli
          </Link>
        </div>

        <header className="mb-14">
          <span className="inline-flex px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400/10 border border-amber-400/30 text-amber-400 mb-5">
            {story.category}
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] mb-6">
            One Master Design, Many Flavours: Krisha Khakhra Packaging Sticker
            Design
          </h1>
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-8">
            How we created a single master packaging design for Krisha Khakhra
            and used a small flavour-name sticker to tell each flavour apart.
          </p>
          <div className="rounded-3xl overflow-hidden border border-[#2D3748] bg-[#111827] p-5 sm:p-8 flex items-center justify-center shadow-2xl">
            <img
              src={story.heroImage}
              alt={story.heroImageAlt}
              className="max-h-[520px] w-auto max-w-full object-contain"
            />
          </div>
        </header>

        <section className="mb-14 border-t border-white/10 pt-10">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
            The Problem
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed">
            Krisha Khakhra sells khakhra in several flavours. Creating a
            separate packaging design for every flavour would mean more design
            work, more files to manage and more things to print and keep track
            of.
          </p>
        </section>

        <section className="mb-14 border-t border-white/10 pt-10">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
            Our Solution
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed">
            We created one master design and used it everywhere. Only a small
            sticker carrying the flavour name changes from one flavour to the
            next. The brand look stays the same across the range, and a new
            flavour only needs a new small sticker.
          </p>
        </section>

        <section className="mb-14 border-t border-white/10 pt-10">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-8">
            How We Did It
          </h2>
          <ol className="space-y-8 text-white/70 text-base sm:text-lg leading-relaxed">
            <li className="rounded-2xl bg-[#111827] border border-[#2D3748] p-6">
              <span className="font-bold text-white">
                1. One master design:
              </span>{" "}
              a single, consistent look that carries the Krisha Khakhra brand
              across all packs.
            </li>
            <li className="rounded-2xl bg-[#111827] border border-[#2D3748] p-6">
              <span className="font-bold text-white">
                2. A space for the flavour:
              </span>{" "}
              a clear area planned into the master design for the flavour name.
            </li>
            <li className="rounded-2xl bg-[#111827] border border-[#2D3748] p-6">
              <p>
                <span className="font-bold text-white">
                  3. A small flavour-name sticker:
                </span>{" "}
                simple and easy to read, so each flavour is recognised at a
                glance.
              </p>
              <figure className="mt-6 rounded-2xl overflow-hidden bg-[#0B0F14] border border-white/10 p-4 sm:p-6">
                <img
                  src={story.flatLabelImage}
                  alt={story.flatLabelImageAlt}
                  loading="lazy"
                  className="mx-auto max-h-[360px] max-w-full object-contain"
                />
              </figure>
            </li>
            <li className="rounded-2xl bg-[#111827] border border-[#2D3748] p-6">
              <p>
                <span className="font-bold text-white">
                  4. The final result:
                </span>{" "}
                the master design with a flavour sticker in place.
              </p>
              <div className="grid md:grid-cols-2 gap-5 mt-6">
                <figure className="rounded-2xl overflow-hidden bg-[#0B0F14] border border-white/10 p-4">
                  <img
                    src={story.beforeImage}
                    alt={story.beforeImageAlt}
                    loading="lazy"
                    className="w-full h-64 object-contain"
                  />
                </figure>
                <figure className="rounded-2xl overflow-hidden bg-[#0B0F14] border border-white/10 p-4">
                  <img
                    src={story.afterImage}
                    alt={story.afterImageAlt}
                    loading="lazy"
                    className="w-full h-64 object-contain"
                  />
                </figure>
                <figure className="md:col-span-2 rounded-2xl overflow-hidden bg-[#0B0F14] border border-white/10 p-4 sm:p-6">
                  <img
                    src={story.finalMockupImage}
                    alt={story.finalMockupAlt}
                    loading="lazy"
                    className="mx-auto max-h-[420px] max-w-full object-contain"
                  />
                </figure>
              </div>
            </li>
          </ol>
        </section>

        <section className="mb-14 border-t border-white/10 pt-10">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-5">
            Why It Works
          </h2>
          <ul className="list-disc pl-6 space-y-3 text-white/70 text-base sm:text-lg leading-relaxed">
            <li>One master design instead of a separate design for each flavour</li>
            <li>A new flavour only needs a new small sticker</li>
            <li>Every flavour is easy to identify</li>
            <li>A consistent brand look across the whole range</li>
          </ul>
        </section>

        <section className="border-t border-white/10 pt-10">
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#111827] via-[#111827] to-amber-950/20 border border-[#2D3748] space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="interactive btn-amber px-6 py-3 text-sm font-bold inline-flex items-center gap-2 rounded-2xl shadow-lg"
              >
                <MessageSquare size={16} />
                <span>
                  Need packaging for a product with many variants? Talk to us
                  on WhatsApp.
                </span>
              </a>
              <Link
                to="/packaging-design-in-sangli"
                className="text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors inline-flex items-center gap-1.5"
              >
                <span>Explore Packaging Design in Sangli</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default KhakhraPackagingDesignStory;
