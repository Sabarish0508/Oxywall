import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  LogOut,
  Calendar,
  MapPin,
  XCircle,
  PlusCircle,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
  ClipboardList,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { bookingApi, customerApi, extractApiError } from '../services/api';
import { BookingStatus, CustomerDashboardData } from '../types';

const STATUS_BADGES: Record<BookingStatus, string> = {
  [BookingStatus.PENDING]: 'bg-amber-100 text-amber-800',
  [BookingStatus.APPROVED]: 'bg-blue-100 text-blue-800',
  [BookingStatus.CONFIRMED]: 'bg-indigo-100 text-indigo-800',
  [BookingStatus.IN_PROGRESS]: 'bg-purple-100 text-purple-800',
  [BookingStatus.COMPLETED]: 'bg-emerald-100 text-emerald-800',
  [BookingStatus.REJECTED]: 'bg-rose-100 text-rose-800',
  [BookingStatus.CANCELLED]: 'bg-gray-200 text-gray-700',
};

const CustomerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, logout } = useAuth();

  const [dashboard, setDashboard] = useState<CustomerDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await customerApi.getDashboard();
      setDashboard(data);
    } catch (err) {
      setError(extractApiError(err, 'Unable to load your dashboard.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login?redirect=/dashboard', { replace: true });
      return;
    }
    if (user.role === 'ADMIN') {
      navigate('/admin', { replace: true });
      return;
    }
    loadDashboard();
  }, [user, authLoading, navigate]);

  const handleCancel = async (bookingId: number) => {
    if (!window.confirm('Are you sure you want to cancel this pending booking?')) return;
    setCancellingId(bookingId);
    setError('');
    try {
      await bookingApi.cancel(bookingId);
      await loadDashboard();
    } catch (err) {
      setError(extractApiError(err, 'Unable to cancel booking.'));
    } finally {
      setCancellingId(null);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header & Profile */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-emerald-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="p-4 bg-emerald-100 rounded-2xl text-emerald-700">
              <User className="h-8 w-8" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Customer Dashboard</span>
              <h1 className="text-3xl font-extrabold text-gray-900 mt-1">
                {dashboard?.profile.fullName || user?.fullName}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-2">
                <span className="inline-flex items-center space-x-1.5">
                  <Mail className="h-4 w-4 text-emerald-600" />
                  <span>{dashboard?.profile.email || user?.email}</span>
                </span>
                <span className="inline-flex items-center space-x-1.5">
                  <Phone className="h-4 w-4 text-emerald-600" />
                  <span>{dashboard?.profile.phoneNumber || user?.phoneNumber}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/booking"
              className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-full font-bold text-sm shadow-md transition-all"
            >
              <PlusCircle className="h-4 w-4" />
              <span>New Booking</span>
            </Link>
            <button
              onClick={loadDashboard}
              className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
              title="Refresh Bookings"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center space-x-1.5 px-4 py-3 rounded-full border border-gray-200 text-gray-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 font-semibold text-sm transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 px-5 py-4 rounded-2xl text-sm flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Bookings', val: dashboard?.totalBookings ?? 0, icon: ClipboardList, cls: 'bg-gray-900 text-white' },
            { label: 'Pending Review', val: dashboard?.pendingBookings ?? 0, icon: Clock, cls: 'bg-amber-50 text-amber-800 border border-amber-200' },
            { label: 'Approved / Active', val: (dashboard?.approvedBookings ?? 0) + (dashboard?.confirmedBookings ?? 0) + (dashboard?.inProgressBookings ?? 0), icon: CheckCircle, cls: 'bg-blue-50 text-blue-800 border border-blue-200' },
            { label: 'Completed', val: dashboard?.completedBookings ?? 0, icon: CheckCircle, cls: 'bg-emerald-50 text-emerald-800 border border-emerald-200' },
          ].map((kpi, idx) => (
            <div key={idx} className={`rounded-2xl p-5 shadow-sm flex items-center justify-between ${kpi.cls}`}>
              <div>
                <p className="text-xs font-bold uppercase opacity-75">{kpi.label}</p>
                <p className="text-3xl font-black mt-1">{kpi.val}</p>
              </div>
              <kpi.icon className="h-7 w-7 opacity-70" />
            </div>
          ))}
        </div>

        {/* Bookings List */}
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-50 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-gray-900">Your Installation Bookings</h2>
            <span className="text-xs font-bold text-gray-400 uppercase">{dashboard?.bookings.length ?? 0} total</span>
          </div>

          {!dashboard?.bookings.length ? (
            <div className="p-16 text-center space-y-4">
              <p className="text-gray-500">You have not placed any installation bookings yet.</p>
              <Link
                to="/calculator"
                className="inline-flex items-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full font-bold text-sm"
              >
                Calculate Cost & Book Now
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {dashboard.bookings.map((b) => (
                <div key={b.id} className="p-6 hover:bg-gray-50/70 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-black uppercase tracking-wider bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                        {b.bookingReference}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${STATUS_BADGES[b.status]}`}>
                        {b.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-gray-900">{b.productName}</h3>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
                      <span>
                        Dimensions: <strong>{b.wallWidth} × {b.wallHeight} ft</strong> ({b.totalArea} sq.ft.)
                      </span>
                      <span>
                        Rate Snapshot: <strong>₹{Number(b.pricePerSqftSnapshot).toLocaleString()}/sqft</strong>
                      </span>
                      <span className="text-emerald-700 font-bold">
                        Est. Total: ₹{Number(b.estimatedPrice).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-500 pt-1">
                      <span className="inline-flex items-center space-x-1">
                        <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{b.installationAddress}, {b.city}, {b.state} - {b.postalCode}</span>
                      </span>
                      <span className="inline-flex items-center space-x-1">
                        <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Preferred Date: {b.preferredInstallationDate}</span>
                      </span>
                    </div>
                    {b.adminRemarks && (
                      <p className="text-xs bg-emerald-50 text-emerald-900 px-3 py-2 rounded-xl border border-emerald-100 mt-2">
                        <strong>Admin Note:</strong> {b.adminRemarks}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center space-x-3 flex-shrink-0">
                    {b.status === BookingStatus.PENDING && (
                      <button
                        onClick={() => handleCancel(b.id)}
                        disabled={cancellingId === b.id}
                        className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 font-bold text-xs transition-colors disabled:opacity-50"
                      >
                        <XCircle className="h-4 w-4" />
                        <span>{cancellingId === b.id ? 'Cancelling...' : 'Cancel Booking'}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
