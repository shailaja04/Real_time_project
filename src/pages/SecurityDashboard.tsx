import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useBooking, Report } from '../contexts/BookingContext';
import { MapPin, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const SecurityDashboard: React.FC = () => {
  const { user } = useAuth();
  const { reports, resolveIssue } = useBooking();
  
  const [activeTab, setActiveTab] = useState<'pending' | 'resolved'>('pending');
  
  const filteredReports = reports.filter(report => {
    if (activeTab === 'pending') return report.status === 'pending';
    return report.status === 'resolved';
  });
  
  const handleResolveIssue = async (reportId: string) => {
    try {
      await resolveIssue(reportId);
    } catch (error) {
      console.error('Error resolving issue:', error);
      alert('Failed to resolve issue. Please try again.');
    }
  };
  
  if (!user || user.role !== 'security') {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Access Denied</h1>
        <p className="text-gray-600">
          You do not have permission to access the security dashboard.
        </p>
      </div>
    );
  }
  
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-2">Security Dashboard</h1>
        <p className="text-xl opacity-90">Manage and resolve parking issues.</p>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Issue Reports</h2>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            className={`px-4 py-2 font-medium text-sm border-b-2 ${
              activeTab === 'pending' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('pending')}
          >
            Pending
          </button>
          <button
            className={`px-4 py-2 font-medium text-sm border-b-2 ${
              activeTab === 'resolved' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('resolved')}
          >
            Resolved
          </button>
        </div>
        
        {/* Reports List */}
        {filteredReports.length > 0 ? (
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <ReportCard 
                key={report.id} 
                report={report} 
                onResolve={handleResolveIssue} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No {activeTab} reports found.</p>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle size={24} className="text-red-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Pending Issues</h2>
          <p className="text-3xl font-bold text-gray-900">
            {reports.filter(r => r.status === 'pending').length}
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <CheckCircle size={24} className="text-green-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Resolved Issues</h2>
          <p className="text-3xl font-bold text-gray-900">
            {reports.filter(r => r.status === 'resolved').length}
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <Clock size={24} className="text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Average Response Time</h2>
          <p className="text-3xl font-bold text-gray-900">
            30 min
          </p>
        </div>
      </div>
    </div>
  );
};

interface ReportCardProps {
  report: Report;
  onResolve: (reportId: string) => void;
}

const ReportCard: React.FC<ReportCardProps> = ({ report, onResolve }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };
  
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-gray-800">{report.issueType}</h3>
            {report.status === 'pending' ? (
              <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded">Pending</span>
            ) : (
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Resolved</span>
            )}
          </div>
          <div className="flex items-center text-sm text-gray-600 mt-1">
            <MapPin size={14} className="mr-1" />
            <span>{report.locationName}</span>
          </div>
        </div>
        <div className="text-sm text-gray-500">
          {formatDate(report.reportTime)}
        </div>
      </div>
      
      <div className="mt-3 bg-gray-50 p-3 rounded-md">
        <p className="text-sm text-gray-600">{report.description}</p>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Reported by: <span className="font-medium">{report.userName}</span>
        </div>
        
        {report.status === 'pending' && (
          <button
            onClick={() => onResolve(report.id)}
            className="flex items-center text-sm bg-green-100 text-green-800 px-3 py-1 rounded hover:bg-green-200 transition"
          >
            <CheckCircle size={14} className="mr-1" />
            Mark as Resolved
          </button>
        )}
      </div>
    </div>
  );
};

export default SecurityDashboard;