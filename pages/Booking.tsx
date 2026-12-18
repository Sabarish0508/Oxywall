import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Send,
  Phone,
  MapPin,
  Leaf,
  ArrowRight,
  Calendar,
  Ruler,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import { bookingApi, extractApiError, IMAGE_ASSETS, productApi } from '../services/api';
import { BookingResponse, MossProduct } from '../types';
import SmartImage from '../components/SmartImage';
import { useAuth } from '../context/AuthContext';

const Booking: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading: authLoading, pendingDraft, savePendingDraft, clearPendingDraft } = useAuth();

  const [products, setProducts] = useState<MossProduct[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<BookingResponse | null>(null);

  const [formData, setFormData] = useState({
    productId: '',
    wallWidth: '10',
    wallHeight: '8',
    installationAddress: '',
    city: '',
    state: '',
    postalCode: '',
    contactPhone: '',
    preferredInstallationDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    additionalRequirements: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const paramProductId = params.get('productId');
    const paramWidth = params.get('width');
    const paramHeight = params.get('height');

    productApi
      .getAvailable()
      .then((list) => {
        setProducts(list);
        const chosenId =
          paramProductId ||
          (pendingDraft?.productId ? String(pendingDraft.productId) : '') ||
          (list[0] ? String(list[0].id) : '');

        setFormData((prev) => ({
          ...prev,
          productId: chosenId,
          wallWidth: paramWidth || (pendingDraft?.wallWidth ? String(pendingDraft.wallWidth) : prev.wallWidth),
          wallHeight: paramHeight || (pendingDraft?.wallHeight ? String(pendingDraft.wallHeight) : prev.wallHeight),
          contactPhone: prev.contactPhone || user?.phoneNumber || '',
        }));
      })
      .catch((err) => setError(extractApiError(err, 'Unable to load available moss wall products.')))
      .finally(() => setLoadingProducts(false));
  }, [location.search, pendingDraft, user?.phoneNumber]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      const params = new URLSearchParams(location.search);
      const pid = params.get('productId') || (pendingDraft?.productId ? String(pendingDraft.productId) : '');
      const w = params.get('width') || (pendingDraft?.wallWidth ? String(pendingDraft.wallWidth) : '10');
      const h = params.get('height') || (pendingDraft?.wallHeight ? String(pendingDraft.wallHeight) : '8');
      if (pid) {
        savePendingDraft({
          productId: Number(pid),
          wallWidth: Number(w),
          wallHeight: Number(h),
          productName: pendingDraft?.productName,
          estimatedPrice: pendingDraft?.estimatedPrice,
        });
      }
      navigate(`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`, { replace: true });
    }
  }, [authLoading, user, location.pathname, location.search, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const selectedProduct = products.find((p) => String(p.id) === formData.productId) || products[0];
  const widthNum = Math.max(0, Number(formData.wallWidth) || 0);
  const heightNum = Math.max(0, Number(formData.wallHeight) || 0);
  const totalArea = widthNum * heightNum;
  const estimatedPrice = selectedProduct ? totalArea * Number(selectedProduct.pricePerSqft) : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) {
      setError('Please select a moss wall product.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const created = await bookingApi.create({
        productId: selectedProduct.id,
        wallWidth: widthNum,
        wallHeight: heightNum,
        installationAddress: formData.installationAddress,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        contactPhone: formData.contactPhone,
        preferredInstallationDate: formData.preferredInstallationDate,
        additionalRequirements: formData.additionalRequirements || undefined,
      });
      clearPendingDraft();
      setConfirmation(created);
    } catch (err) {
      setError(extractApiError(err, 'Failed to submit booking.'));
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || (!user && !authLoading)) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (user?.role === 'ADMIN') {
    return (
      <div className="flex items-center justify-center min-h-[70vh] px-4">
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 max-w-md text-center space-y-4">
          <ShieldAlert className="h-12 w-12 text-amber-500 mx-auto" />
          <h2 className="text-2xl font-extrabold text-gray-900">Admin Session Active</h2>
          <p className="text-sm text-gray-600">
            Installation bookings are submitted through Customer accounts. Please use the Admin Dashboard to manage bookings and products.
          </p>
          <Link to="/admin" className="inline-block bg-gray-900 text-white px-6 py-3 rounded-full font-bold text-sm">
            Go to Admin Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (confirmation) {
    return (
      <div className="flex items-center justify-center min-h-[75vh] px-4 py-12 bg-gray-50">
        <div className="text-center bg-white p-10 md:p-12 rounded-[2.5rem] shadow-2xl max-w-lg w-full border border-emerald-50 space-y-6">
          <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="text-emerald-600 h-10 w-10" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              {confirmation.bookingReference}
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-4">Booking Confirmed!</h2>
            <p className="text-gray-600 mt-2 text-sm leading-relaxed">
              Your request for <strong>{confirmation.productName}</strong> ({confirmation.totalArea} sq.ft.) has been saved with status{' '}
              <strong>{confirmation.status}</strong>.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4 text-left text-sm space-y-1.5 border border-gray-100">
            <div className="flex justify-between">
              <span className="text-gray-500">Booking ID:</span>
              <span className="font-bold text-gray-900">#{confirmation.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Verified Rate:</span>
              <span className="font-bold text-gray-900">₹{Number(confirmation.pricePerSqftSnapshot).toLocaleString()} / sqft</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Estimated Total:</span>
              <span className="font-extrabold text-emerald-700">₹{Number(confirmation.estimatedPrice).toLocaleString()}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to="/dashboard"
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-2xl font-bold text-sm"
            >
              Track in Dashboard
            </Link>
            <Link
              to="/"
              className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-700 py-3.5 rounded-2xl font-bold text-sm"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 px-4 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-5">
                Start Your <span className="text-emerald-600">Green Journey</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Signed in as <span className="font-bold text-gray-900">{user?.fullName}</span>. Complete your site details below to schedule installation.
              </p>
            </div>

            {selectedProduct && (
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-emerald-50">
                <div className="relative h-52">
                  <SmartImage
                    src={selectedProduct.imageUrl || IMAGE_ASSETS.naturalWall}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex justify-between items-end text-white">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">Selected Moss Wall</p>
                      <p className="text-xl font-extrabold">{selectedProduct.name}</p>
                    </div>
                    <span className="bg-emerald-600 px-3 py-1 rounded-full text-xs font-bold">
                      ₹{Number(selectedProduct.pricePerSqft).toLocaleString()}/sqft
                    </span>
                  </div>
                </div>
                <div className="p-5 grid grid-cols-2 gap-4 bg-emerald-50/50 text-sm">
                  <div>
                    <p className="text-xs text-gray-500 font-semibold">Total Wall Area</p>
                    <p className="font-extrabold text-gray-900 text-lg">{totalArea.toFixed(1)} sq.ft.</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-semibold">Estimated Investment</p>
                    <p className="font-extrabold text-emerald-700 text-lg">₹{estimatedPrice.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-5">
              {[
                { icon: MapPin, title: 'Step 1: Consultation', desc: 'Site assessment and light measurement.' },
                { icon: Leaf, title: 'Step 2: Design', desc: 'Custom moss layout and mounting plan.' },
                { icon: Send, title: 'Step 3: Installation', desc: 'Clean mounting and automated irrigation setup.' },
              ].map((item, idx) => (
                <div key={idx} className="flex space-x-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-md border border-emerald-50 flex items-center justify-center">
                    <item.icon className="text-emerald-600 h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-gray-900 mb-0.5">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-emerald-50">
            {error && (
              <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm flex items-start space-x-2">
                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 ml-1">Selected Moss Type</label>
                <select
                  required
                  name="productId"
                  disabled={loadingProducts}
                  value={formData.productId}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none bg-white font-semibold"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (₹{Number(p.pricePerSqft).toLocaleString()}/sqft)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Wall Width (ft)</label>
                  <div className="relative">
                    <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      required
                      type="number"
                      min="1"
                      max="500"
                      step="0.5"
                      name="wallWidth"
                      value={formData.wallWidth}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Wall Height (ft)</label>
                  <div className="relative">
                    <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      required
                      type="number"
                      min="1"
                      max="500"
                      step="0.5"
                      name="wallHeight"
                      value={formData.wallHeight}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 ml-1">Installation Address</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    required
                    name="installationAddress"
                    value={formData.installationAddress}
                    onChange={handleChange}
                    placeholder="House/Flat No., Street, Sector"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">City</label>
                  <input
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="New Delhi"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">State</label>
                  <input
                    required
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Delhi"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Postal Code</label>
                  <input
                    required
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    placeholder="110075"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Contact Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      required
                      name="contactPhone"
                      value={formData.contactPhone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Preferred Installation Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      required
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      name="preferredInstallationDate"
                      value={formData.preferredInstallationDate}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 ml-1">Additional Requirements (Optional)</label>
                <textarea
                  rows={3}
                  name="additionalRequirements"
                  value={formData.additionalRequirements}
                  onChange={handleChange}
                  placeholder="Sunlight exposure, custom logo integration, drip irrigation timing preferences..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || loadingProducts}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {submitting ? (
                  <div className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Confirm Installation Booking</span>
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
