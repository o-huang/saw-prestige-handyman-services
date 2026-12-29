import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bath,
  CheckCircle2,
  Hammer,
  Phone,
  Star,
  Tv,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { business } from "@/lib/business";

const heroImage = "/images/stock/hero-tools.jpg";

const introImages = [
  {
    src: "/images/work/bathroom-vanity-cabinet.jpg",
    alt: "Bathroom with a wall cabinet installed above the toilet next to a vanity",
  },
  {
    src: "/images/work/vanity-sink-hookup.jpg",
    alt: "Drain and water line hookup inside a new bathroom vanity",
  },
  {
    src: "/images/work/fireplace-art-hanging.jpg",
    alt: "Three framed prints hung evenly above a brick fireplace",
  },
  {
    src: "/images/work/backyard-deck-build.jpg",
    alt: "Backyard platform being built over pavers",
  },
];

const services = [
  {
    title: "Mounting & Hanging",
    desc: "Get it up level and secure. We mount TVs, hang artwork and mirrors, and install cabinets and shelving so your space looks finished.",
    features: ["TV Mounting", "Picture & Art Hanging", "Cabinets & Shelving"],
    icon: Tv,
  },
  {
    title: "Bathrooms & Installations",
    desc: "Refresh the rooms you use every day. From vanities and sinks to fixtures and specialty units, we handle the install and the details.",
    features: ["Vanities & Sinks", "Fixture Upgrades", "Specialty Installs"],
    icon: Bath,
  },
  {
    title: "Floors, Builds & Repairs",
    desc: "Small fix or big project, we're there for you. Ask us about heated floors, outdoor builds, and the repair list you've been putting off.",
    features: ["Radiant Floor Heating", "Outdoor Builds", "General Repairs"],
    icon: Hammer,
  },
];

const reasons = [
  {
    title: "Clear Communication",
    desc: "You'll know what's being done and what to expect, from the first call to the finished job.",
  },
  {
    title: "Fair Pricing",
    desc: "Competitive, straightforward quotes for projects of every size.",
  },
  {
    title: "Done the First Time",
    desc: "We focus on quality work so you aren't left calling someone else to redo it.",
  },
  {
    title: "Respect for Your Home",
    desc: "Have peace of mind knowing your home is in the hands of someone you can trust.",
  },
];

const whyImages = [
  [
    {
      src: "/images/stock/drill.jpg",
      alt: "Handyman using a cordless drill",
      className: "h-64",
    },
    {
      src: "/images/work/sauna-install.jpg",
      alt: "Infrared sauna installed in a tiled bathroom",
      className: "h-80",
    },
  ],
  [
    {
      src: "/images/work/gallery-wall-art.jpg",
      alt: "Three framed paintings hung in a straight row",
      className: "h-80",
    },
    {
      src: "/images/stock/plastering.jpg",
      alt: "Hands working with drywall compound and putty knives",
      className: "h-64",
    },
  ],
];

const recentWork = [
  {
    src: "/images/work/marble-bathroom.jpg",
    alt: "Compact bathroom with marble-look tile, wall-mounted sink and mirror",
  },
  {
    src: "/images/work/tv-mounting.jpg",
    alt: "Large TV mounted on a wood slat accent wall",
  },
  {
    src: "/images/work/radiant-floor-heating.jpg",
    alt: "Radiant floor heating cable laid out across a room before flooring",
  },
];

const reviews = [
  {
    name: "Natalya Borukhova",
    text: "I called Avi, and he was extremely professional and responsive. I sent him pictures of the work that needed to be done, and he provided a quote right away. His pricing was excellent and very competitive. I’m very happy with the experience and will definitely be calling him again for future work. Highly recommend!",
  },
  {
    name: "Alex Rubi",
    text: "Highly recommend Avi! Very professional, reliable, and knowledgeable. He takes pride in his work, pays attention to detail, and makes sure everything is done properly. Great communication and excellent customer service. Would definitely recommend him to anyone looking for quality work!",
  },
];

