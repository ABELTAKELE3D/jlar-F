'use client';

import React, { useState } from 'react';
import {
  Truck,
  Drill,
  Boxes,
  Hammer,
  AlertCircle,
  Settings,
  Bell,
  ChevronRight,
  ArrowLeft,
  Search,
  Users,
  BarChart3,
  Home,
  LogOut,
  Sparkles,
  MapPin,
  Wrench,
  History,
  Lock,
  Eye,
  Heart,
  Fuel,
  Gauge,
  FileText,
  User,
  Mail,
  Phone,
  X,
  Send,
  TrendingUp,
} from 'lucide-react';

// ============================================================================
// MOCK DATA
// ============================================================================

const MOCK_DATA = {
  vehicles: [
    {
      id: 'V401',
      type: 'Excavator',
      model: 'CAT 320 GC',
      status: 'Active',
      driver: 'Jane Doe',
      health: 95,
      fuel: 75,
      mileage: 12400,
      location: 'Downtown Site A',
      lastService: '2024-10-12',
      gpsCoords: '40.7128°N, 74.0060°W',
      tripHistory: [
        { date: '2024-11-20', duration: '2h 30m', distance: '45.2 km' },
        { date: '2024-11-19', duration: '1h 45m', distance: '32.1 km' },
      ],
    },
    {
      id: 'V402',
      type: 'Truck',
      model: 'Fuso Heavy Duty',
      status: 'Maintenance',
      driver: 'Alex Garcia',
      health: 70,
      fuel: 45,
      mileage: 95600,
      location: 'Maintenance Center',
      lastService: '2024-09-15',
      gpsCoords: '40.7589°N, 73.9851°W',
      tripHistory: [],
    },
    {
      id: 'V403',
      type: 'Loader',
      model: 'Komatsu D51PX',
      status: 'Active',
      driver: 'Mark Zussman',
      health: 88,
      fuel: 60,
      mileage: 42100,
      location: 'Industrial Park',
      lastService: '2024-10-25',
      gpsCoords: '40.7614°N, 73.9776°W',
      tripHistory: [
        { date: '2024-11-21', duration: '3h 15m', distance: '52.8 km' },
      ],
    },
    {
      id: 'V404',
      type: 'Bulldozer',
      model: 'JCB 430',
      status: 'Inactive',
      driver: 'Unassigned',
      health: 60,
      fuel: 20,
      mileage: 78900,
      location: 'Storage Yard',
      lastService: '2024-08-20',
      gpsCoords: '40.7505°N, 73.9972°W',
      tripHistory: [],
    },
  ],
  alerts: [
    {
      id: 1,
      vehicleId: 'V402',
      severity: 'critical',
      message: 'Oil pressure low. Service required.',
    },
    {
      id: 2,
      vehicleId: 'V404',
      severity: 'warning',
      message: 'Inspection due in 5 days.',
    },
    {
      id: 3,
      vehicleId: 'V401',
      severity: 'info',
      message: 'Pre-trip checklist pending.',
    },
  ],
  drivers: [
    {
      id: 'D001',
      name: 'Jane Doe',
      email: 'jane.doe@jlar.com',
      phone: '+1 (555) 123-4567',
      avatar: 'JD',
      status: 'Active',
      vehicle: 'V401',
      tripCount: 142,
      safetyScore: 98,
    },
    {
      id: 'D002',
      name: 'Alex Garcia',
      email: 'alex.garcia@jlar.com',
      phone: '+1 (555) 234-5678',
      avatar: 'AG',
      status: 'Active',
      vehicle: 'V402',
      tripCount: 98,
      safetyScore: 92,
    },
    {
      id: 'D003',
      name: 'Mark Zussman',
      email: 'mark.z@jlar.com',
      phone: '+1 (555) 345-6789',
      avatar: 'MZ',
      status: 'Active',
      vehicle: 'V403',
      tripCount: 167,
      safetyScore: 96,
    },
  ],
};

