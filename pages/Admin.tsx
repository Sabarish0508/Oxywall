import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  Clock,
  RefreshCw,
  LayoutDashboard,
  Search,
  AlertCircle,
  ClipboardList,
  XCircle,
  Plus,
  Edit3,
  Trash2,
  ShieldAlert,
  Package,
  LogOut,
} from 'lucide-react';
import { adminApi, extractApiError, IMAGE_ASSETS } from '../services/api';
import { AdminDashboardData, BookingResponse, BookingStatus, MossProduct } from '../types';
import { useAuth } from '../context/AuthContext';
import SmartImage from '../components/SmartImage';

const STATUS_BADGES: Record<BookingStatus, string> = {
  [BookingStatus.PENDING]: 'bg-amber-100 text-amber-800',
  [BookingStatus.APPROVED]: 'bg-blue-100 text-blue-800',
  [BookingStatus.CONFIRMED]: 'bg-indigo-100 text-indigo-800',
  [BookingStatus.IN_PROGRESS]: 'bg-purple-100 text-purple-800',
  [BookingStatus.COMPLETED]: 'bg-emerald-100 text-emerald-800',
  [BookingStatus.REJECTED]: 'bg-rose-100 text-rose-800',
  [BookingStatus.CANCELLED]: 'bg-gray-200 text-gray-700',
};

