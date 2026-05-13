/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  Globe2, 
  Settings, 
  ChevronRight, 
  Anchor, 
  TrendingUp, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink,
  Menu,
  X,
  History,
  Briefcase,
  Award,
  Factory,
  Ship
} from "lucide-react";
import { useState, useRef } from "react";

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <div className="absolute inset-0 flex items-center justify-center opacity-20">
      <Globe2 className="w-full h-full text-brand-accent" />
    </div>
    <div className="absolute inset-0 flex items-center justify-center translate-x-1 -translate-y-1 opacity-20">
      <TrendingUp className="w-1/2 h-1/2 text-brand-secondary" />
    </div>
    <div className="relative z-10 flex flex-col items-center leading-[0.8] text-brand-primary font-bold">
      <span className="text-[1.2em]">MSH</span>
      <span className="text-[0.6em] tracking-tighter">WORLDWIDE</span>
      <span className="text-[0.5em]">LLC</span>
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen selection:bg-brand-secondary/30 selection:text-brand-primary">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-paper/80 backdrop-blur-md border-b border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="group">
            <Logo className="w-12 h-12" />
          </a>
          
          <div className="hidden md:flex items-center gap-10">
            <a href="#about" className="text-sm font-medium hover:text-brand-secondary transition-colors">Our Story</a>
            <a href="#founder" className="text-sm font-medium hover:text-brand-secondary transition-colors">Leadership</a>
            <a href="#services" className="text-sm font-medium hover:text-brand-secondary transition-colors">Expertise</a>
            <a href="mailto:michaelh@mivasa.com" className="hidden md:block bg-brand-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-primary/90 transition-all">
              Consult with Michael
            </a>
          </div>

          <button className="md:hidden z-50" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="text-brand-primary" /> : <Menu className="text-brand-primary" />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <motion.div
          initial={false}
          animate={isMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: "100%" }}
          className="fixed inset-0 bg-brand-paper z-40 flex flex-col items-center justify-center gap-8 md:hidden"
        >
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Our Story</a>
          <a href="#founder" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Leadership</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Expertise</a>
          <a href="mailto:michaelh@mivasa.com" className="bg-brand-primary text-white px-8 py-3 rounded-full text-lg font-semibold">
            Consult with Michael
          </a>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[90vh] md:h-screen flex items-center overflow-hidden pt-20">
        <motion.div style={{ opacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-brand-primary/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1541462608141-ad4d35a09804?auto=format&fit=crop&q=80&w=2000" 
            alt="Industrial Operations"
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-white py-20 md:py-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-secondary/20 text-brand-secondary text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md border border-brand-secondary/30">
              30 Years of Strategic Logistics Excellence
            </span>
            <h1 className="text-5xl md:text-8xl font-serif leading-[0.9] mb-8">
              Reliable <br />
              <span className="italic text-brand-accent/90">Supply Chain</span> Power.
            </h1>
            <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed mb-10 max-w-xl">
              Led by Michael S. Harries, MSH Worldwide LLC provides specialized sourcing and procurement for the Caribbean's energy and manufacturing sectors.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:michaelh@mivasa.com" className="bg-brand-secondary text-brand-primary px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2">
                Work With Us <ChevronRight className="w-4 h-4" />
              </a>
              <a href="#about" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all">
                The Legacy
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About / Transition Section */}
      <section id="about" className="py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-auto rounded-[2rem] overflow-hidden bg-brand-paper p-12 border border-brand-primary/5"
            >
              <History className="w-16 h-16 text-brand-secondary mb-8" />
              <h3 className="text-3xl font-serif mb-6 text-brand-primary">The Evolution of Excellence</h3>
              <p className="text-brand-primary/70 leading-relaxed mb-6">
                MSH Worldwide LLC is a specialized sourcing firm currently pursuing certification as a Disabled-Owned Business Enterprise (DOBE) — In Progress. We have strategically pivoted to leverage our expertise to solve supply chain challenges for major US-based Food and Beverage corporations.
              </p>
              <p className="text-brand-primary/70 leading-relaxed">
                Our mission is to bridge the gap between high-demand industrial needs and diverse, reliable procurement solutions. We continue to support our legacy clients in the Caribbean while expanding into the US MRO (Maintenance, Repair, and Operations) market.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-secondary font-bold text-xs uppercase tracking-widest mb-4 block">The DOBE Advantage</span>
              <h2 className="text-4xl md:text-5xl mb-8">Strategic Supplier Diversity</h2>
              <div className="space-y-6 text-brand-primary/70 leading-relaxed text-lg">
                <p>
                  We help large US Food & Beverage firms meet aggressive Supplier Diversity and ESG targets. As a Tier 1 diverse vendor, we provide the industrial parts you already buy, with the added benefit of diversity certification.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                  {[
                    "1,200+ Sourced Vendors",
                    "Sourcing Audits",
                    "Risk Mitigation",
                    "AI-Integrated Workflow",
                    "ESG Compliance"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand-secondary" />
                      <span className="font-semibold text-brand-primary/90">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="founder" className="py-24 bg-brand-primary text-white relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr,1.5fr] gap-20 items-start">
            <div className="h-fit">
              <span className="text-brand-accent font-bold text-xs uppercase tracking-widest mb-4 block">Our Founder</span>
              <h2 className="text-4xl md:text-6xl font-serif mb-8 italic">Michael S. <br className="hidden md:block" />Harries.</h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                Michael S. Harries manages all strategic decision-making, vendor negotiations, and client relations. Under his leadership, MSH is transitioning to AI-integrated procurement workflows.
              </p>
              <p className="text-white/60 leading-relaxed mb-10">
                This technological shift ensures 100% accuracy in part-number tracking and international shipping logistics, providing "Supply Chain Intelligence" that minimizes downtime for mission-critical operations.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent">
                    <Award className="w-5 h-5" />
                  </div>
                  <span>Disabled-Owned Business Enterprise (In Progress)</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <span>Expert in MRO Parts & Industrial Commodities</span>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {[
                {
                  title: "Supply Chain Intelligence",
                  desc: "Utilizing a proprietary database spanning 25 years to identify difficult-to-procure parts and optimize lead times.",
                  icon: <Anchor className="w-6 h-6" />
                },
                {
                  title: "Technical Sourcing",
                  desc: "Precision procurement of belts, bearings, gearboxes, pumps, and specialized electrical components.",
                  icon: <Settings className="w-6 h-6" />
                },
                {
                  title: "Emergency MRO",
                  desc: "Handling 'line-down' emergency shipping for international food, beverage, and energy facilities.",
                  icon: <Ship className="w-6 h-6" />
                },
                {
                  title: "Risk Mitigation",
                  desc: "We don't just sell parts; we sell availability and risk mitigation through deep alignment with over 1,200 vetted vendors.",
                  icon: <ShieldCheck className="w-6 h-6" />
                }
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors"
                >
                  <div className="text-brand-accent mb-6">{card.icon}</div>
                  <h4 className="text-xl font-serif mb-3">{card.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-brand-paper">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-brand-secondary font-bold text-xs uppercase tracking-widest mb-4 block">Core Competencies</span>
            <h2 className="text-4xl md:text-5xl mb-6">Industrial Solutions</h2>
            <p className="text-brand-primary/60">Specialized sourcing and procurement for the global industrial marketplace.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Settings className="w-10 h-10" />,
                title: "Precision Sourcing",
                desc: "Expert procurement of mission-critical components: belts, bearings, gearboxes, pumps, and electrical systems."
              },
              {
                icon: <Factory className="w-10 h-10" />,
                title: "Sourcing Audits",
                desc: "We identify your most difficult-to-procure parts and long-lead-time items to secure availability."
              },
              {
                icon: <TrendingUp className="w-10 h-10" />,
                title: "ESG Alignment",
                desc: "Helping US corporations meet environmental, social, and governance targets through diverse supplier partnerships."
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-white rounded-3xl border border-brand-primary/5 hover:shadow-2xl hover:shadow-brand-secondary/5 transition-all group"
              >
                <div className="text-brand-secondary mb-6 group-hover:scale-110 transition-transform inline-block">
                  {service.icon}
                </div>
                <h3 className="text-2xl mb-4 font-serif">{service.title}</h3>
                <p className="text-brand-primary/60 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-24 pb-12 border-t border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center mb-8">
                <Logo className="w-16 h-16" />
              </div>
              <p className="text-brand-primary/50 max-w-sm mb-8 leading-relaxed">
                A specialized sourcing extension and logistics partner. Based in Miami, serving the global Caribbean markets.
              </p>
              <div className="flex gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-brand-paper border border-brand-primary/5 flex items-center justify-center hover:bg-brand-secondary hover:text-white transition-all cursor-pointer">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-bold text-xs uppercase tracking-widest mb-6">Expertise</h5>
              <ul className="space-y-4 text-sm text-brand-primary/60">
                <li><a href="#" className="hover:text-brand-secondary transition-colors">Industrial Procurement</a></li>
                <li><a href="#" className="hover:text-brand-secondary transition-colors">Lifting Procedures</a></li>
                <li><a href="#" className="hover:text-brand-secondary transition-colors">Emergency Logistics</a></li>
                <li><a href="#" className="hover:text-brand-secondary transition-colors">Strategic Sourcing</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-xs uppercase tracking-widest mb-6">Contact</h5>
              <ul className="space-y-4 text-sm text-brand-primary/60">
                <li className="flex items-center gap-3 font-semibold text-brand-primary">
                  <Mail className="w-4 h-4 text-brand-secondary" /> 
                  <a href="mailto:michaelh@mivasa.com" className="hover:text-brand-secondary transition-colors">michaelh@mivasa.com</a>
                </li>
                <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-brand-secondary" /> Miami, FL | Serving Caribbean</li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-brand-primary/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-semibold uppercase tracking-widest text-brand-primary/40">
            <p>© {new Date().getFullYear()} MSH Worldwide LLC. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-primary transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
