import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Shield, Globe, Award, Target, Eye, ArrowRight } from 'lucide-react';
import SmartImage from '../components/SmartImage';
import { IMAGE_ASSETS } from '../services/api';

const TEAM = [
  {
    name: 'Dr. Kavita Nair',
    role: 'Lead Horticulturist',
    bio: 'Specializes in high-PM2.5 tolerant native species and soil-free hydroponic substrates.',
    img: IMAGE_ASSETS.botanicalGreenhouse,
  },
  {
    name: 'Arjun Kapoor',
    role: 'Structural & Facade Architect',
    bio: 'Designs lightweight aluminum sub-frames with zero wall seepage for high-rise towers.',
    img: IMAGE_ASSETS.corporateFacade,
  },
  {
    name: 'Siddharth Rao',
    role: 'Smart Irrigation Engineer',
    bio: 'Builds weather-aware drip automation and moisture telemetry for effortless upkeep.',
    img: IMAGE_ASSETS.smartIrrigation,
  },
];

const About: React.FC = () => {
  return (
    <div className="pb-20">
      {/* Header */}
      <section className="green-gradient py-24 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Our Mission for a <span className="text-emerald-200">Sustainable Future</span>
          </h1>
          <p className="text-xl text-emerald-50">
            Combating urban air pollution through architectural greenery and OxyWall&apos;s innovative botanical engineering.
          </p>
        </div>
      </section>

      {/* The Problem */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            <SmartImage
              src={IMAGE_ASSETS.concreteBefore}
              alt="Concrete Urban Wall"
              className="rounded-3xl shadow-xl h-72 w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <SmartImage
              src={IMAGE_ASSETS.officeLivingWall}
              alt="OxyWall Living Transformation"
              className="rounded-3xl shadow-xl h-72 w-full object-cover mt-8"
            />
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl font-extrabold text-gray-900">The Problem: Urban Air Quality</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Cities are recording dangerously high PM2.5 levels. Rapid urbanization has led to a lack of horizontal space for traditional greenery.
            </p>
            <div className="bg-rose-50 p-6 rounded-2xl border-l-4 border-rose-500">
              <p className="text-rose-800 font-medium italic">
                &ldquo;Traditional air purifiers are a temporary fix. We need long-term biological solutions that restore our city&apos;s ecosystem.&rdquo;
              </p>
            </div>
            <p className="text-gray-600 leading-relaxed">
              OxyWall was founded to bridge this gap. By utilizing vertical space on residential towers, corporate offices, and urban infrastructure, we are creating &ldquo;Vertical Forests&rdquo; that act as the city&apos;s second lung.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Target, title: 'Mission', desc: 'To install 1 million square feet of green walls across major cities by 2026.' },
              { icon: Eye, title: 'Vision', desc: 'A future where architecture and nature coexist to provide clean air for every citizen.' },
              { icon: Globe, title: 'Impact', desc: 'Reducing the carbon footprint of buildings by up to 20% through natural insulation.' },
            ].map((item, i) => (
              <div key={i} className="text-center group p-6 rounded-3xl hover:bg-emerald-50/40 transition-colors">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-600 transition-all">
                  <item.icon className="text-emerald-600 h-8 w-8 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering & Horticulture Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="text-emerald-600 font-bold uppercase tracking-widest text-xs mb-2">Behind Every Wall</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Botanical & Engineering Team</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member, idx) => (
            <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <SmartImage src={member.img} alt={member.name} className="h-56 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm font-semibold text-emerald-600 mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications & CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold mb-10 text-gray-900">Trusted & Certified</h2>
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="bg-white border border-gray-200 px-8 py-4 rounded-2xl font-bold flex items-center space-x-2 shadow-sm text-gray-700">
            <Award className="h-6 w-6 text-emerald-600" /> <span>Green Building Council</span>
          </div>
          <div className="bg-white border border-gray-200 px-8 py-4 rounded-2xl font-bold flex items-center space-x-2 shadow-sm text-gray-700">
            <Shield className="h-6 w-6 text-emerald-600" /> <span>ISO 14001 Certified</span>
          </div>
          <div className="bg-white border border-gray-200 px-8 py-4 rounded-2xl font-bold flex items-center space-x-2 shadow-sm text-gray-700">
            <Leaf className="h-6 w-6 text-emerald-600" /> <span>Horticulture Society</span>
          </div>
        </div>
        <Link
          to="/booking"
          className="inline-flex items-center bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg"
        >
          Schedule a Site Assessment <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </section>
    </div>
  );
};

export default About;
