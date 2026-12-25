import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Palette,
  Box,
  FileText,
  Heart,
  Zap,
  Layout,
  Image,
  ShoppingBag,
  Trophy,
  Shirt,
  Camera,
  Calendar,
  CreditCard,
} from "lucide-react";
import { SERVICES, SEO_DATA } from "../constants";
import SEO from "../seo/SEO";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import ServiceCard from "../components/ServiceCard";
import RecentWork from "../components/RecentWork";
import ReviewsSection from "../components/ReviewsSection";
import Process from "../components/Process";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

gsap.registerPlugin(ScrollTrigger);

const activeRoutes = [
  "/logo-design-in-sangli",
  "/packaging-design-in-sangli",
  "/social-media-design-sangli",
  "/event-graphic-design-in-sangli",
  "/business-card-design-sangli",
  "/invitation-design-sangli",
  "/signage-design-sangli",
  "/brochure-design-sangli",
  "/flyer-design-sangli",
  "/booklet-magazine-design-sangli",
];

const iconMap = {
  "Logo Design": Palette,
  "Packaging Design": Box,
  "Social Media Design": Camera,
  "Event Graphic Design": Calendar,
  "Business Card Design": CreditCard,
  "Brochure Design": FileText,
  "Flyer Design": Zap,
  "Invitation Design": Heart,
  "Signage Design": Layout,
  "Nameplate Design": Image,
  "Booklet & Magazine": FileText,
  "Trophy & Sports": Trophy,
  "T-Shirt Design": Shirt,
  "Misc Design": ShoppingBag,
};

const Home = () => {
  const servicesGridRef = useRef(null);

  useEffect(() => {
    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    });

    const cards = servicesGridRef.current?.querySelectorAll(
      ".service-card-stagger"
    );
    if (cards?.length) {
      gsap.fromTo(
        cards,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: servicesGridRef.current, start: "top 80%" },
        }
      );
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div className="bg-[#0B0F14]">
      <SEO
        title={SEO_DATA.home.title}
        description={SEO_DATA.home.description}
        canonical={SEO_DATA.home.url}
        ogTitle={SEO_DATA.home.title}
        ogDescription={SEO_DATA.home.description}
        ogUrl={SEO_DATA.home.url}
      />
      <Navbar />
      <Hero />
      <RecentWork />
      <Marquee />

      {/* Services */}
      <section
        id="services"
        className="w-full bg-[#0B0F14] py-28 px-6 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 reveal">
            <p className="text-sm font-bold text-amber-400 uppercase tracking-[0.3em] mb-4">
              Our Expertise
            </p>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              Design <span className="text-gradient">Services.</span>
            </h2>
            <p className="text-white/40 mt-3 max-w-2xl mx-auto text-lg font-medium">
              Graphic Galaxy is a premier graphic design and branding studio in
              Sangli. We deliver creative logo design, custom product & food
              packaging design, social media graphics, and brand identity
              solutions for startups, established businesses, and professionals
              in Sangli, Vishrambag, Miraj, and Kupwad.
            </p>
          </div>

          <div
            ref={servicesGridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {SERVICES.filter((s) => s.tag === "Expertise").map((s, i) => {
              const isMapped = activeRoutes.includes(s.path);
              return (
                <div
                  key={i}
                  className="service-card-stagger"
                  style={{ opacity: 0 }}
                >
                  <ServiceCard
                    icon={iconMap[s.title] || Palette}
                    title={s.title}
                    desc={s.desc}
                    path={isMapped ? s.path : null}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ReviewsSection />
      <Process />

      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
};

export default Home;