const Eyebrow = ({ children }: { children: string }) => (
  <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent/20 text-accent mb-4">
    <span className="text-xs md:text-sm font-bold tracking-wider uppercase">
      {children}
    </span>
  </div>
);

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SEOHead
        title={`${business.name} | Handyman in Queens & Nassau County`}
        description={`Home repairs, installations and projects big or small across Queens and Nassau County. Clear communication and fair pricing. Call ${business.phone}.`}
        ogImage={heroImage}
        schemaJson={JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          name: business.name,
          telephone: "+1-347-256-2142",
          areaServed: ["Queens, NY", "Nassau County, NY"],
          openingHours: "Mo-Su 00:00-23:59",
        })}
      />
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Drill, hammer, screws and paint brush on a wooden workbench"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/70" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center pt-28 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto space-y-4 md:space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white backdrop-blur-md mb-2 md:mb-4">
              <Star
                aria-hidden="true"
                className="w-4 h-4 fill-accent text-accent"
              />
              <span className="text-xs md:text-sm font-medium">
                5.0 on Google · {business.hours}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold text-white tracking-tight leading-tight">
              Your Home, in <br className="hidden md:block" />
              <span className="text-accent">Hands You Can Trust</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light">
              Repairs, installations, and home projects, big or small, across
              Queens and Nassau County. We make your life simple.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 pt-4 md:pt-8">
              <Button
                size="lg"
                className="w-full sm:w-auto text-base md:text-lg px-6 md:px-8 py-6 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                asChild
              >
                <a href={business.phoneHref}>
                  <Phone aria-hidden="true" className="w-5 h-5" />
                  Call {business.phone}
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-base md:text-lg px-6 md:px-8 py-6 rounded-full border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white font-bold"
                asChild
              >
                <Link to="/#recent-work">
                  See Our Work
                  <ArrowRight aria-hidden="true" className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary">
                The Highest Quality of Care for Your Home
              </h2>
              <div className="prose prose-lg text-muted-foreground space-y-4">
                <p>
                  At Prestige Handyman Services, we believe your home deserves
                  the best care possible. Whether it's a small fix or a big
                  project, our team is there for you.
                </p>
                <p>
                  Our goal is to make your life easier: quality work, someone
                  you can trust, and a job done right the first time. We help
                  with things like:
                </p>
                <ul className="list-disc pl-6 space-y-2 my-6">
                  <li>
                    <strong>Mounting:</strong> TVs, artwork, mirrors, and
                    cabinets.
                  </li>
                  <li>
                    <strong>Bathrooms:</strong> Vanities, sinks, and fixture
                    upgrades.
                  </li>
                  <li>
                    <strong>Projects:</strong> Heated floors, outdoor builds,
                    and general repairs.
                  </li>
                </ul>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-3 sm:gap-4 rounded-3xl overflow-hidden shadow-2xl">
                {introImages.map((image) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    className="w-full aspect-[4/5] md:aspect-square lg:aspect-auto lg:h-72 object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <div className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-12 bg-accent text-accent-foreground p-6 rounded-3xl shadow-xl max-w-[260px] hidden lg:block z-10">
                <div className="text-3xl font-bold mb-1">5.0 ★</div>
                <div className="text-sm font-medium leading-snug">
                  Rated by our customers on Google.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Eyebrow>What We Do</Eyebrow>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              Handyman Services for Every Room
            </h2>
            <p className="text-lg text-secondary-foreground/80">
              One call for the jobs around your home, across Queens and Nassau
              County.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="bg-background text-foreground p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow flex flex-col"
              >
                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center mb-6 text-accent shrink-0">
                  <service.icon aria-hidden="true" className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-4 text-primary">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {service.desc}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span className="text-muted-foreground font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-4 border-t border-border">
                  <a
                    href={business.phoneHref}
                    className="inline-flex items-center text-primary font-bold hover:text-primary/80 transition-colors"
                  >
                    Call for a Quote <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
              {whyImages.map((column, i) => (
                <div
                  key={i}
                  className={i === 0 ? "space-y-4 translate-y-8" : "space-y-4"}
                >
                  {column.map((image) => (
                    <img
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      className={`rounded-2xl shadow-md w-full object-cover ${image.className}`}
                      loading="lazy"
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <Eyebrow>Why Choose Us</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary">
                Why Choose Prestige
              </h2>
              <p className="text-lg text-muted-foreground">
                Hiring someone to work in your home takes trust. Avi and the
                team work to earn it on every job.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                {reasons.map((item) => (
                  <div key={item.title} className="flex flex-col gap-3">
                    <div className="bg-accent/20 p-2 rounded-full text-accent h-fit w-fit">
                      <CheckCircle2 aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section id="recent-work" className="py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-4">
                Our Recent Work
              </h2>
              <p className="text-lg text-muted-foreground">
                Real jobs from our customers' homes. We take pride in every
                detail.
              </p>
            </div>
            <Button
              asChild
              className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <Link to="/our-work">View Full Gallery</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {recentWork.map((project, i) => (
              <motion.div
                key={project.src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-md"
              >
                <img
                  src={project.src}
                  alt={project.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-secondary/30 rounded-full blur-3xl" />

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              What Our Neighbors Say
            </h2>
            <p className="text-lg text-primary-foreground/80">
              Reviews from our Google profile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {reviews.map((review) => (
              <figure
                key={review.name}
                className="bg-background text-foreground rounded-3xl p-8 shadow-lg flex flex-col gap-5"
              >
                <div
                  role="img"
                  aria-label="5 out of 5 stars"
                  className="flex gap-1"
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className="w-5 h-5 fill-accent text-accent"
                    />
                  ))}
                </div>
                <blockquote className="text-muted-foreground leading-relaxed flex-grow">
                  “{review.text}”
                </blockquote>
                <figcaption className="font-bold text-primary">
                  {review.name}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={business.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline underline-offset-4 hover:text-accent transition-colors"
            >
              See us on Google
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary text-secondary-foreground text-center overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-6xl font-heading font-bold mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-secondary-foreground/90">
            Small or big, we're here for you 24 hours a day. Call and tell us
            what you need done.
          </p>
          <Button
            size="lg"
            className="rounded-full w-full sm:w-auto text-lg px-6 sm:px-8 py-6 bg-accent text-accent-foreground hover:bg-accent/90 font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            asChild
          >
            <a href={business.phoneHref}>
              <Phone aria-hidden="true" className="w-5 h-5" />
              Call {business.phone}
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
