import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Wind,
  Thermometer,
  Leaf,
  Info,
  ShieldCheck,
  IndianRupee,
  HeartPulse,
  Droplet,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import SmartImage from '../components/SmartImage';
import { calculatorApi, extractApiError, IMAGE_ASSETS, productApi } from '../services/api';
import { CalculatorEstimate, MossProduct } from '../types';
import { useAuth } from '../context/AuthContext';

const getProductIcon = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes('living') || lower.includes('live')) return Droplet;
  if (lower.includes('preserved')) return HeartPulse;
  return Leaf;
};

const Calculator: React.FC = () => {
  const locationHook = useLocation();
  const navigate = useNavigate();
  const { user, savePendingDraft } = useAuth();

  const [products, setProducts] = useState<MossProduct[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [width, setWidth] = useState<number>(10);
  const [height, setHeight] = useState<number>(8);
  const [setting, setSetting] = useState<string>('residential');

  const [estimate, setEstimate] = useState<CalculatorEstimate | null>(null);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(locationHook.search);
    const paramProductId = Number(params.get('productId'));

    productApi
      .getAvailable()
      .then((list) => {
        setProducts(list);
        if (list.length > 0) {
          const matched = paramProductId ? list.find((p) => p.id === paramProductId) : null;
          const preferred =
            matched || list.find((p) => p.name.toLowerCase().includes('living')) || list[0];
          setSelectedProductId(preferred.id);
        }
      })
      .catch((err) => setError(extractApiError(err, 'Unable to load moss wall pricing from backend.')))
      .finally(() => setLoadingProducts(false));
  }, [locationHook.search]);

  useEffect(() => {
    if (!selectedProductId || width < 1 || height < 1) return;

    const timer = setTimeout(() => {
      calculatorApi
        .estimate({
          productId: selectedProductId,
          width,
          height,
          setting,
        })
        .then((res) => {
          setEstimate(res);
          setError('');
        })
        .catch((err) => setError(extractApiError(err, 'Failed to calculate estimate.')));
    }, 120);

    return () => clearTimeout(timer);
  }, [selectedProductId, width, height, setting]);

  const selectedProduct = products.find((p) => p.id === selectedProductId) || products[0];
  const area = width * height;
  const fallbackCost = selectedProduct ? area * Number(selectedProduct.pricePerSqft) : 0;

  const displayedArea = estimate?.area ?? area;
  const displayedCost = estimate?.estimatedCost ?? fallbackCost;
  const displayedRate = estimate?.pricePerSqft ?? (selectedProduct ? Number(selectedProduct.pricePerSqft) : 0);
  const dust = estimate?.dustReduction ?? 0;
  const pm25 = estimate?.pm25Mitigation ?? 0;
  const temp = estimate?.tempReduction ?? 0;
  const co2 = estimate?.co2Absorption ?? 0;
  const greenScore = estimate?.greenScore ?? 0;

  const handleBookClick = () => {
    if (!selectedProduct) return;
    savePendingDraft({
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      wallWidth: width,
      wallHeight: height,
      estimatedPrice: displayedCost,
    });

    const target = `/booking?productId=${selectedProduct.id}&width=${width}&height=${height}`;
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(target)}`);
    } else {
      navigate(target);
    }
  };

  return (
    <div className="relative min-h-screen py-10 px-4 bg-gray-50 font-inter">
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-emerald-50/50 to-transparent pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            <Leaf className="h-3 w-3" />
            <span>Biological Impact Estimator</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            Configure Your <span className="text-emerald-600">Green Wall</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            Specify your dimensions and moss wall type to calculate live installation costs and environmental benefits.
          </p>
        </div>

        {error && (
          <div className="max-w-3xl mx-auto mb-6 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-2xl text-sm flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Input Panel */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-xl border border-gray-100 h-full flex flex-col justify-between">
              <div className="space-y-8">
                {/* 1. Moss Wall Type Selection */}
                <div>
                  <div className="flex justify-between items-end mb-6">
                    <label className="text-sm font-black text-gray-900 uppercase tracking-widest">1. Select Moss Type</label>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Live Pricing</span>
                  </div>

                  {loadingProducts ? (
                    <div className="flex justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {products.map((product) => {
                        const Icon = getProductIcon(product.name);
                        const isSelected = selectedProductId === product.id;
                        return (
                          <button
                            key={product.id}
                            onClick={() => setSelectedProductId(product.id)}
                            className={`group relative flex flex-col items-center justify-center p-4 rounded-[2rem] border-2 transition-all duration-300 text-center ${
                              isSelected
                                ? 'border-emerald-500 bg-emerald-50/50 shadow-lg shadow-emerald-500/10'
                                : 'border-gray-100 bg-white hover:border-emerald-200 hover:shadow-md'
                            }`}
                          >
                            <div className="w-full h-20 rounded-2xl overflow-hidden mb-3 relative">
                              <SmartImage
                                src={product.imageUrl || IMAGE_ASSETS.naturalWall}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                              <div
                                className={`absolute bottom-1.5 right-1.5 p-1.5 rounded-xl transition-colors ${
                                  isSelected ? 'bg-emerald-600 text-white' : 'bg-white/90 text-emerald-600'
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <span
                                className={`text-xs font-black uppercase tracking-tight block ${
                                  isSelected ? 'text-emerald-900' : 'text-gray-700'
                                }`}
                              >
                                {product.name}
                              </span>
                              <p className="text-xs font-extrabold text-emerald-600">
                                ₹{Number(product.pricePerSqft).toLocaleString()} / sqft
                              </p>
                            </div>

                            {isSelected && (
                              <div className="absolute top-3 right-3 bg-white rounded-full p-0.5 text-emerald-600 shadow">
                                <ShieldCheck className="h-4 w-4" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 2. Dimensions */}
                <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-gray-900 uppercase tracking-widest">2. Wall Dimensions (Feet)</span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                      {width} × {height} ft
                    </span>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Width</span>
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            min={1}
                            max={500}
                            value={width}
                            onChange={(e) => setWidth(Math.max(1, Math.min(500, Number(e.target.value) || 1)))}
                            className="w-20 text-center bg-white px-2 py-1 rounded-full border border-gray-200 text-sm font-black text-emerald-700"
                          />
                          <span className="text-xs font-bold text-gray-500">ft</span>
                        </div>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="150"
                        value={Math.min(150, width)}
                        onChange={(e) => setWidth(parseInt(e.target.value, 10))}
                        className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-600"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Height</span>
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            min={1}
                            max={500}
                            value={height}
                            onChange={(e) => setHeight(Math.max(1, Math.min(500, Number(e.target.value) || 1)))}
                            className="w-20 text-center bg-white px-2 py-1 rounded-full border border-gray-200 text-sm font-black text-emerald-700"
                          />
                          <span className="text-xs font-bold text-gray-500">ft</span>
                        </div>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="100"
                        value={Math.min(100, height)}
                        onChange={(e) => setHeight(parseInt(e.target.value, 10))}
                        className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-600"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Setting */}
                <div>
                  <label className="block text-sm font-black text-gray-900 uppercase tracking-widest mb-4">3. Project Setting</label>
                  <div className="relative group">
                    <select
                      value={setting}
                      onChange={(e) => setSetting(e.target.value)}
                      className="w-full p-4 rounded-2xl border-2 border-gray-100 bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-gray-700 shadow-sm appearance-none cursor-pointer"
                    >
                      <option value="residential">Residential (Home/Balcony)</option>
                      <option value="commercial">Commercial (Office/Retail)</option>
                      <option value="industrial">High Pollution (Industrial)</option>
                      <option value="school">Educational (School/Campus)</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-emerald-500 transition-colors rotate-90" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Result Panel */}
          <div className="lg:col-span-6">
            <div className="bg-emerald-950 text-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl h-full flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-600/5 rounded-full -mr-40 -mt-40 blur-[120px] pointer-events-none"></div>

              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-black text-white mb-2 tracking-tight">Impact Projection</h3>
                    <p className="text-emerald-400/80 text-sm font-medium tracking-wide">
                      {selectedProduct?.name || 'Select a moss wall product'}
                    </p>
                  </div>
                  <div className="bg-emerald-400 text-emerald-950 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                    {displayedArea} SQ. FT.
                  </div>
                </div>

                {/* Investment Card */}
                <div className="bg-white/5 border border-white/10 p-7 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center space-x-6">
                    <div className="p-5 bg-emerald-500/20 rounded-[1.5rem] border border-white/5 shadow-inner">
                      <IndianRupee className="text-emerald-400 h-10 w-10" />
                    </div>
                    <div>
                      <p className="text-emerald-300 text-[11px] font-black uppercase tracking-[0.2em] mb-1">Estimated Cost</p>
                      <p className="text-4xl font-black text-white tabular-nums">
                        ₹{Number(displayedCost).toLocaleString()}
                      </p>
                      <p className="text-emerald-400/60 text-[10px] font-bold mt-1 uppercase tracking-tighter">
                        Turnkey Installation Included
                      </p>
                    </div>
                  </div>
                  <div className="bg-white text-emerald-950 px-6 py-3 rounded-2xl text-center shadow-lg">
                    <p className="text-[10px] font-black uppercase tracking-tighter opacity-50">Unit Rate</p>
                    <p className="text-lg font-black leading-none mt-1">
                      ₹{Number(displayedRate).toLocaleString()}
                      <span className="text-xs">/sqft</span>
                    </p>
                  </div>
                </div>

                {/* Metric Grids */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  <div className="group space-y-4">
                    <div className="flex items-center space-x-3 text-emerald-400">
                      <Wind className="h-5 w-5" />
                      <span className="text-[11px] font-black uppercase tracking-[0.2em]">Dust Red.</span>
                    </div>
                    <p className="text-4xl font-black tabular-nums tracking-tighter">{dust}%</p>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 transition-all duration-700 ease-out" style={{ width: `${dust}%` }}></div>
                    </div>
                  </div>

                  <div className="group space-y-4">
                    <div className="flex items-center space-x-3 text-emerald-400">
                      <ShieldCheck className="h-5 w-5" />
                      <span className="text-[11px] font-black uppercase tracking-[0.2em]">PM2.5 Mit.</span>
                    </div>
                    <p className="text-4xl font-black tabular-nums tracking-tighter">{pm25}%</p>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 transition-all duration-700 ease-out" style={{ width: `${pm25}%` }}></div>
                    </div>
                  </div>

                  <div className="group space-y-4">
                    <div className="flex items-center space-x-3 text-emerald-400">
                      <Thermometer className="h-5 w-5" />
                      <span className="text-[11px] font-black uppercase tracking-[0.2em]">Cooling</span>
                    </div>
                    <p className="text-4xl font-black tabular-nums tracking-tighter">-{temp}°C</p>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-400 transition-all duration-700 ease-out"
                        style={{ width: `${(temp / 9.5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Carbon Score Card */}
                <div className="bg-emerald-900/60 p-8 rounded-[2.5rem] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex items-center space-x-5">
                    <div className="p-4 bg-emerald-400/10 rounded-2xl border border-emerald-400/20">
                      <Leaf className="text-emerald-400 h-8 w-8" />
                    </div>
                    <div>
                      <p className="text-emerald-200 text-xs font-black uppercase tracking-[0.2em] mb-1">CO2 Sink</p>
                      <p className="text-4xl font-black text-white tabular-nums">
                        {co2} <span className="text-lg font-bold text-emerald-300/40 uppercase">kg/yr</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-center sm:text-right">
                    <p className="text-emerald-200 text-xs font-black uppercase tracking-[0.2em] mb-1">Eco Score</p>
                    <p className="text-6xl font-black text-emerald-400 drop-shadow-xl tracking-tighter">
                      {greenScore}
                      <span className="text-xl font-bold text-emerald-200/30">/100</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBookClick}
                  disabled={!selectedProduct}
                  className="w-full bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black py-4 px-6 rounded-2xl transition-all flex items-center justify-center space-x-2 shadow-xl disabled:opacity-50"
                >
                  <span>Book Installation ({displayedArea} sq.ft.)</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-8 text-center relative z-10">
                <p className="text-[10px] text-emerald-400/30 uppercase font-black tracking-[0.4em] mb-3">
                  Biological Impact Engine v2.0
                </p>
                <div className="flex justify-center items-center space-x-4 opacity-10">
                  <div className="w-16 h-px bg-emerald-400"></div>
                  <Info className="h-4 w-4 text-emerald-400" />
                  <div className="w-16 h-px bg-emerald-400"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
