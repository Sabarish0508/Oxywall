import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle,
  Wind,
  Droplets,
  Thermometer,
  ArrowRight,
  ShieldCheck,
  Users,
  Leaf,
  Sparkles,
  ChevronDown,
  Quote,
  SlidersHorizontal,
} from 'lucide-react';
import SmartImage from '../components/SmartImage';
import { IMAGE_ASSETS } from '../services/api';

const PLANT_SPOTLIGHT = [
  {
    name: 'Snake Plant',
    scientific: 'Dracaena trifasciata',
    benefit: 'Releases O₂ at night & filters benzene',
    tag: 'Nighttime Oxygen',
    img: IMAGE_ASSETS.snakePlant,
  },
  {
    name: 'Peace Lily',
    scientific: 'Spathiphyllum',
    benefit: 'Absorbs airborne mold spores & VOCs',
    tag: 'Toxin Filter',
    img: IMAGE_ASSETS.peaceLily,
  },
  {
    name: 'Swiss Cheese Plant',
    scientific: 'Monstera deliciosa',
    benefit: 'Broad leaves trap PM2.5 & urban dust',
    tag: 'PM2.5 Capture',
    img: IMAGE_ASSETS.mossWall,
  },
  {
    name: 'Tropical Pothos Mix',
    scientific: 'Epipremnum aureum',
    benefit: 'Fast-growing evergreen cooling canopy',
    tag: 'Thermal Shield',
    img: IMAGE_ASSETS.indoorFoliage,
  },
];

const FAQS = [
  {
    q: 'Will a vertical garden cause wall dampness or seepage?',
    a: 'No. Every OxyWall system uses a waterproof PVC backing board and ventilated air-gap aluminum frame, keeping your original masonry completely dry.',
  },
  {
    q: 'Can natural plants survive extreme Delhi summers and winters?',
    a: 'Yes. We curate hardy native and tropical species matched to your wall’s exact sunlight hours, paired with automated micro-drip misting.',
  },
  {
    q: 'How much maintenance does a living green wall require?',
    a: 'With our automated irrigation timer, daily care is hands-free. Our horticulture team also offers monthly pruning and nutrient top-up visits.',
  },
  {
    q: 'How long does installation take?',
    a: 'Most residential balcony or living-room walls (50–150 sq.ft.) are installed cleanly in 1 to 2 days.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Rohan Malhotra',
    role: 'Homeowner, Gurgaon',
    quote: 'Our west-facing balcony used to radiate heat all afternoon. After OxyWall installed the 120 sq.ft. living wall, the room feels noticeably cooler and fresher.',
    avatar: IMAGE_ASSETS.pottedStudio,
  },
  {
    name: 'Ananya Verma',
    role: 'Principal Architect, New Delhi',
    quote: 'Their lightweight hydroponic modules and clean drip plumbing made it effortless to integrate greenery into our client’s corporate lobby.',
    avatar: IMAGE_ASSETS.modernOffice,
  },
  {
    name: 'Vikram Sethi',
    role: 'Facilities Lead, Noida',
    quote: 'Zero seepage, punctual maintenance visits, and visitors always stop to photograph our reception moss wall.',
    avatar: IMAGE_ASSETS.commercialLounge,
  },
];

