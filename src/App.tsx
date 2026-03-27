import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer 
} from 'recharts';
import { ShoppingCart, MapPin, Clock, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { PRODUCTS, Product } from './constants';
import { cn } from './lib/utils';
import { Helmet, HelmetProvider } from 'react-helmet-async';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-burgundy/90 backdrop-blur-md border-b border-white/10 px-6 py-4">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center">
          <span className="text-burgundy font-display font-bold text-xl">DP</span>
        </div>
        <span className="font-display text-cream text-lg tracking-tighter">DR PEPPER</span>
      </div>
      <div className="hidden md:flex gap-8 text-cream/70 font-display text-xs tracking-widest uppercase">
        <a href="#flavors" className="hover:text-cream transition-colors">Flavors</a>
        <a href="#quiz" className="hover:text-cream transition-colors">Flavor Matcher</a>
        <a href="#fan-zone" className="hover:text-cream transition-colors">Fan Zone</a>
      </div>
      <button className="btn-primary py-2 px-6 text-xs">Pepper Pack</button>
    </div>
  </nav>
);

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Carbonation Effect */}
      <div className="absolute inset-0 z-0 bg-burgundy">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="bubble"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-20px',
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl text-cream leading-[0.9] mb-6">
            The <span className="text-white">Indescribable</span> Experience
          </h1>
          <p className="text-cream/80 text-lg md:text-xl max-w-lg mb-8 font-light leading-relaxed">
            23 unique flavors blended into one legendary taste. Since 1885, we've been crafting the boldest soda experience on the planet.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#flavors" className="btn-primary">Discover Flavors</a>
            <a href="#quiz" className="px-8 py-3 rounded-full border border-cream/30 text-cream font-display text-sm tracking-widest hover:bg-cream/10 transition-all">Find Your Match</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: "spring" }}
          className="relative aspect-square flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-white/5 rounded-full blur-3xl animate-pulse" />
          <img 
            src="https://picsum.photos/seed/drpepper-can/800/1200" 
            alt="Dr Pepper Can" 
            className="relative z-10 w-full max-w-md drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] hover:rotate-6 transition-transform duration-500 cursor-pointer"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
};

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 14); // 14 days from now

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 mt-6">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="text-center">
          <div className="bg-burgundy text-cream w-12 h-12 rounded-lg flex items-center justify-center text-xl font-display font-bold">
            {value}
          </div>
          <span className="text-[10px] uppercase tracking-widest text-burgundy/40 mt-1 block">{label}</span>
        </div>
      ))}
    </div>
  );
};

const FlavorCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % PRODUCTS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length);

  const currentProduct = PRODUCTS[currentIndex];

  return (
    <section id="flavors" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-6xl text-burgundy mb-4">Flavor Discovery</h2>
            <p className="text-burgundy/60 max-w-md">Explore our core lineup and find the unique blend that speaks to you.</p>
          </div>
          <div className="flex gap-4">
            <button onClick={prev} className="p-4 rounded-full border border-burgundy/20 hover:bg-burgundy hover:text-cream transition-all">
              <ChevronLeft size={24} />
            </button>
            <button onClick={next} className="p-4 rounded-full border border-burgundy/20 hover:bg-burgundy hover:text-cream transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img 
                src={currentProduct.image} 
                alt={currentProduct.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {currentProduct.limitedEdition && (
                <div className="absolute top-6 left-6 bg-burgundy text-cream px-4 py-2 rounded-full font-display text-[10px] tracking-widest flex items-center gap-2">
                  <Clock size={12} /> LIMITED EDITION
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-5xl text-burgundy mb-6 leading-none">{currentProduct.name}</h3>
              <p className="text-xl text-burgundy/70 mb-8 leading-relaxed italic">
                "{currentProduct.description}"
              </p>

              <div className="mb-10">
                <h4 className="text-xs tracking-[0.2em] text-burgundy/40 mb-4">Flavor Profile</h4>
                <div className="h-[300px] w-full bg-white rounded-2xl p-4 shadow-inner">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={currentProduct.flavorProfile}>
                      <PolarGrid stroke="#711F25" strokeOpacity={0.1} />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#711F25', fontSize: 10, fontWeight: 600 }} />
                      <Radar
                        name={currentProduct.name}
                        dataKey="value"
                        stroke="#711F25"
                        fill="#711F25"
                        fillOpacity={0.6}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {currentProduct.limitedEdition && (
                <div className="mb-10">
                  <h4 className="text-xs tracking-[0.2em] text-burgundy/40 mb-4">Offer Ends In:</h4>
                  <CountdownTimer />
                </div>
              )}

              <div className="flex flex-wrap gap-4">
                <button className="btn-primary flex items-center gap-2">
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                <button className="flex items-center gap-2 px-8 py-3 rounded-full border border-burgundy/20 text-burgundy font-display text-sm tracking-widest hover:bg-burgundy/5 transition-all">
                  <MapPin size={18} /> Find in Store
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const FlavorQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<Product | null>(null);

  const questions = [
    {
      q: "How do you start your morning?",
      options: [
        { text: "Bold and strong", value: "bold" },
        { text: "Sweet and creamy", value: "sweet" },
        { text: "Light and refreshing", value: "light" }
      ]
    },
    {
      q: "What's your ideal weekend vibe?",
      options: [
        { text: "Classic road trip", value: "classic" },
        { text: "Cozy movie marathon", value: "cozy" },
        { text: "High-energy adventure", value: "energy" }
      ]
    },
    {
      q: "Pick a flavor accent:",
      options: [
        { text: "Spicy kick", value: "spicy" },
        { text: "Smooth vanilla", value: "smooth" },
        { text: "Fruity burst", value: "fruit" }
      ]
    }
  ];

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Logic to match flavor
      const match = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
      setResult(match);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <section id="quiz" className="py-24 bg-burgundy text-cream relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl mb-4">Flavor Matcher</h2>
          <p className="text-cream/60">Answer 3 quirky questions to find your perfect Dr Pepper match.</p>
        </div>

        <div className="glass-card min-h-[400px] flex flex-col justify-center">
          {!result ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center"
              >
                <span className="text-xs tracking-[0.3em] text-cream/40 uppercase mb-4 block">Question {step + 1} of 3</span>
                <h3 className="text-3xl mb-10">{questions[step].q}</h3>
                <div className="grid gap-4">
                  {questions[step].options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleAnswer(opt.value)}
                      className="w-full py-4 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all text-lg"
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <Sparkles className="mx-auto mb-6 text-cream animate-bounce" size={48} />
              <h3 className="text-2xl mb-2">Your Perfect Match:</h3>
              <h4 className="text-5xl mb-6 text-white">{result.name}</h4>
              <p className="text-cream/70 mb-8 italic">"The bold choice for your unique spirit."</p>
              
              <div className="bg-white/10 p-6 rounded-2xl mb-8 border border-white/10">
                <p className="text-xs uppercase tracking-widest mb-2 text-cream/50">Your Exclusive Code</p>
                <p className="text-3xl font-display font-bold text-white tracking-tighter">PEPPERPACK23</p>
                <p className="text-[10px] mt-2 text-cream/40">Use at checkout for 15% off your first order.</p>
              </div>

              <div className="flex gap-4 justify-center">
                <button onClick={reset} className="px-8 py-3 rounded-full border border-white/20 text-cream font-display text-sm tracking-widest hover:bg-white/10 transition-all">Try Again</button>
                <button className="btn-primary bg-cream text-burgundy">Join the Pack</button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

const FanZone = () => (
  <section id="fan-zone" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl text-burgundy mb-4">Fan Zone</h2>
        <p className="text-burgundy/60">Join millions of Pepper fans sharing their unique experiences.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: "Sarah J.", text: "Nothing beats that first sip of Original. It's my daily ritual.", handle: "@pepper_fan_99" },
          { name: "Mike R.", text: "The Cream Soda blend is a game changer. So smooth!", handle: "@mikey_soda" },
          { name: "Alex L.", text: "Zero Sugar tastes exactly like the real thing. No compromises.", handle: "@alex_zero" }
        ].map((fan, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="p-8 rounded-3xl bg-cream/30 border border-burgundy/5"
          >
            <p className="text-lg text-burgundy mb-6 leading-relaxed">"{fan.text}"</p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-burgundy rounded-full flex items-center justify-center text-cream font-bold">
                {fan.name[0]}
              </div>
              <div>
                <p className="font-display text-sm text-burgundy">{fan.name}</p>
                <p className="text-xs text-burgundy/40">{fan.handle}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-burgundy text-cream py-16 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
      <div className="col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-cream rounded-full flex items-center justify-center">
            <span className="text-burgundy font-display font-bold text-sm">DP</span>
          </div>
          <span className="font-display text-cream text-lg tracking-tighter">DR PEPPER</span>
        </div>
        <p className="text-cream/60 max-w-sm leading-relaxed">
          Dr Pepper is a registered trademark of Dr Pepper/Seven Up, Inc. © 2026. Always unique, always indescribable.
        </p>
      </div>
      <div>
        <h4 className="font-display text-xs tracking-widest uppercase mb-6">Explore</h4>
        <ul className="grid gap-4 text-cream/40 text-sm">
          <li><a href="#" className="hover:text-cream transition-colors">Our Story</a></li>
          <li><a href="#" className="hover:text-cream transition-colors">Sustainability</a></li>
          <li><a href="#" className="hover:text-cream transition-colors">Careers</a></li>
          <li><a href="#" className="hover:text-cream transition-colors">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-display text-xs tracking-widest uppercase mb-6">Legal</h4>
        <ul className="grid gap-4 text-cream/40 text-sm">
          <li><a href="#" className="hover:text-cream transition-colors">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-cream transition-colors">Terms of Service</a></li>
          <li><a href="#" className="hover:text-cream transition-colors">Cookie Settings</a></li>
        </ul>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen">
        <Helmet>
          <title>Dr Pepper | The Indescribable Experience of 23 Flavors</title>
          <meta name="description" content="Discover the unique blend of 23 flavors with Dr Pepper. Explore our varieties, find your perfect match, and join the Pepper Pack." />
        </Helmet>
        
        <Navbar />
        <main>
          <Hero />
          <FlavorCarousel />
          <FlavorQuiz />
          <FanZone />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}