// ============================================================================
// CUSTOM SVG ICONS
// ============================================================================

const ExcavatorIcon = ({ color = 'currentColor' }: { color?: string } = {}) => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 mb-3" style={{ color }}>
    <rect x="3" y="14" width="18" height="5" rx="1" fill={color} opacity="0.3" />
    <rect x="6" y="10" width="12" height="5" rx="1" fill={color} />
    <circle cx="9" cy="17" r="2" fill={color} />
    <circle cx="15" cy="17" r="2" fill={color} />
    <path d="M12 10 L14 4 L13 4 L11 10" stroke={color} strokeWidth="1.5" fill="none" />
    <rect x="13" y="3" width="3" height="4" fill={color} opacity="0.6" />
  </svg>
);

const LoaderIcon = ({ color = 'currentColor' }: { color?: string } = {}) => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 mb-3" style={{ color }}>
    <rect x="2" y="13" width="20" height="6" rx="1" fill={color} opacity="0.3" />
    <rect x="5" y="8" width="14" height="6" rx="1" fill={color} />
    <circle cx="8" cy="16" r="2" fill={color} />
    <circle cx="16" cy="16" r="2" fill={color} />
    <path d="M10 8 L12 2 L14 8" stroke={color} strokeWidth="1.5" fill="none" />
    <polygon points="11,2 13,2 12,5" fill={color} opacity="0.7" />
  </svg>
);

const BulldozerIcon = ({ color = 'currentColor' }: { color?: string } = {}) => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 mb-3" style={{ color }}>
    <rect x="2" y="14" width="20" height="5" rx="1" fill={color} opacity="0.3" />
    <rect x="4" y="9" width="16" height="6" rx="1" fill={color} />
    <circle cx="7" cy="17" r="2" fill={color} />
    <circle cx="17" cy="17" r="2" fill={color} />
    <rect x="3" y="4" width="6" height="6" fill={color} opacity="0.6" />
    <polygon points="9,4 12,2 12,10" fill={color} opacity="0.8" />
  </svg>
);

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const getVehicleIcon = (type: string) => {
  switch (type) {
    case 'Truck':
      return <Truck className="w-6 h-6" />;
    case 'Excavator':
      return <ExcavatorIcon />;
    case 'Loader':
      return <LoaderIcon />;
    case 'Bulldozer':
      return <BulldozerIcon />;
    default:
      return <Truck className="w-6 h-6" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active':
      return 'bg-teal-500 text-white';
    case 'Maintenance':
      return 'bg-orange-500 text-white';
    case 'Inactive':
      return 'bg-red-500 text-white';
    default:
      return 'bg-slate-400 text-white';
  }
};

const getStatusBgColor = (status: string) => {
  switch (status) {
    case 'Active':
      return 'bg-teal-50';
    case 'Maintenance':
      return 'bg-orange-50';
    case 'Inactive':
      return 'bg-red-50';
    default:
      return 'bg-slate-50';
  }
};

// ============================================================================
// COMPONENTS - AUTH SCREEN
// ============================================================================

const AuthScreen: React.FC<{ onLogin: (role: 'OWNER' | 'DRIVER') => void }> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Truck className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-4xl font-black text-white mb-2">J-L-A-R Fleet</h1>
          <p className="text-blue-100 text-sm">Authority of the Road</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => onLogin('OWNER')}
            className="w-full bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 text-left"
          >
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 rounded-xl p-3 flex-shrink-0">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 mb-1">Fleet Manager</h2>
                <p className="text-sm text-slate-500">Full access to all vehicles & analytics</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => onLogin('DRIVER')}
            className="w-full bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 text-left"
          >
            <div className="flex items-start gap-4">
              <div className="bg-teal-100 rounded-xl p-3 flex-shrink-0">
                <Truck className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 mb-1">Driver</h2>
                <p className="text-sm text-slate-500">Access your assigned vehicle</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// COMPONENTS - OWNER DASHBOARD
