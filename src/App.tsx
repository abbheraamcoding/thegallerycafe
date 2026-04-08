/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  MessageCircle, 
  Clock, 
  CreditCard, 
  Star, 
  ChevronRight,
  Pizza,
  Coffee,
  Sandwich,
  UtensilsCrossed,
  Cookie,
  Flame,
  Wifi,
  Users,
  Leaf,
  Palette
} from "lucide-react";

export default function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    {
      icon: <Pizza className="w-10 h-10 text-primary" />,
      title: "Wood-Fired Pizza",
      desc: "Thin crust, hand-stretched dough with artisanal toppings.",
      price: "₹350"
    },
    {
      icon: <Coffee className="w-10 h-10 text-primary" />,
      title: "Irish Coffee",
      desc: "Smooth espresso with a velvet cream finish.",
      price: "₹240"
    },
    {
      icon: <Sandwich className="w-10 h-10 text-primary" />,
      title: "Artisan Panini",
      desc: "Pressed to perfection with gourmet fillings.",
      price: "₹280"
    },
    {
      icon: <UtensilsCrossed className="w-10 h-10 text-primary" />,
      title: "Fresh Pasta",
      desc: "Tossed in house-made sauces and fresh herbs.",
      price: "₹320"
    },
    {
      icon: <Cookie className="w-10 h-10 text-primary" />,
      title: "Dark Hot Chocolate",
      desc: "70% single-origin cacao for the pure soul.",
      price: "₹210"
    },
    {
      icon: <Flame className="w-10 h-10 text-primary" />,
      title: "Seasoned Wedges",
      desc: "Hand-cut, spiced with our secret botanical blend.",
      price: "₹180"
    }
  ];

  const reviews = [
    {
      name: "Rahul Sharma",
      text: "The ambiance is unmatched in Hyderabad. It feels like stepping into a Parisian loft. The Irish Coffee is the best I've ever had.",
      stars: 5
    },
    {
      name: "Ananya Rao",
      text: "A perfect spot for creative work. The art gallery adds such a premium touch to the whole dining experience.",
      stars: 4
    },
    {
      name: "Michael S.",
      text: "Excellent service and the food quality is consistent. The wood-fired pizzas are a must-try for everyone visiting.",
      stars: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl shadow-[inset_0_0.5px_0_rgba(255,255,255,0.15)] flex justify-between items-center px-8 py-4">
        <div className="text-2xl font-serif italic text-on-surface tracking-widest cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          The Gallery Café
        </div>
        <div className="hidden md:flex gap-8 items-center font-serif text-lg tracking-tight">
          <button onClick={() => scrollToSection('experience')} className="text-on-surface font-bold border-b-2 border-primary-container pb-1">Experience</button>
          <button onClick={() => scrollToSection('menu')} className="text-on-surface/70 hover:text-on-surface transition-colors">Menu</button>
          <button onClick={() => scrollToSection('curation')} className="text-on-surface/70 hover:text-on-surface transition-colors">Curation</button>
          <button onClick={() => scrollToSection('contact')} className="text-on-surface/70 hover:text-on-surface transition-colors">Contact</button>
        </div>
        <button 
          onClick={() => scrollToSection('contact')}
          className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-2 rounded-full font-bold shadow-lg transition-all hover:scale-105 active:scale-95 shine-sweep"
        >
          Reserve Now
        </button>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-8">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background"></div>
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaSgv1a2iq8-EMthwUl0Tx79OcXcLOYEnOf5KBcpczp0VDcLSECCiO1yLDcykQ7615ompqT33JNfCc-lQxxKNquplCAYe4eb3YeeDu25apKSevH9VQn0B7ZT5XkzW-mGTa1LbzcGfnBbr3paruHLS8Atn5yGBwsKt-olHkjoWGVaqTpBTjtodSAL7XoO8O-wEI0ilgNoEZN3PP42PJX2Tbe5_RUQ7j7RJAABV8MKyMKa6UzfY0OqDQLFy-gGbotFk-2d7l5e5tCvs"
              alt="The Gallery Café Interior"
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center max-w-4xl"
          >
            <h1 className="text-6xl md:text-8xl font-bold text-on-surface mb-6 leading-tight">
              Where <span className="italic text-primary">Art</span> Meets Every Sip
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant mb-10 max-w-2xl mx-auto font-light tracking-wide">
              Indulge in a sensory journey where boutique roasting meets artisanal curation in the heart of Hyderabad.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <a 
                href="https://www.zomato.com/hyderabad/the-gallery-cafe-banjara-hills/order"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto bg-gradient-to-r from-primary to-primary-container text-on-primary-container font-bold px-10 py-4 rounded-full text-lg shadow-2xl hover:translate-y-[-4px] transition-all shine-sweep flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" /> Order Now
              </a>
              <a 
                href="https://wa.me/919030616161"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto bg-[#25D366] text-white font-bold px-10 py-4 rounded-full text-lg shadow-2xl hover:translate-y-[-4px] transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-6 h-6" /> WhatsApp Us
              </a>
            </div>
          </motion.div>
        </section>

        {/* Info Strip */}
        <section className="bg-surface-container-low py-6 border-y border-outline-variant/10">
          <div className="max-w-7xl mx-auto px-8 flex flex-wrap justify-between items-center gap-6 text-on-surface-variant font-label tracking-widest uppercase text-xs md:text-sm">
            <div className="flex items-center gap-3">
              <div className="flex text-primary">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4" />
              </div>
              <span>4.2 Rating · 2,177 Reviews</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary" />
              <span>Open till 10 PM</span>
            </div>
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-primary" />
              <span>₹200–400 per person</span>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-24 px-8 max-w-7xl mx-auto" id="experience">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-transparent rounded-lg blur-2xl"></div>
              <div className="glass-card rounded-lg p-10 relative overflow-hidden">
                <span className="text-6xl text-primary/30 font-serif absolute -top-4 -left-2">“</span>
                <p className="text-2xl font-serif italic mb-8 relative z-10 leading-relaxed">
                  Every corner is a canvas, every cup a masterpiece. We don't just serve coffee; we curate moments of stillness in a busy world.
                </p>
                <div className="flex items-end gap-8">
                  <div>
                    <div className="text-4xl font-bold text-primary">2,177</div>
                    <div className="text-xs uppercase tracking-widest text-on-surface-variant mt-1">Global Reviews</div>
                  </div>
                  <div className="h-12 w-[1px] bg-outline-variant/30"></div>
                  <div>
                    <div className="text-4xl font-bold text-primary">4.2★</div>
                    <div className="text-xs uppercase tracking-widest text-on-surface-variant mt-1">Average Rating</div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold mb-8">Crafting Culture in Hyderabad</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-10">
                Nestled in the vibrant streets, The Gallery Café is a sanctuary for artists, thinkers, and coffee enthusiasts. Our beans are ethically sourced from the finest estates and roasted to perfection by masters who understand the delicate chemistry of the bean.
              </p>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: <Palette className="w-4 h-4" />, label: "Art Gallery Inside" },
                  { icon: <Users className="w-4 h-4" />, label: "Women-Owned" },
                  { icon: <Leaf className="w-4 h-4" />, label: "Vegan Options" },
                  { icon: <Wifi className="w-4 h-4" />, label: "Free WiFi" }
                ].map((tag, i) => (
                  <div key={i} className="bg-surface-container-low border border-outline-variant/20 px-5 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
                    <span className="text-primary">{tag.icon}</span> {tag.label}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Menu Highlights */}
        <section className="py-24 bg-surface-container-low relative overflow-hidden" id="menu">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#392619_0%,_transparent_70%)] opacity-50"></div>
          <div className="max-w-7xl mx-auto px-8 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold mb-4">Curated Palette</h2>
              <p className="text-on-surface-variant tracking-widest uppercase text-sm">Signature Highlights from our Kitchen</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -8 }}
                  className="glass-card p-8 rounded-lg group transition-all duration-500 hover:shadow-2xl"
                >
                  <div className="mb-6 transform group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-on-surface-variant mb-6 text-sm">{item.desc}</p>
                  <div className="text-primary font-bold">{item.price}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-24 bg-[#efe0cd] text-[#200f05]" id="curation">
          <div className="max-w-7xl mx-auto px-8">
            <div className="mb-16 text-center">
              <h2 className="text-5xl font-bold mb-4">Guest Perspectives</h2>
              <p className="text-[#200f05]/60 uppercase tracking-[0.2em] text-sm font-bold">What our patrons are saying</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviews.map((review, i) => (
                <motion.div 
                  key={i}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/50 p-10 rounded-lg shadow-sm border border-primary-container/10 hover:bg-white transition-colors duration-500 group"
                >
                  <div className="flex gap-1 mb-6 text-primary-container">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className={`w-5 h-5 ${idx < review.stars ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <p className="text-lg italic mb-8 leading-relaxed">"{review.text}"</p>
                  <div className="font-bold uppercase tracking-widest text-sm">— {review.name}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-32 px-8 relative overflow-hidden" id="contact">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#4a3427_0%,_#200f05_100%)] opacity-80"></div>
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-tight">Visit Us <span className="italic text-primary">Today</span></h2>
            <p className="text-xl text-on-surface-variant mb-12 max-w-2xl mx-auto font-light">Join us for a curate experience where Hyderabad's art scene meets boutique coffee culture.</p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <a 
                href="tel:09030616161"
                className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold px-12 py-5 rounded-full text-xl shadow-2xl hover:scale-105 transition-all shine-sweep flex items-center justify-center gap-3"
              >
                <Phone className="w-6 h-6" /> 090306 16161
              </a>
              <a 
                href="https://wa.me/919030616161"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white font-bold px-12 py-5 rounded-full text-xl shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-7 h-7" /> Message Us
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background grid grid-cols-1 md:grid-cols-3 gap-12 px-12 py-20 w-full border-t border-primary-container/10">
        <div className="space-y-6">
          <div className="text-xl font-serif text-on-surface">The Gallery Café</div>
          <p className="text-on-surface/50 max-w-xs font-sans text-sm tracking-widest leading-relaxed">
            Hyderabad's premier destination for artisanal coffee and contemporary curation. Experience the art of the pour.
          </p>
          <div className="pt-4 flex flex-col gap-2">
            <div className="text-primary-container text-sm uppercase tracking-widest font-bold">Call Us</div>
            <div className="text-2xl text-on-surface">090306 16161</div>
          </div>
        </div>
        <div className="space-y-6">
          <h4 className="text-primary-container text-xs font-bold uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-4 font-sans text-sm tracking-widest uppercase">
            <li><button onClick={() => window.scrollTo(0,0)} className="text-on-surface/50 hover:text-primary-container transition-all hover:translate-x-1 inline-block">Privacy Policy</button></li>
            <li><button onClick={() => window.scrollTo(0,0)} className="text-on-surface/50 hover:text-primary-container transition-all hover:translate-x-1 inline-block">Terms of Service</button></li>
            <li><button onClick={() => scrollToSection('experience')} className="text-on-surface/50 hover:text-primary-container transition-all hover:translate-x-1 inline-block">Coffee Sourcing</button></li>
            <li><button onClick={() => scrollToSection('contact')} className="text-on-surface/50 hover:text-primary-container transition-all hover:translate-x-1 inline-block">Artist Submission</button></li>
          </ul>
        </div>
        <div className="space-y-6">
          <h4 className="text-primary-container text-xs font-bold uppercase tracking-widest">Visit Us</h4>
          <p className="text-on-surface/50 text-sm tracking-widest uppercase">
            Road No. 10, Banjara Hills<br />
            Hyderabad, Telangana 500034
          </p>
          <div className="pt-4">
            <div className="text-primary-container text-sm font-bold uppercase tracking-widest">Open Hours</div>
            <p className="text-on-surface/50 text-sm mt-1">Daily: 10:00 AM – 10:00 PM</p>
          </div>
          <div className="pt-8 text-xs text-on-surface/30 tracking-widest uppercase">
            © 2024 The Gallery Café. Curated Excellence.
          </div>
        </div>
      </footer>
    </div>
  );
}
