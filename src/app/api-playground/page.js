'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ApiPlayground() {
  const [apiKey, setApiKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState('success');
  const [toastMessage, setToastMessage] = useState('');

  const displayToast = (type, message) => {
    setToastType(type);
    setToastMessage(message);
    setShowToast(true);
    
    // Hide toast after 3 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!apiKey.trim()) {
      displayToast('error', 'Please enter an API key');
      return;
    }

    setIsLoading(true);
    
    try {
      // Store the API key in localStorage for the protected route
      localStorage.setItem('apiKey', apiKey);
      
      // Navigate to protected route
      window.location.href = '/protected';
    } catch (error) {
      console.error('Error:', error);
      displayToast('error', 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/dashboards" className="text-gray-600 hover:text-blue-600 mr-4 transition-colors duration-200 p-2 rounded-lg hover:bg-blue-50">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </Link>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                API Playground
              </h1>
            </div>
            
            {/* Logo Design */}
            <div className="relative group">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 via-emerald-600 to-teal-700 rounded-2xl shadow-lg flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 group-hover:shadow-2xl group-hover:rotate-3">
                {/* Playground Icon */}
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                
                {/* Shield Overlay */}
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                
                {/* Connection Lines */}
                <div className="absolute inset-0 rounded-2xl border-2 border-white/30 group-hover:border-white/50 transition-all duration-300"></div>
              </div>
              
              {/* Logo Text */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="bg-gray-900 text-white text-xs font-semibold px-2 py-1 rounded-md whitespace-nowrap shadow-lg">
                  <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent font-bold">API</span>Playground
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Test Your API Key</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Enter your API key below to test its validity. If the key is valid, you'll be redirected to the protected area.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                API Key
              </label>
              <input
                type="text"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your API key (e.g., pk_xxxxxxxxx)"
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-lg font-mono"
                required
              />
              <p className="mt-2 text-sm text-gray-500">
                API keys should start with "pk_" followed by alphanumeric characters
              </p>
            </div>
            
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                disabled={isLoading}
                className={`flex-1 px-8 py-4 rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 ${
                  isLoading 
                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700'
                }`}
              >
                {isLoading && (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                )}
                {isLoading ? 'Testing...' : 'Test API Key'}
              </button>
              
              <Link
                href="/dashboards"
                className="flex-1 bg-gray-200 text-gray-700 px-8 py-4 rounded-xl hover:bg-gray-300 transition-all duration-200 font-semibold text-center"
              >
                Back to Dashboard
              </Link>
            </div>
          </form>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
              <div className="flex items-center mb-3">
                <div className="p-2 bg-blue-500 rounded-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ml-3">How it works</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Enter your API key and we'll validate it against our database. Valid keys will grant access to protected resources.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <div className="flex items-center mb-3">
                <div className="p-2 bg-green-500 rounded-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ml-3">Valid Key</h3>
              </div>
              <p className="text-gray-600 text-sm">
                If your key is valid, you'll see a green success message and be redirected to the protected area.
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-6 border border-red-200">
              <div className="flex items-center mb-3">
                <div className="p-2 bg-red-500 rounded-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ml-3">Invalid Key</h3>
              </div>
              <p className="text-gray-600 text-sm">
                If your key is invalid, you'll see a red error message and won't be able to access protected resources.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right-full duration-300">
          <div className={`px-6 py-4 rounded-xl shadow-2xl backdrop-blur-sm border ${
            toastType === 'success' 
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 border-green-400/20 text-white' 
              : toastType === 'error'
              ? 'bg-gradient-to-r from-red-500 to-rose-600 border-red-400/20 text-white'
              : 'bg-gradient-to-r from-blue-500 to-indigo-600 border-blue-400/20 text-white'
          }`}>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                {toastType === 'success' ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : toastType === 'error' ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{toastMessage}</p>
                <p className={`text-xs ${
                  toastType === 'success' 
                    ? 'text-green-100' 
                    : toastType === 'error'
                    ? 'text-red-100'
                    : 'text-blue-100'
                }`}>
                  {toastType === 'success' 
                    ? 'Operation completed successfully' 
                    : toastType === 'error'
                    ? 'Please check the details'
                    : 'Information updated'
                  }
                </p>
              </div>
              <button
                onClick={() => setShowToast(false)}
                className={`flex-shrink-0 p-1 rounded-md transition-colors duration-200 ${
                  toastType === 'success' 
                    ? 'text-green-100 hover:text-white hover:bg-green-600/30' 
                    : toastType === 'error'
                    ? 'text-red-100 hover:text-white hover:bg-red-600/30'
                    : 'text-blue-100 hover:text-white hover:bg-blue-600/30'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Progress bar */}
            <div className={`absolute bottom-0 left-0 h-1 rounded-b-xl overflow-hidden ${
              toastType === 'success' 
                ? 'bg-green-300/30' 
                : toastType === 'error'
                ? 'bg-red-300/30'
                : 'bg-blue-300/30'
            }`}>
              <div className={`h-full animate-pulse rounded-b-xl ${
                toastType === 'success' 
                  ? 'bg-white/40' 
                  : toastType === 'error'
                  ? 'bg-white/40'
                  : 'bg-white/40'
              }`} style={{
                animation: 'progress 3s linear forwards'
              }}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