const Home: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(58);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative min-h-[620px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SmartImage
            src={IMAGE_ASSETS.heroWall}
            alt="Lush OxyWall Vertical Garden"
            loading="eager"
            className="w-full h-full object-cover brightness-[0.45]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/85 via-emerald-950/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 text-emerald-200 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
              <span>Delhi-NCR Biophilic Architecture</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
              Walls that <br />
              <span className="text-emerald-400">Breathe.</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Transforming urban landscapes with OxyWall&apos;s lush vertical gardens that act as natural air purifiers for your home and office.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/booking"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all transform hover:scale-105 shadow-xl shadow-emerald-950/40"
              >
                Book Installation <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/calculator"
                className="bg-white/10 backdrop-blur-md border border-white/25 hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold text-lg text-center transition-all"
              >
                Estimate Impact
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-emerald-50 -mt-28 relative z-20">
          <div className="text-center">
            <div className="bg-emerald-100 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Wind className="text-emerald-600 h-7 w-7 md:h-8 md:w-8" />
            </div>
            <h3 className="text-3xl font-extrabold text-gray-900">45%</h3>
            <p className="text-gray-500 text-sm font-medium">CO2 Reduction</p>
          </div>
          <div className="text-center">
            <div className="bg-emerald-100 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Thermometer className="text-emerald-600 h-7 w-7 md:h-8 md:w-8" />
            </div>
            <h3 className="text-3xl font-extrabold text-gray-900">-5°C</h3>
            <p className="text-gray-500 text-sm font-medium">Temperature Drop</p>
          </div>
          <div className="text-center">
            <div className="bg-emerald-100 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Droplets className="text-emerald-600 h-7 w-7 md:h-8 md:w-8" />
            </div>
            <h3 className="text-3xl font-extrabold text-gray-900">100+</h3>
            <p className="text-gray-500 text-sm font-medium">Smart Projects</p>
          </div>
          <div className="text-center">
            <div className="bg-emerald-100 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="text-emerald-600 h-7 w-7 md:h-8 md:w-8" />
            </div>
            <h3 className="text-3xl font-extrabold text-gray-900">99%</h3>
            <p className="text-gray-500 text-sm font-medium">Customer Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center mb-12">
          <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-4xl font-extrabold text-gray-900">Premium Green Solutions</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Natural Vertical Garden',
              desc: 'Living, breathing plant systems for maximum oxygen.',
              price: 'From ₹800/sqft',
              img: IMAGE_ASSETS.naturalWall,
            },
            {
              title: 'Artificial Green Wall',
              desc: 'Maintenance-free aesthetic for high-traffic zones.',
              price: 'From ₹350/sqft',
              img: IMAGE_ASSETS.artificialWall,
            },
            {
              title: 'Smart Irrigation',
              desc: 'Automated nutrient and water delivery systems.',
              price: 'IoT Enabled',
              img: IMAGE_ASSETS.smartIrrigation,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg border border-gray-100 transition-all hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-64 overflow-hidden">
                <SmartImage
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-emerald-800 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
                  {item.price}
                </span>
              </div>
              <div className="p-8">
                <h4 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h4>
                <p className="text-gray-600 mb-6">{item.desc}</p>
                <Link to="/services" className="text-emerald-600 font-semibold flex items-center group-hover:underline">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Before & After Transformation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] p-6 md:p-12 shadow-xl border border-emerald-50 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Visual Transformation</span>
            </span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              From Bare Concrete to <span className="text-emerald-600">Living Canopy</span>
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Slide to compare a standard urban wall against an OxyWall modular installation. Our systems mount cleanly with zero masonry damage.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="text-xs font-bold uppercase text-gray-400">Install Time</p>
                <p className="text-xl font-extrabold text-gray-900 mt-1">24–48 hrs</p>
              </div>
              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                <p className="text-xs font-bold uppercase text-emerald-700">Wall Protection</p>
                <p className="text-xl font-extrabold text-emerald-900 mt-1">100% Dry</p>
              </div>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center text-emerald-600 font-bold hover:underline pt-2"
            >
              Explore Real Case Studies <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-80 md:h-[400px] w-full rounded-3xl overflow-hidden shadow-lg select-none">
              <SmartImage
                src={IMAGE_ASSETS.officeLivingWall}
                alt="After OxyWall green installation"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <SmartImage
                  src={IMAGE_ASSETS.concreteBefore}
                  alt="Before bare concrete wall"
                  className="absolute inset-0 w-full h-full object-cover grayscale contrast-110"
                />
              </div>

              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white text-emerald-700 rounded-full shadow-xl flex items-center justify-center font-bold text-xs border-2 border-emerald-500">
                  ⇄
                </div>
              </div>

              <span className="absolute top-4 left-4 bg-black/65 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                Before
              </span>
              <span className="absolute top-4 right-4 bg-emerald-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                After OxyWall
              </span>

              <input
                type="range"
                min={10}
                max={90}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare before and after wall transformation"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Air-Purifying Plant Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-2">Botanical Engineering</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">Air-Purifying Plant Palette</h3>
          </div>
          <Link to="/calculator" className="text-emerald-600 font-bold flex items-center hover:underline">
            Calculate Your Wall&apos;s Impact <ArrowRight className="ml-1.5 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANT_SPOTLIGHT.map((plant, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all"
            >
              <div className="relative h-52 overflow-hidden">
                <SmartImage
                  src={plant.img}
                  alt={plant.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute bottom-3 left-3 bg-emerald-950/80 backdrop-blur-sm text-emerald-200 text-[11px] font-bold px-3 py-1 rounded-full">
                  {plant.tag}
                </span>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-lg text-gray-900">{plant.name}</h4>
                <p className="text-xs italic text-emerald-600 mb-2">{plant.scientific}</p>
                <p className="text-sm text-gray-600">{plant.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-emerald-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-extrabold mb-8 leading-tight">
                Why <span className="text-emerald-400">OxyWall</span> is the Right Choice
              </h2>
              <div className="space-y-6">
                {[
                  'Specialized selection of high-AQI improvement plants',
                  'Patented lightweight hydroponic modules',
                  'AI-driven automated irrigation scheduling',
                  '24/7 dedicated maintenance support',
                  'Proven results in urban micro-climates',
                ].map((text, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <CheckCircle className="text-emerald-400 h-6 w-6 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-200 text-lg">{text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <SmartImage
                src={IMAGE_ASSETS.botanicalGreenhouse}
                alt="Botanical engineering nursery and modules"
                className="rounded-3xl shadow-2xl w-full h-[380px] object-cover"
              />
              <div className="absolute -bottom-8 -left-6 bg-white p-7 rounded-2xl shadow-xl hidden md:block">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-emerald-100 rounded-xl">
                    <Users className="text-emerald-600 h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-extrabold text-xl">500+</p>
                    <p className="text-gray-500 text-sm">Happy Clients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & FAQs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <div className="text-center mb-10">
            <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-2">Client Stories</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">Loved by Homes & Architects</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 flex flex-col justify-between">
                <div>
                  <Quote className="h-8 w-8 text-emerald-200 mb-4" />
                  <p className="text-gray-600 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
                  <SmartImage src={t.avatar} alt={t.name} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-emerald-600 font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-extrabold text-gray-900">Frequently Asked Questions</h3>
          </div>
          <div className="space-y-3">
            {FAQS.map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between font-bold text-gray-900 hover:bg-emerald-50/40 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-emerald-600 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="green-gradient rounded-[3rem] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Ready to breathe better?</h2>
            <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto">
              Schedule a free consultation and wall assessment today. Our experts will help you choose the best OxyWall solution for your space.
            </p>
            <Link
              to="/booking"
              className="inline-block bg-white text-emerald-800 px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl"
            >
              Get a Free Quote
            </Link>
          </div>
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Leaf className="h-64 w-64 rotate-45" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