const ALL_STATUSES = [
  BookingStatus.PENDING,
  BookingStatus.APPROVED,
  BookingStatus.REJECTED,
  BookingStatus.CONFIRMED,
  BookingStatus.IN_PROGRESS,
  BookingStatus.COMPLETED,
  BookingStatus.CANCELLED,
];

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, logout } = useAuth();

  const [tab, setTab] = useState<'bookings' | 'products'>('bookings');
  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null);
  const [bookings, setBookings] = useState<BookingResponse[]>([]);
  const [products, setProducts] = useState<MossProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Booking status update modal state
  const [editingBooking, setEditingBooking] = useState<BookingResponse | null>(null);
  const [nextStatus, setNextStatus] = useState<BookingStatus>(BookingStatus.APPROVED);
  const [adminRemarks, setAdminRemarks] = useState('');

  // Product modal state
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<MossProduct | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    benefits: '',
    pricePerSqft: '450',
    imageUrl: IMAGE_ASSETS.naturalWall,
    available: true,
  });

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [dashData, bookingList, productList] = await Promise.all([
        adminApi.getDashboard(),
        adminApi.getBookings(),
        adminApi.getAllProducts(),
      ]);
      setDashboard(dashData);
      setBookings(bookingList);
      setProducts(productList);
    } catch (err) {
      setError(extractApiError(err, 'Failed to load admin data.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/admin-login', { replace: true });
      return;
    }
    if (user.role === 'ADMIN') {
      loadData();
    } else {
      setLoading(false);
    }
  }, [user, authLoading, navigate]);

  const handleStatusUpdate = async (bookingId: number, status: BookingStatus, remarks?: string) => {
    setError('');
    try {
      await adminApi.updateBookingStatus(bookingId, status, remarks);
      setEditingBooking(null);
      await loadData();
    } catch (err) {
      setError(extractApiError(err, 'Unable to update booking status.'));
    }
  };

  const openProductModal = (product?: MossProduct) => {
    if (product) {
      setEditingProduct(product);
      setProductForm({
        name: product.name,
        description: product.description,
        benefits: product.benefits,
        pricePerSqft: String(product.pricePerSqft),
        imageUrl: product.imageUrl || IMAGE_ASSETS.naturalWall,
        available: product.available,
      });
    } else {
      setEditingProduct(null);
      setProductForm({
        name: '',
        description: '',
        benefits: '',
        pricePerSqft: '500',
        imageUrl: IMAGE_ASSETS.naturalWall,
        available: true,
      });
    }
    setShowProductForm(true);
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        name: productForm.name,
        description: productForm.description,
        benefits: productForm.benefits,
        pricePerSqft: Number(productForm.pricePerSqft),
        imageUrl: productForm.imageUrl,
        available: productForm.available,
      };
      if (editingProduct) {
        await adminApi.updateProduct(editingProduct.id, payload);
      } else {
        await adminApi.createProduct(payload);
      }
      setShowProductForm(false);
      await loadData();
    } catch (err) {
      setError(extractApiError(err, 'Failed to save moss wall product.'));
    }
  };

  const handleToggleAvailability = async (product: MossProduct) => {
    setError('');
    try {
      await adminApi.updateProductAvailability(product.id, !product.available);
      await loadData();
    } catch (err) {
      setError(extractApiError(err, 'Failed to update product availability.'));
    }
  };

  const handleDeleteProduct = async (product: MossProduct) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    setError('');
    try {
      await adminApi.deleteProduct(product.id);
      await loadData();
    } catch (err) {
      setError(extractApiError(err, 'Unable to delete product.'));
    }
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (user && user.role !== 'ADMIN') {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 bg-gray-50">
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-rose-100 max-w-md text-center space-y-4">
          <ShieldAlert className="h-12 w-12 text-rose-500 mx-auto" />
          <h2 className="text-2xl font-extrabold text-gray-900">Access Denied (403)</h2>
          <p className="text-sm text-gray-600">
            Customer accounts cannot access the OxyWall Admin Dashboard.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link to="/dashboard" className="bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-bold">
              Customer Dashboard
            </Link>
            <Link to="/" className="border border-gray-200 text-gray-700 px-5 py-2.5 rounded-full text-sm font-bold">
              Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const filteredBookings = bookings.filter((b) => {
    const q = filter.toLowerCase();
    const matchesText =
      b.customerName.toLowerCase().includes(q) ||
      b.productName.toLowerCase().includes(q) ||
      b.bookingReference.toLowerCase().includes(q) ||
      b.city.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    return matchesText && matchesStatus;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-600 p-3 rounded-2xl shadow-lg">
              <LayoutDashboard className="text-white h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-500 text-sm">Manage installation requests, approvals, and moss wall products</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white border border-gray-200 p-1 rounded-full flex items-center">
              <button
                onClick={() => setTab('bookings')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  tab === 'bookings' ? 'bg-emerald-600 text-white' : 'text-gray-600'
                }`}
              >
                Bookings ({bookings.length})
              </button>
              <button
                onClick={() => setTab('products')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  tab === 'products' ? 'bg-emerald-600 text-white' : 'text-gray-600'
                }`}
              >
                Moss Products ({products.length})
              </button>
            </div>
            <button
              onClick={loadData}
              className="p-2.5 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition-all shadow-sm"
              title="Refresh Data"
            >
              <RefreshCw className={`h-5 w-5 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={() => {
                logout();
                navigate('/admin-login');
              }}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-rose-600 text-xs font-bold"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-2xl text-sm flex items-center space-x-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: 'Total Bookings', value: dashboard?.totalBookings ?? 0, icon: ClipboardList, tone: 'bg-gray-900 text-white' },
            { label: 'Pending', value: dashboard?.pendingBookings ?? 0, icon: Clock, tone: 'bg-amber-50 text-amber-800 border border-amber-200' },
            { label: 'Approved', value: dashboard?.approvedBookings ?? 0, icon: CheckCircle, tone: 'bg-blue-50 text-blue-800 border border-blue-200' },
            { label: 'Rejected', value: dashboard?.rejectedBookings ?? 0, icon: XCircle, tone: 'bg-rose-50 text-rose-800 border border-rose-200' },
            { label: 'Completed', value: dashboard?.completedInstallations ?? 0, icon: CheckCircle, tone: 'bg-emerald-50 text-emerald-800 border border-emerald-200' },
          ].map((kpi, idx) => (
            <div key={idx} className={`rounded-2xl p-5 shadow-sm flex items-center justify-between ${kpi.tone}`}>
              <div>
                <p className="text-xs font-bold uppercase opacity-75">{kpi.label}</p>
                <p className="text-3xl font-black mt-1">{kpi.value}</p>
              </div>
              <kpi.icon className="h-6 w-6 opacity-70" />
            </div>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
          </div>
        ) : tab === 'bookings' ? (
          <>
            {/* Search & Status Filters */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {['ALL', ...ALL_STATUSES].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                      statusFilter === st
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search reference, customer, city..."
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-emerald-500 outline-none w-full md:w-72 text-sm"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-50">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold border-b">
                    <tr>
                      <th className="px-6 py-4">Booking & Customer</th>
                      <th className="px-6 py-4">Moss Wall & Size</th>
                      <th className="px-6 py-4">Install Location</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Workflow Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredBookings.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-20 text-center text-gray-400">
                          <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-20" />
                          <p className="italic">No bookings found matching your filter.</p>
                        </td>
                      </tr>
                    ) : (
                      filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-5">
                            <span className="text-[10px] font-black uppercase bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                              {b.bookingReference}
                            </span>
                            <div className="font-bold text-gray-900 mt-1">{b.customerName}</div>
                            <div className="text-xs text-emerald-600">{b.customerEmail}</div>
                            <div className="text-xs text-gray-500">{b.contactPhone}</div>
                          </td>
                          <td className="px-6 py-5">
                            <div className="text-sm font-bold text-gray-900">{b.productName}</div>
                            <div className="text-xs text-gray-500">
                              {b.wallWidth} × {b.wallHeight} ft ({b.totalArea} sq.ft.)
                            </div>
                            <div className="text-xs font-extrabold text-emerald-700 mt-1">
                              ₹{Number(b.estimatedPrice).toLocaleString()}
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <div className="text-xs text-gray-700 max-w-[210px]">{b.installationAddress}</div>
                            <div className="text-xs text-gray-500">
                              {b.city}, {b.state} {b.postalCode}
                            </div>
                            <div className="text-[11px] font-semibold text-gray-400 mt-1">
                              Target: {b.preferredInstallationDate}
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${STATUS_BADGES[b.status]}`}>
                              {b.status}
                            </span>
                            {b.adminRemarks && (
                              <p className="text-[11px] text-gray-500 mt-1 max-w-[160px] truncate" title={b.adminRemarks}>
                                {b.adminRemarks}
                              </p>
                            )}
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex flex-wrap gap-1.5">
                              {b.status === BookingStatus.PENDING && (
                                <>
                                  <button
                                    onClick={() => handleStatusUpdate(b.id, BookingStatus.APPROVED, 'Approved by Admin')}
                                    className="px-2.5 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-bold"
                                  >
                                    Approve
                                  </button>
                                  <button
                                    onClick={() => handleStatusUpdate(b.id, BookingStatus.REJECTED, 'Rejected by Admin')}
                                    className="px-2.5 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-bold"
                                  >
                                    Reject
                                  </button>
                                </>
                              )}
                              {b.status !== BookingStatus.CANCELLED && (
                                <button
                                  onClick={() => {
                                    setEditingBooking(b);
                                    setNextStatus(b.status);
                                    setAdminRemarks(b.adminRemarks || '');
                                  }}
                                  className="px-2.5 py-1.5 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg text-xs font-bold"
                                >
                                  Update
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          /* Moss Products Tab */
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-extrabold text-gray-900 flex items-center space-x-2">
                <Package className="h-5 w-5 text-emerald-600" />
                <span>Moss Wall Products</span>
              </h2>
              <button
                onClick={() => openProductModal()}
                className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-md"
              >
                <Plus className="h-4 w-4" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden flex flex-col sm:flex-row">
                  <div className="sm:w-44 h-44 sm:h-auto flex-shrink-0">
                    <SmartImage
                      src={product.imageUrl || IMAGE_ASSETS.naturalWall}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-extrabold text-lg text-gray-900">{product.name}</h3>
                        <span className="text-emerald-700 font-extrabold text-sm bg-emerald-50 px-3 py-1 rounded-full">
                          ₹{Number(product.pricePerSqft).toLocaleString()}/sqft
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2">{product.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100">
                      <button
                        onClick={() => handleToggleAvailability(product)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          product.available
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {product.available ? 'Available' : 'Disabled'}
                      </button>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => openProductModal(product)}
                          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700"
                          title="Edit Product"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product)}
                          className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600"
                          title="Delete Product"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Booking Status Update Modal */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl space-y-5">
            <h3 className="text-xl font-extrabold text-gray-900">
              Update Booking {editingBooking.bookingReference}
            </h3>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-500">New Status</label>
              <select
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value as BookingStatus)}
                className="w-full p-3.5 rounded-xl border border-gray-200 font-semibold"
              >
                {ALL_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-500">Admin Remarks</label>
              <textarea
                rows={3}
                value={adminRemarks}
                onChange={(e) => setAdminRemarks(e.target.value)}
                placeholder="Notes for site visit or customer..."
                className="w-full p-3.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setEditingBooking(null)}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-bold text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={() => handleStatusUpdate(editingBooking.id, nextStatus, adminRemarks)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
              >
                Save Status
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Create/Edit Modal */}
      {showProductForm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl">
            <h3 className="text-xl font-extrabold text-gray-900 mb-5">
              {editingProduct ? 'Edit Moss Product' : 'Add Moss Product'}
            </h3>
            <form onSubmit={handleProductSubmit} className="space-y-4">
              <input
                required
                placeholder="Product Name"
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                className="w-full p-3.5 rounded-xl border border-gray-200 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder="Description"
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                className="w-full p-3.5 rounded-xl border border-gray-200 text-sm"
              />
              <input
                required
                placeholder="Benefits (comma-separated)"
                value={productForm.benefits}
                onChange={(e) => setProductForm({ ...productForm, benefits: e.target.value })}
                className="w-full p-3.5 rounded-xl border border-gray-200 text-sm"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="Price per sq.ft."
                  value={productForm.pricePerSqft}
                  onChange={(e) => setProductForm({ ...productForm, pricePerSqft: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-gray-200 text-sm"
                />
                <label className="flex items-center space-x-2 px-3 text-sm font-semibold text-gray-700">
                  <input
                    type="checkbox"
                    checked={productForm.available}
                    onChange={(e) => setProductForm({ ...productForm, available: e.target.checked })}
                    className="h-4 w-4 accent-emerald-600"
                  />
                  <span>Available</span>
                </label>
              </div>
              <input
                placeholder="Image URL"
                value={productForm.imageUrl}
                onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                className="w-full p-3.5 rounded-xl border border-gray-200 text-sm"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-bold text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
                >
                  {editingProduct ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
