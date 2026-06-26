'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MapPin, Users, Shield, ArrowRight, Smartphone, Monitor, Menu, X, Camera, Eye, Settings, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Upload, Location, Potholes, Community, Bins, Coins } from '../components/Animations/Lottie';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigation = (path) => {
    // router.push(path);
    console.log(`Navigate to: ${path}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Clean Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Simple Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">CivicConnect</h1>
                <p className="text-xs text-gray-500">City Issue Reporting</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors font-medium scroll-smooth">
                How It Works
              </a>
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors font-medium scroll-smooth">
                Features
              </a>
              <a href="/citizen/login">
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-semibold shadow-sm hover:shadow-md">
                   Report Issue
                </button>
              </a>
              <a href="/admin">
                <button className="border-2 border-gray-300 text-gray-700 px-6 py-2.5 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 font-semibold">
                   Staff Login
                </button>
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col space-y-3">
                <a href="#how-it-works" className="text-gray-600 py-2 font-medium scroll-smooth" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
                <a href="#features" className="text-gray-600 py-2 font-medium scroll-smooth" onClick={() => setMobileMenuOpen(false)}>Features</a>
                <a href="/citizen/login">
                  <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-xl text-left font-semibold">
                    Report Issue
                  </button>
                </a>
                <a href="/admin">
                  <button className="w-full border-2 border-gray-300 text-gray-700 px-4 py-3 rounded-xl text-left font-semibold">
                    Staff Login
                  </button>
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-16  relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-blue-100 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-green-100 rounded-full opacity-50 animate-bounce"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-purple-100 rounded-full opacity-40 animate-ping"></div>
        <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-yellow-100 rounded-full opacity-30 animate-pulse"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-green-100 rounded-full shadow-sm mb-8 border border-blue-200">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mr-3 animate-pulse"></div>
              <span className="text-gray-700 font-semibold text-sm tracking-wide">🚀 Trusted Platform</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 mb-6 md:mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Report City Issues
              </span>
              <span className="text-gray-900 block mt-2">Get Them Fixed</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-6 max-w-4xl mx-auto px-4 leading-relaxed">
              Connect directly with your city government. Report problems like broken streetlights,
              potholes, and damaged infrastructure with just a photo. <span className="text-blue-600 font-semibold">Fast, easy, and effective.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mb-6 px-4">
              <a href="/citizen/login" className="w-full sm:w-auto">
                <button
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 md:px-6 py-2.5 md:py-4 rounded-xl text-lg md:text-xl font-semibold hover:from-blue-700 hover:to-blue-800 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                   Start Reporting Issues
                </button>
              </a>
              <a href="/admin" className="w-full sm:w-auto">
                <button
                  className="w-full border-2 border-gray-300 text-gray-700 px-4 md:px-6 py-2.5 md:py-4 rounded-xl text-lg md:text-xl font-semibold hover:bg-gray-50 hover:border-gray-400 hover:scale-105 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                   Municipal Staff Access
                </button>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Choose Your Role */}
      <section id="features" className="py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Choose Your Access</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
              Different portals for citizens and municipal staff
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {/* Citizen Portal */}
            <div
              className="bg-white border-2 border-gray-200 rounded-xl p-6 md:p-8 cursor-pointer hover:border-blue-300 hover:shadow-lg transition-all duration-200"
              onClick={() => handleNavigation('/citizen/login')}
            >
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Smartphone className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">For Citizens</h3>
                <p className="text-gray-600 mb-4 md:mb-6 text-sm md:text-base">Report issues in your neighborhood</p>

                <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                  <div className="flex items-center space-x-3">
                    <Camera className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
                    <span className="text-gray-700 text-sm md:text-base">Photo reporting</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
                    <span className="text-gray-700 text-sm md:text-base">GPS location</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
                    <span className="text-gray-700 text-sm md:text-base">Status tracking</span>
                  </div>
                </div>

                <a href="/citizen/login">
                  <button className="w-full bg-blue-600 text-white py-2 md:py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm md:text-base">
                    Report an Issue
                  </button>
                </a>
              </div>
            </div>

            {/* Staff Dashboard */}
            <div
              className="bg-white border-2 border-gray-200 rounded-xl p-6 md:p-8 cursor-pointer hover:border-green-300 hover:shadow-lg transition-all duration-200"
              onClick={() => handleNavigation('/admin')}
            >
              <div className="text-center">
                <div className="bg-green-600 w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Monitor className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">For Municipal Staff</h3>
                <p className="text-gray-600 mb-4 md:mb-6 text-sm md:text-base">Manage and resolve citizen reports</p>

                <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                  <div className="flex items-center space-x-3">
                    <Eye className="h-4 w-4 md:h-5 md:w-5 text-green-600" />
                    <span className="text-gray-700 text-sm md:text-base">Issue dashboard</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="h-4 w-4 md:h-5 md:w-5 text-green-600" />
                    <span className="text-gray-700 text-sm md:text-base">Team assignment</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Settings className="h-4 w-4 md:h-5 md:w-5 text-green-600" />
                    <span className="text-gray-700 text-sm md:text-base">Status management</span>
                  </div>
                </div>

                <a href="/admin">
                  <button className="w-full bg-green-600 text-white py-2 md:py-3 rounded-lg font-medium hover:bg-green-700 transition-colors text-sm md:text-base">
                    Access Dashboard
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Issues We Solve Section */}
      <section className="py-12 md:pt-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-2">
            <div className="inline-flex items-center px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full shadow-sm mb-4 md:mb-6">
              <div className="w-2 h-2 md:w-3 md:h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-2 md:mr-3 animate-pulse"></div>
              <span className="text-gray-700 font-semibold text-xs md:text-sm tracking-wide">Issue Resolution</span>
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6 px-4">What Issues We Solve</h2>
            <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              Our platform helps resolve a wide range of municipal issues that affect your daily life. From infrastructure problems to environmental concerns, we connect citizens with the right departments to get things fixed quickly and efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* Road Potholes Section */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Left Section - Text Content */}
            <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
              <div className="inline-flex items-center px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full shadow-sm">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-2 md:mr-3 animate-pulse"></div>
                <span className="text-gray-700 font-semibold text-xs md:text-sm tracking-wide">Road Infrastructure</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-gray-900">Report Road</span>
                <span className="text-blue-600 block">Potholes</span>
              </h2>
              
              <p className="text-base md:text-xl text-gray-600 leading-relaxed">
                Potholes can cause serious damage to vehicles and create safety hazards for drivers and pedestrians. Our platform helps you quickly report potholes with precise GPS location, allowing municipal crews to prioritize and repair them efficiently.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Precise Location</h3>
                    <p className="text-gray-600">GPS coordinates help maintenance teams locate potholes accurately</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Priority Assessment</h3>
                    <p className="text-gray-600">Reports are prioritized based on size, location, and traffic impact</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Response</h3>
                    <p className="text-gray-600">Most potholes are repaired within 48-72 hours of reporting</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Animation */}
            <div className="flex justify-center lg:justify-end relative order-1 lg:order-2">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
                  <div className="w-full h-full">
                    <Potholes />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overflowing Trash Bins Section */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Left Section - Animation */}
            <div className="flex justify-center lg:justify-start relative order-1 lg:order-1">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
                  <div className="w-full h-full">
                    <Bins />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Text Content */}
            <div className="space-y-6 md:space-y-8 order-2 lg:order-2">
              <div className="inline-flex items-center px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full shadow-sm">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-2 md:mr-3 animate-pulse"></div>
                <span className="text-gray-700 font-semibold text-xs md:text-sm tracking-wide">Environmental Issues</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-gray-900">Overflowing</span>
                <span className="text-green-600 block">Trash Bins</span>
              </h2>
              
              <p className="text-base md:text-xl text-gray-600 leading-relaxed">
                Overflowing trash bins create unsanitary conditions and attract pests. Report overflowing bins to help maintain clean and healthy neighborhoods. Our system ensures quick collection and proper waste management.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Health & Safety</h3>
                    <p className="text-gray-600">Prevents health hazards and maintains neighborhood cleanliness</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Bin Identification</h3>
                    <p className="text-gray-600">Report specific bin locations for targeted collection</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Collection</h3>
                    <p className="text-gray-600">Same-day or next-day collection for urgent cases</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Malfunctioning Street Lights Section */}
      <section className="py-12 md:py-24 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Left Section - Text Content */}
            <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
              <div className="inline-flex items-center px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full shadow-sm">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-2 md:mr-3 animate-pulse"></div>
                <span className="text-gray-700 font-semibold text-xs md:text-sm tracking-wide">Public Safety</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-gray-900">Malfunctioning</span>
                <span className="text-yellow-600 block">Street Lights</span>
              </h2>
              
              <p className="text-base md:text-xl text-gray-600 leading-relaxed">
                Broken or malfunctioning street lights create safety hazards, especially at night. Report these issues to help maintain well-lit streets and improve public safety in your neighborhood.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Safety Priority</h3>
                    <p className="text-gray-600">Street light repairs are prioritized for public safety</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Precise Location</h3>
                    <p className="text-gray-600">GPS coordinates help electricians locate the exact light pole</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Repair</h3>
                    <p className="text-gray-600">Most street light issues are resolved within 24-48 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Video */}
            <div className="flex justify-center lg:justify-end relative order-1 lg:order-2">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-white rounded-2xl md:rounded-3xl shadow-2xl p-4 md:p-8 flex items-center justify-center">
                  <video 
                    className="w-full h-full object-cover rounded-xl md:rounded-2xl"
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                  >
                    <source src="https://cdnl.iconscout.com/lottie/premium/preview-watermark/repair-streetlight-animation-gif-download-3089997.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-12 md:py-24 bg-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-10 md:top-20 right-10 md:right-20 w-16 md:w-32 h-16 md:h-32 bg-blue-100 rounded-full opacity-20"></div>
        <div className="absolute bottom-10 md:bottom-20 left-10 md:left-20 w-12 md:w-24 h-12 md:h-24 bg-green-100 rounded-full opacity-30"></div>
        <div className="absolute top-1/2 left-5 md:left-10 w-8 md:w-16 h-8 md:h-16 bg-purple-100 rounded-full opacity-25"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12 md:mb-20">
            <div className="inline-flex items-center px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-blue-100 to-green-100 rounded-full shadow-sm mb-4 md:mb-6">
              <div className="w-2 h-2 md:w-3 md:h-3 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mr-2 md:mr-3 animate-pulse"></div>
              <span className="text-gray-700 font-semibold text-xs md:text-sm tracking-wide">Simple Process</span>
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6 px-4">How It Works</h2>
            <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              Our streamlined three-step process makes it incredibly easy to report city issues and track their resolution. From initial submission to final completion, you&apos;ll stay informed every step of the way.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="absolute -top-3 md:-top-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs md:text-sm">
                    1
                  </div>
                </div>
                
                <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Upload />
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 text-center">Take a Photo</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed text-center">
                  Capture the issue with your phone camera. Simply point, shoot, and upload - our intelligent system automatically processes the image, categorizes the issue type, and extracts relevant details. No complex forms or lengthy descriptions needed for quick reporting.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="absolute -top-3 md:-top-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-xs md:text-sm">
                    2
                  </div>
                </div>
                
                <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Location />
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 text-center">Auto-Location</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed text-center">
                  GPS automatically tags the exact location. Our system captures precise coordinates, street addresses, and nearby landmarks instantly when you take the photo. Municipal teams can find and address the issue immediately without any guesswork or additional location details required.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="absolute -top-3 md:-top-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs md:text-sm">
                    3
                  </div>
                </div>
                
                <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Potholes />
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 text-center">Get Updates</h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed text-center">
                  Track progress until the issue is resolved. Receive real-time notifications about your report status, including when it&apos;s received, assigned to a team, work begins, and when it&apos;s completely fixed. Stay informed every step of the way with detailed progress updates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coin Rewards Section - Right Text, Left Animation */}
      <section className="py-24 bg-gradient-to-br from-yellow-50 to-orange-50 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-yellow-100 rounded-full opacity-30"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-orange-100 rounded-full opacity-40"></div>
        <div className="absolute top-1/2 right-10 w-16 h-16 bg-amber-100 rounded-full opacity-25"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Section - Coin Animation */}
            <div className="flex justify-center lg:justify-start relative order-2 lg:order-1">
              <div className="relative">
                {/* Decorative background shapes */}
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-yellow-200 to-orange-300 rounded-full opacity-60 transform -rotate-12"></div>
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-amber-200 to-yellow-300 rounded-full opacity-50 transform rotate-12"></div>
                <div className="absolute top-1/2 -right-12 w-16 h-16 bg-gradient-to-br from-orange-200 to-red-300 rounded-full opacity-40"></div>
                
                {/* Main animation container */}
                <div className="relative z-10 w-80 h-80 flex items-center justify-center">
                  <div className="w-full h-full">
                    <Coins />
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 left-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce"></div>
                <div className="absolute bottom-4 right-4 w-6 h-6 bg-orange-400 rounded-full animate-pulse"></div>
                <div className="absolute top-1/2 -left-6 w-4 h-4 bg-amber-400 rounded-full animate-ping"></div>
              </div>
            </div>

            {/* Right Section - Text Content */}
            <div className="space-y-10 order-1 lg:order-2">
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full shadow-sm">
                <div className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mr-3 animate-pulse"></div>
                <span className="text-gray-700 font-semibold text-sm tracking-wide">Reward System</span>
              </div>
              
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-gray-900">Earn Coins for</span>
                <span className="text-yellow-600 block">Every Report</span>
              </h2>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Get rewarded for being an active citizen! Every issue you report earns you valuable coins that can be redeemed for exclusive rewards, local business discounts, and special recognition in your community. The more you contribute, the more you earn!
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Instant Rewards</h3>
                    <p className="text-gray-600">Earn 10-50 coins per report based on issue severity</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-2xl">🎁</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Redeem Prizes</h3>
                    <p className="text-gray-600">Exchange coins for local business discounts and exclusive rewards</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-2xl">⭐</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Community Recognition</h3>
                    <p className="text-gray-600">Top contributors get featured on our community leaderboard</p>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-blue-100 rounded-full opacity-20"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-green-100 rounded-full opacity-30"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-purple-100 rounded-full opacity-25"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-green-100 rounded-full shadow-sm mb-6">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mr-3 animate-pulse"></div>
              <span className="text-gray-700 font-semibold text-sm tracking-wide">Why Choose Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Why Use CivicConnect</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Efficient reporting leads to faster solutions and better communities. Experience the difference with our comprehensive platform designed for modern civic engagement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Faster Response</h3>
              <p className="text-gray-600 leading-relaxed">
                Direct reporting reduces response time from weeks to days, ensuring your community issues are addressed promptly.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group text-center">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Precise Location</h3>
              <p className="text-gray-600 leading-relaxed">
                GPS coordinates help teams find issues quickly and accurately, eliminating guesswork and delays.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Full Transparency</h3>
              <p className="text-gray-600 leading-relaxed">
                Track your report from submission to resolution with real-time updates and progress notifications.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Safer Communities</h3>
              <p className="text-gray-600 leading-relaxed">
                Quick fixes prevent small problems from becoming big ones, creating safer neighborhoods for everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Impact Section - Left Animation, Right Text */}
      <section className="py-24 bg-gradient-to-br from-green-50 to-blue-50 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-green-100 rounded-full opacity-30"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-blue-100 rounded-full opacity-40"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-emerald-100 rounded-full opacity-25"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Section - Animation */}
            <div className="flex justify-center lg:justify-start relative">
              <div className="relative">
                {/* Decorative background shapes */}
                <div className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-green-200 to-emerald-300 rounded-full opacity-60 transform rotate-12"></div>
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-blue-200 to-cyan-300 rounded-full opacity-50 transform -rotate-12"></div>
                <div className="absolute top-1/2 -left-12 w-16 h-16 bg-gradient-to-br from-emerald-200 to-green-300 rounded-full opacity-40"></div>
                
                {/* Main animation container - No background */}
                <div className="relative z-10 w-96 h-96 flex items-center justify-center">
                  <div className="w-full h-full">
                    <Community />
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-green-400 rounded-full animate-bounce"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 bg-blue-400 rounded-full animate-pulse"></div>
                <div className="absolute top-1/2 -right-6 w-4 h-4 bg-emerald-400 rounded-full animate-ping"></div>
              </div>
            </div>
            
            {/* Right Section - Text Content */}
            <div className="space-y-10">
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-100 to-blue-100 rounded-full shadow-sm">
                <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-3 animate-pulse"></div>
                <span className="text-gray-700 font-semibold text-sm tracking-wide">Community Impact</span>
              </div>
              
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-gray-900">Building Better</span>
                <span className="text-green-600 block">Communities Together</span>
              </h2>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Join thousands of active citizens who are making a real difference in their neighborhoods. Every report you submit contributes to creating safer, cleaner, and more beautiful communities for everyone to enjoy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-16 md:py-20 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-white opacity-5 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white opacity-5 rounded-full"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-6">
            Ready to Make Your City Better?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 md:mb-10 max-w-2xl mx-auto">
            Join thousands of citizens already using CivicConnect to improve their communities
          </p>
          <a href="/citizen/login">
            <button
              onClick={() => handleNavigation('/citizen/login')}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Start Reporting Issues
            </button>
          </a>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 md:py-16 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-green-500 to-purple-500"></div>
        <div className="absolute top-10 right-10 w-20 h-20 bg-blue-600 opacity-10 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 bg-green-600 opacity-10 rounded-full"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl mr-4">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">CivicConnect</h3>
                  <p className="text-gray-400 text-sm">City Issue Reporting Platform</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Empowering citizens to report city issues and connect with municipal services for faster, more efficient problem resolution.
              </p>
            </div>
            
            {/* Page Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Navigation</h4>
              <ul className="space-y-3">
                <li><a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a></li>
                <li><a href="/citizen/login" className="text-gray-300 hover:text-white transition-colors">Report Issue</a></li>
                <li><a href="/admin" className="text-gray-300 hover:text-white transition-colors">Staff Login</a></li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <span className="text-gray-400 text-sm">© 2025 CivicConnect. All rights reserved.</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-sm">System Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}