import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { extractApiError, IMAGE_ASSETS, productApi } from '../services/api';
import { MossProduct } from '../types';
import SmartImage from '../components/SmartImage';

const Services: React.FC = () => {
  const [products, setProducts] = useState<MossProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    productApi
      .getAvailable()
      .then((data) => setProducts(data))
      .catch((err) => setError(extractApiError(err, 'Unable to load moss wall products from backend.')))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-gray-50 pb-16">
      <section className="bg-white py-14 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Turnkey Green Systems
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-5">
            Our Green <span className="text-emerald-600">Solutions</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            From residential balconies to massive corporate facades, we engineer a moss wall solution for every vertical space.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-10">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-rose-500 bg-white rounded-3xl border border-rose-100 p-8">
            <AlertCircle className="h-12 w-12 mx-auto mb-4" />
            <p className="font-semibold">{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <AlertCircle className="h-12 w-12 mx-auto mb-4" />
            <p>No available moss wall products found.</p>
          </div>
        ) : (
          products.map((product) => {
            const benefits = product.benefits?.split(',').filter((b) => b.trim()) || [];
            const photoUrl = product.imageUrl || IMAGE_ASSETS.naturalWall;

            return (
              <div
                key={product.id}
                className="bg-white rounded-[2.5rem] shadow-lg border border-emerald-50 overflow-hidden flex flex-col md:flex-row items-stretch transition-all hover:shadow-2xl"
              >
                <div className="relative md:w-2/5 min-h-[260px] overflow-hidden">
                  <SmartImage src={photoUrl} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 flex items-center space-x-3">
                    <div className="p-3 bg-white/95 backdrop-blur-sm rounded-2xl shadow-md">
                      <Leaf className="h-6 w-6 text-emerald-600" />
                    </div>
                    <span className="bg-emerald-950/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                      {product.available ? 'Available Now' : 'Currently Unavailable'}
                    </span>
                  </div>
                </div>

                <div className="p-7 md:p-10 md:w-3/5 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                      <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">{product.name}</h3>
                      <span className="text-emerald-700 font-bold bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full text-sm">
                        ₹{Number(product.pricePerSqft).toLocaleString()} / sqft
                      </span>
                    </div>
                    <p className="text-gray-600 text-lg mb-7 leading-relaxed">{product.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                      {benefits.map((b, i) => (
                        <div
                          key={i}
                          className="flex items-center space-x-2 text-sm text-gray-700 bg-gray-50 px-3.5 py-2.5 rounded-xl border border-gray-100"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                          <span>{b.trim()}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-gray-100">
                    <Link
                      to={`/booking?productId=${product.id}`}
                      className="inline-flex items-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full font-bold transition-all shadow-md"
                    >
                      Book Installation <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                    <Link
                      to={`/calculator?productId=${product.id}`}
                      className="text-sm font-semibold text-gray-500 hover:text-emerald-600 transition-colors"
                    >
                      Estimate Cost & AQI Impact →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })
        )}

        {/* Smart Irrigation Add-on Banner */}
        <div className="bg-emerald-950 rounded-[2.5rem] overflow-hidden text-white grid grid-cols-1 lg:grid-cols-12 items-center shadow-2xl">
          <div className="lg:col-span-5 h-64 lg:h-full">
            <SmartImage
              src={IMAGE_ASSETS.smartIrrigation}
              alt="Smart drip irrigation module"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 md:p-12 space-y-5">
            <span className="inline-block bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
              Automated Care Add-On
            </span>
            <h3 className="text-3xl font-extrabold">IoT Drip Irrigation & Monthly Maintenance</h3>
            <p className="text-emerald-100/80 leading-relaxed">
              Every living wall can be paired with moisture sensors, automated nutrient dosing, and monthly visits from our horticulture specialists.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/booking"
                className="bg-white text-emerald-950 px-6 py-3 rounded-full font-bold hover:bg-emerald-50 transition-colors"
              >
                Book Site Assessment
              </Link>
              <Link
                to="/calculator"
                className="border border-white/25 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                Open Calculator
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