// ============================================================================



const FleetHealthGauge: React.FC<{ percentage: number }> = ({ percentage }) => {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="8"
        />
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="#14b8a6"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          transform="rotate(-90 60 60)"
        />
        <text
          x="60"
          y="65"
          textAnchor="middle"
          fontSize="28"
          fontWeight="bold"
          fill="#1e293b"
        >
          {percentage}%
        </text>
      </svg>
      <p className="text-slate-600 text-sm font-semibold mt-2">Fleet Health</p>
    </div>
  );
};

const OwnerDashboard: React.FC<{
  onVehicleSelect: (id: string) => void;
  onTabChange: (tab: string) => void;
}> = ({ onVehicleSelect, onTabChange }) => {
  const activeVehicles = MOCK_DATA.vehicles.filter((v) => v.status === 'Active').length;
  const maintenanceVehicles = MOCK_DATA.vehicles.filter(
    (v) => v.status === 'Maintenance'
  ).length;
  const inactiveVehicles = MOCK_DATA.vehicles.filter((v) => v.status === 'Inactive').length;
  const fleetHealth = Math.round(
    (activeVehicles / MOCK_DATA.vehicles.length) * 100
  );

  return (
    <div className="space-y-6 pb-20">

      {/* Fleet Health Summary */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
        <h3 className="font-bold text-slate-900 mb-6">Fleet Status</h3>
        <div className="flex items-center justify-between">
          <FleetHealthGauge percentage={fleetHealth} />
          <div className="space-y-4 flex-1 ml-8">
            <div className="flex justify-between items-center">
              <span className="text-slate-600 text-sm font-semibold">Active</span>
              <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-lg font-bold text-sm">
                {activeVehicles}/{MOCK_DATA.vehicles.length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600 text-sm font-semibold">Maintenance</span>
              <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-lg font-bold text-sm">
                {maintenanceVehicles}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600 text-sm font-semibold">Inactive</span>
              <span className="bg-red-100 text-red-700 px-3 py-1 rounded-lg font-bold text-sm">
                {inactiveVehicles}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
          <Truck className="w-8 h-8 text-blue-600 mb-3" />
          <p className="text-slate-600 text-sm mb-1">Trucks</p>
          <p className="text-3xl font-black text-blue-600">12</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
          <ExcavatorIcon color="#a855f7" />
          <p className="text-slate-600 text-sm mb-1">Excavators</p>
          <p className="text-3xl font-black text-purple-600">8</p>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border border-orange-200">
          <LoaderIcon color="#ea580c" />
          <p className="text-slate-600 text-sm mb-1">Loaders</p>
          <p className="text-3xl font-black text-orange-600">6</p>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border border-red-200">
          <BulldozerIcon color="#dc2626" />
          <p className="text-slate-600 text-sm mb-1">Bulldozers</p>
          <p className="text-3xl font-black text-red-600">5</p>
        </div>
      </div>

      {/* Ad Space */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-dashed border-blue-300">
        <div className="flex items-center justify-center min-h-24">
          <div className="text-center">
            <p className="text-slate-600 font-semibold text-sm">Advertisement Space</p>
            <p className="text-slate-400 text-xs mt-1">Your ads here</p>
          </div>
        </div>
      </div>

      {/* Critical Alerts */}
      {MOCK_DATA.alerts.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            Critical Alerts
          </h3>
          <div className="space-y-3">
            {MOCK_DATA.alerts.map((alert) => (
              <div
                key={alert.id}
                className="border-l-4 border-red-500 bg-red-50 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer"
                onClick={() => {
                  const vehicle = MOCK_DATA.vehicles.find((v) => v.id === alert.vehicleId);
                  if (vehicle) onVehicleSelect(alert.vehicleId);
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{alert.vehicleId}</p>
                    <p className="text-slate-600 text-sm mt-1">{alert.message}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// COMPONENTS - VEHICLES LIST
// ============================================================================

const VehiclesList: React.FC<{ onVehicleSelect: (id: string) => void }> = ({
  onVehicleSelect,
}) => {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = MOCK_DATA.vehicles.filter((v) => {
    const matchesFilter = filter === 'All' || v.status === filter;
    const matchesSearch = v.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.driver.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-4 pb-20">
      {/* Search */}
      <div className="relative sticky top-0 bg-slate-50 pt-4 pb-4 z-10">
        <Search className="absolute left-4 top-7 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search vehicles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 sticky top-14 bg-slate-50">
        {['All', 'Active', 'Maintenance', 'Inactive'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${
              filter === f
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Vehicle List */}
      <div className="space-y-3">
        {filtered.map((vehicle) => (
          <button
            key={vehicle.id}
            onClick={() => onVehicleSelect(vehicle.id)}
            className="w-full bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all hover:scale-102 border border-slate-100 text-left"
          >
            <div className="flex items-center gap-4">
              <div
                className={`${getStatusBgColor(vehicle.status)} rounded-xl p-3 flex-shrink-0`}
              >
                <div className="text-blue-600">{getVehicleIcon(vehicle.type)}</div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900 text-sm">{vehicle.id}</p>
                <p className="text-slate-600 text-xs mt-0.5">{vehicle.model}</p>
                <p className="text-slate-500 text-xs mt-1">Driver: {vehicle.driver}</p>
              </div>
              <div className="flex-shrink-0">
                <span
                  className={`${getStatusColor(vehicle.status)} px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap`}
                >
                  {vehicle.status}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// COMPONENTS - VEHICLE DETAILS
// ============================================================================

const VehicleDetails: React.FC<{
  vehicleId: string;
  onBack: () => void;
  userRole: string;
}> = ({ vehicleId, onBack, userRole }) => {
  const vehicle = MOCK_DATA.vehicles.find((v) => v.id === vehicleId);
  const [showHistory, setShowHistory] = useState(false);
  const [symptom, setSymptom] = useState('');
  const [aiDiagnosis, setAiDiagnosis] = useState('');
  const [diagnosisLoading, setDiagnosisLoading] = useState(false);

  if (!vehicle) return <div>Vehicle not found</div>;

  const handleDiagnose = async () => {
    if (!symptom.trim()) return;
    setDiagnosisLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const diagnoses: Record<string, string> = {
      'rattling': 'Possible loose engine mount or exhaust system. Recommend inspection.',
      'overheating': 'Check coolant levels and radiator. May require flushing.',
      'knocking': 'Pre-ignition detected. Review fuel quality and ignition timing.',
      'grinding': 'Brake wear suspected. Inspect brake pads and rotors immediately.',
      'smoke': 'Engine temperature elevated. Check for fluid leaks and coolant level.',
    };
    
    const keywords = Object.keys(diagnoses);
    const diagnosis =
      keywords.find((k) => symptom.toLowerCase().includes(k)) ||
      'Unable to diagnose with current data. Please contact service center.';
    
    setAiDiagnosis(diagnoses[diagnosis] || diagnosis);
    setDiagnosisLoading(false);
  };

  if (showHistory) {
    return (
      <div className="space-y-4 pb-20">
        <button
          onClick={() => setShowHistory(false)}
          className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Vehicle
        </button>

        <h2 className="text-2xl font-black text-slate-900">Trip History</h2>

        <div className="space-y-3">
          {vehicle.tripHistory.length > 0 ? (
            vehicle.tripHistory.map((trip, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 shadow-md border border-slate-100"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="font-semibold text-slate-900">{trip.date}</span>
                  <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-lg text-xs font-bold">
                    Completed
                  </span>
                </div>
                <div className="flex gap-4 text-sm text-slate-600">
                  <span className="flex items-center gap-1">
                    <History className="w-4 h-4" />
                    {trip.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {trip.distance}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-slate-50 rounded-2xl p-8 text-center">
              <p className="text-slate-600">No trip history available</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20">
      {/* Hero Card */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center">
        <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
          <div className="text-blue-600">{getVehicleIcon(vehicle.type)}</div>
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-1">{vehicle.id}</h2>
        <p className="text-slate-600 text-sm mb-6">{vehicle.model}</p>

        <div className="grid grid-cols-3 gap-4">
          <div className="border-t border-slate-200 pt-4">
            <p className="text-slate-600 text-xs font-semibold mb-1">Health</p>
            <p className="text-xl font-black text-teal-600">{vehicle.health}%</p>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <p className="text-slate-600 text-xs font-semibold mb-1">Fuel</p>
            <p className="text-xl font-black text-blue-600">{vehicle.fuel}%</p>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <p className="text-slate-600 text-xs font-semibold mb-1">Mileage</p>
            <p className="text-xl font-black text-slate-900">{(vehicle.mileage / 1000).toFixed(1)}k</p>
          </div>
        </div>
      </div>

      {/* Operational Info */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
        <h3 className="font-bold text-slate-900 mb-4">Operational Info</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
            <User className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-slate-600 text-xs">Driver</p>
              <p className="font-semibold text-slate-900">{vehicle.driver}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
            <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-slate-600 text-xs">Location</p>
              <p className="font-semibold text-slate-900">{vehicle.location}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Wrench className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-slate-600 text-xs">Last Service</p>
              <p className="font-semibold text-slate-900">{vehicle.lastService}</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Mechanic Assistant */}
      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 shadow-lg border border-cyan-200">
        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-600" />
          Mechanic Assistant
        </h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">
              Describe any issues:
            </label>
            <input
              type="text"
              placeholder="e.g., Rattling noise, overheating..."
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleDiagnose()}
              className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
          <button
            onClick={handleDiagnose}
            disabled={diagnosisLoading || !symptom.trim()}
            className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-400 text-white font-bold py-2 px-4 rounded-xl transition-all"
          >
            {diagnosisLoading ? 'Analyzing...' : 'Diagnose'}
          </button>
          {aiDiagnosis && (
            <div className="bg-white rounded-xl p-3 border border-cyan-200 text-sm">
              <p className="text-slate-900 font-semibold mb-1">AI Diagnosis:</p>
              <p className="text-slate-600">{aiDiagnosis}</p>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md">
          Start Trip Checklist
        </button>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md">
          Report Fault
        </button>
        <button
          onClick={() => setShowHistory(true)}
          className="bg-slate-200 hover:bg-slate-300 text-slate-900 font-bold py-3 px-4 rounded-xl transition-all shadow-md"
        >
          History
        </button>
        {userRole === 'OWNER' && (
          <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md">
            Immobilize
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// COMPONENTS - DRIVERS
// ============================================================================

const DriverManagement: React.FC<{ onDriverSelect: (id: string) => void }> = ({
  onDriverSelect,
}) => {
  const activeCount = MOCK_DATA.drivers.filter((d) => d.status === 'Active').length;

  return (
    <div className="space-y-4 pb-20">
      {/* Summary Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm mb-1">Active Drivers</p>
            <p className="text-4xl font-black">{activeCount}</p>
          </div>
          <Users className="w-12 h-12 opacity-50" />
        </div>
        <button className="w-full mt-4 bg-white text-blue-600 hover:bg-blue-50 font-bold py-2 px-4 rounded-xl transition-all">
          Invite Driver
        </button>
      </div>

      {/* Driver List */}
      <h3 className="font-bold text-slate-900 text-lg">Driver Team</h3>
      <div className="space-y-3">
        {MOCK_DATA.drivers.map((driver) => (
          <button
            key={driver.id}
            onClick={() => onDriverSelect(driver.id)}
            className="w-full bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all border border-slate-100 text-left"
          >
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold text-blue-600">
                {driver.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-900">{driver.name}</p>
                <p className="text-slate-600 text-xs">
                  {driver.tripCount} trips • Score: {driver.safetyScore}/100
                </p>
              </div>
              <span className={`${getStatusColor(driver.status)} px-3 py-1 rounded-full text-xs font-bold flex-shrink-0`}>
                {driver.status}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

const DriverDetails: React.FC<{ driverId: string; onBack: () => void }> = ({
  driverId,
  onBack,
}) => {
  const driver = MOCK_DATA.drivers.find((d) => d.id === driverId);
  const vehicle = MOCK_DATA.vehicles.find((v) => v.id === driver?.vehicle);

  if (!driver) return <div>Driver not found</div>;

  return (
    <div className="space-y-4 pb-20">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 text-center">
        <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 font-bold text-2xl text-blue-600">
          {driver.avatar}
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-1">{driver.name}</h2>
        <p className="text-slate-600 text-sm mb-4">{driver.id}</p>
        <span className={`inline-block ${getStatusColor(driver.status)} px-4 py-2 rounded-full text-sm font-bold`}>
          {driver.status}
        </span>
      </div>

      {/* Contact Info */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
        <h3 className="font-bold text-slate-900 mb-4">Contact Information</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-slate-600 text-xs">Email</p>
              <p className="font-semibold text-slate-900">{driver.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-slate-600 text-xs">Phone</p>
              <p className="font-semibold text-slate-900">{driver.phone}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
        <h3 className="font-bold text-slate-900 mb-4">Performance</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <span className="text-slate-600 text-sm">Safety Score</span>
            <span className="font-black text-lg text-teal-600">{driver.safetyScore}/100</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600 text-sm">Trips Completed</span>
            <span className="font-black text-lg text-slate-900">{driver.tripCount}</span>
          </div>
        </div>
      </div>

      {/* Assigned Vehicle */}
      {vehicle && (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
          <h3 className="font-bold text-slate-900 mb-4">Assigned Vehicle</h3>
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 rounded-xl p-3">
              {getVehicleIcon(vehicle.type)}
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-900">{vehicle.id}</p>
              <p className="text-slate-600 text-sm">{vehicle.model}</p>
            </div>
            <span className={`${getStatusColor(vehicle.status)} px-3 py-1 rounded-full text-xs font-bold`}>
              {vehicle.status}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// COMPONENTS - REPORTS
// ============================================================================

const ReportsScreen: React.FC = () => {
  const weeklyData = [45, 52, 48, 65, 58, 72, 68];
  const maxValue = Math.max(...weeklyData);

  return (
    <div className="space-y-6 pb-20">
      {/* Weekly Efficiency Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
        <h3 className="font-bold text-slate-900 mb-4">Weekly Efficiency (%)</h3>
        <div className="flex items-end justify-around h-32 gap-2 px-2">
          {weeklyData.map((value, idx) => {
            const height = (value / maxValue) * 100;
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            return (
              <div key={idx} className="flex flex-col items-center flex-1">
                <div className="w-full bg-blue-200 rounded-t-lg" style={{ height: `${height}%` }}></div>
                <p className="text-slate-600 text-xs mt-2 font-semibold">{days[idx]}</p>
                <p className="text-slate-900 text-xs font-bold">{value}%</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
          <p className="text-slate-600 text-sm mb-2">Total Fuel Used</p>
          <p className="text-3xl font-black text-blue-600">2,450 L</p>
          <p className="text-slate-500 text-xs mt-2">This week</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
          <p className="text-slate-600 text-sm mb-2">Total Distance</p>
          <p className="text-3xl font-black text-teal-600">1,240 km</p>
          <p className="text-slate-500 text-xs mt-2">This week</p>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
        <h3 className="font-bold text-slate-900 mb-4">Fleet Metrics</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <span className="text-slate-600">Average Health</span>
            <span className="font-black text-teal-600">85%</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <span className="text-slate-600">Maintenance Pending</span>
            <span className="font-black text-orange-600">3 vehicles</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Utilization Rate</span>
            <span className="font-black text-blue-600">78%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// COMPONENTS - SETTINGS
// ============================================================================

const SettingsScreen: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  return (
    <div className="space-y-4 pb-20">
      {/* Profile */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl text-blue-600">
            JD
          </div>
          <div>
            <h3 className="font-bold text-slate-900">John Doe</h3>
            <p className="text-slate-600 text-sm">Fleet Manager</p>
          </div>
        </div>
        <button className="w-full border border-slate-300 text-slate-900 font-bold py-2 px-4 rounded-xl hover:bg-slate-50 transition-all">
          Edit Profile
        </button>
      </div>

      {/* Preferences */}
      <h3 className="font-bold text-slate-900 text-lg">Preferences</h3>
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-slate-900 font-semibold">Units</span>
          <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-sm focus:outline-none">
            <option>Metric</option>
            <option>Imperial</option>
          </select>
        </div>
        <div className="flex justify-between items-center border-t border-slate-100 pt-4">
          <span className="text-slate-900 font-semibold">Language</span>
          <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-sm focus:outline-none">
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
        <div className="flex justify-between items-center border-t border-slate-100 pt-4">
          <span className="text-slate-900 font-semibold">Theme</span>
          <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-sm focus:outline-none">
            <option>Light</option>
            <option>Dark</option>
            <option>Auto</option>
          </select>
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={onLogout}
        className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md"
      >
        <LogOut className="w-5 h-5" />
        Logout
      </button>
    </div>
  );
};

// ============================================================================
// HEADER & NAVIGATION
// ============================================================================

const Header: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="bg-white border-b border-slate-100 sticky top-0 z-20 shadow-sm">
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-black text-slate-900">{title}</h1>
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
            <Bell className="w-5 h-5 text-slate-600" />
          </button>
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
            <Settings className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

const BottomNav: React.FC<{
  tabs: Array<{ name: string; icon: React.ReactNode }>;
  activeTab: string;
  onTabChange: (tab: string) => void;
}> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-xl max-w-3xl mx-auto">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => onTabChange(tab.name)}
            className={`flex-1 flex flex-col items-center gap-1 py-4 px-2 transition-all ${
              activeTab === tab.name ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab.icon}
            <span className="text-xs font-bold">{tab.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// FLOATING PREVIEW TOOL
// ============================================================================

const FloatingPreviewTool: React.FC<{
  currentRole: 'OWNER' | 'DRIVER';
  onRoleChange: (role: 'OWNER' | 'DRIVER') => void;
}> = ({ currentRole, onRoleChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-4 z-50">
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl p-4 mb-4 border border-slate-200 max-w-xs">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-bold text-slate-900 text-sm">Preview as:</h4>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>
          <div className="space-y-2">
            {[
              { role: 'OWNER' as const, label: 'Fleet Manager' },
              { role: 'DRIVER' as const, label: 'Driver' },
            ].map((option) => (
              <button
                key={option.role}
                onClick={() => {
                  onRoleChange(option.role);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                  currentRole === option.role
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition-all hover:scale-110"
        title="Toggle preview tool"
      >
        <Eye className="w-6 h-6" />
      </button>
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function FleetDashboard() {
  const [authState, setAuthState] = useState<'AUTH' | 'APP'>('AUTH');
  const [userRole, setUserRole] = useState<'OWNER' | 'DRIVER'>('OWNER');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [activeVehicleId, setActiveVehicleId] = useState<string | null>(null);
  const [activeDriverId, setActiveDriverId] = useState<string | null>(null);

  const handleLogin = (role: 'OWNER' | 'DRIVER') => {
    setUserRole(role);
    setAuthState('APP');
    if (role === 'DRIVER') {
      setActiveVehicleId('V401');
      setActiveTab('Dashboard');
    }
  };

  const handleLogout = () => {
    setAuthState('AUTH');
    setActiveVehicleId(null);
    setActiveDriverId(null);
    setActiveTab('Dashboard');
  };

  const handleRoleSwitch = (role: 'OWNER' | 'DRIVER') => {
    setUserRole(role);
    setActiveVehicleId(null);
    setActiveDriverId(null);
    setActiveTab('Dashboard');
  };

  // AUTH SCREEN
  if (authState === 'AUTH') {
    return <AuthScreen onLogin={handleLogin} />;
  }

  // VEHICLE DETAILS VIEW
  if (activeVehicleId) {
    return (
      <div className="min-h-screen bg-slate-50 max-w-3xl mx-auto">
        <Header title="VEHICLE DETAILS" />
        <div className="px-4 pt-4">
          <button
            onClick={() => setActiveVehicleId(null)}
            className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <VehicleDetails
            vehicleId={activeVehicleId}
            onBack={() => setActiveVehicleId(null)}
            userRole={userRole}
          />
        </div>
        <FloatingPreviewTool currentRole={userRole} onRoleChange={handleRoleSwitch} />
      </div>
    );
  }

  // DRIVER DETAILS VIEW
  if (activeDriverId) {
    return (
      <div className="min-h-screen bg-slate-50 max-w-3xl mx-auto">
        <Header title="DRIVER DETAILS" />
        <div className="px-4 pt-4">
          <button
            onClick={() => setActiveDriverId(null)}
            className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <DriverDetails driverId={activeDriverId} onBack={() => setActiveDriverId(null)} />
        </div>
        <FloatingPreviewTool currentRole={userRole} onRoleChange={handleRoleSwitch} />
      </div>
    );
  }

  // MAIN APP - OWNER VIEW
  if (userRole === 'OWNER') {
    const navTabs = [
      { name: 'Dashboard', icon: <Home className="w-5 h-5" /> },
      { name: 'Vehicles', icon: <Truck className="w-5 h-5" /> },
      { name: 'Drivers', icon: <Users className="w-5 h-5" /> },
      { name: 'Reports', icon: <BarChart3 className="w-5 h-5" /> },
      { name: 'Settings', icon: <Settings className="w-5 h-5" /> },
    ];

    const renderContent = () => {
      switch (activeTab) {
        case 'Dashboard':
          return (
            <OwnerDashboard
              onVehicleSelect={setActiveVehicleId}
              onTabChange={setActiveTab}
            />
          );
        case 'Vehicles':
          return <VehiclesList onVehicleSelect={setActiveVehicleId} />;
        case 'Drivers':
          return (
            <DriverManagement
              onDriverSelect={setActiveDriverId}
            />
          );
        case 'Reports':
          return <ReportsScreen />;
        case 'Settings':
          return <SettingsScreen onLogout={handleLogout} />;
        default:
          return (
            <OwnerDashboard
              onVehicleSelect={setActiveVehicleId}
              onTabChange={setActiveTab}
            />
          );
      }
    };

    return (
      <div className="min-h-screen bg-slate-50 max-w-3xl mx-auto">
        <Header title={activeTab.toUpperCase()} />
        <div className="px-4 pt-6">{renderContent()}</div>
        <BottomNav
          tabs={navTabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <FloatingPreviewTool currentRole={userRole} onRoleChange={handleRoleSwitch} />
      </div>
    );
  }

  // MAIN APP - DRIVER VIEW
  return (
    <div className="min-h-screen bg-slate-50 max-w-3xl mx-auto">
      <Header title="YOUR VEHICLE" />
      <div className="px-4 pt-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">My Assignment</h2>
          <button
            onClick={handleLogout}
            className="text-red-600 hover:text-red-700 font-semibold text-sm flex items-center gap-1"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
        {activeVehicleId && (
          <VehicleDetails
            vehicleId={activeVehicleId}
            onBack={() => {}}
            userRole={userRole}
          />
        )}
      </div>
      <FloatingPreviewTool currentRole={userRole} onRoleChange={handleRoleSwitch} />
    </div>
  );
}
