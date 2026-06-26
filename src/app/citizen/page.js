'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Camera,
  MapPin,
  FileText,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Upload,
  X,
  Eye,
  Clock,
  User,
  AlertTriangle,
  CheckSquare,
  Globe,
  Smartphone,
  Mic,
  Image as ImageIcon
} from 'lucide-react';

export default function CitizenApp() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    images: [],
    aiDetectedData: {
      issueType: '',
      description: '',
      severity: '',
      category: ''
    },
    location: {
      coordinates: null,
      address: ''
    },
    additionalDetails: '',
    contactInfo: {
      name: '',
      email: '',
      phone: ''
    }
  });



  const steps = [
    { id: 1, title: 'Upload Photo', icon: Camera, description: 'Take or upload a photo of the issue' },
    { id: 2, title: 'AI Analysis', icon: CheckSquare, description: 'Our AI analyzes and fills the data' },
    { id: 3, title: 'Location', icon: MapPin, description: 'Confirm the exact location' },
    { id: 4, title: 'Details', icon: FileText, description: 'Add any additional information' },
    { id: 5, title: 'Review', icon: CheckCircle, description: 'Review and submit your report' }
  ];

  // Mock AI analysis data
  const mockAIAnalysis = {
    issueType: 'Pothole',
    description: 'Large pothole with exposed asphalt and debris',
    severity: 'High',
    category: 'Road Infrastructure',
    confidence: 84
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Date.now() + Math.random()
    }));

    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...newImages]
    }));

    // Simulate AI analysis after image upload
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        aiDetectedData: mockAIAnalysis
      }));
    }, 6000);
  };

  const removeImage = (imageId) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter(img => img.id !== imageId)
    }));
  };

  const handleLocationCapture = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setFormData(prev => ({
            ...prev,
            location: {
              coordinates: { lat: latitude, lng: longitude },
              address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
            }
          }));
        },
        (error) => {
          console.error('Error getting location:', error);
          // Fallback to manual entry
          setFormData(prev => ({
            ...prev,
            location: {
              coordinates: { lat: 28.6139, lng: 77.2090 }, // Delhi coordinates as fallback
              address: 'Manual Location Entry'
            }
          }));
        }
      );
    }
  };

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const submitReport = () => {
    // Simulate report submission
    console.log('Submitting report:', formData);
    alert('Report submitted successfully! You can track it in the Past Reports section.');
    router.push('/citizen/menu');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Photo of the Issue</h3>
              <p className="text-gray-600">Take a clear photo or upload from your gallery</p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-700 mb-2">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500">PNG, JPG, JPEG up to 10MB each</p>
                </div>
              </label>

              {formData.images.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {formData.images.map((image) => (
                    <div key={image.id} className="relative">
                      <img
                        src={image.preview}
                        alt="Upload preview"
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <button
                        onClick={() => removeImage(image.id)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">


            {formData.aiDetectedData.issueType ? (

              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <div className="text-center mb-4">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckSquare className="h-10 w-10 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Analysis Complete</h3>
                  <p className="text-gray-600">Our AI has analyzed your photo and filled the details</p>
                </div>
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-900">AI Analysis Results</h4>
                    <p className="text-sm text-green-700">Confidence: {formData.aiDetectedData.confidence}%</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Issue Type</label>
                    <input
                      type="text"
                      value={formData.aiDetectedData.issueType}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        aiDetectedData: { ...prev.aiDetectedData, issueType: e.target.value }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 text-black placeholder:text-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="bg-white rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
                    <select
                      value={formData.aiDetectedData.severity}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        aiDetectedData: { ...prev.aiDetectedData, severity: e.target.value }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 text-black placeholder:text-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>

                  <div className="bg-white rounded-lg p-4 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <input
                      type="text"
                      value={formData.aiDetectedData.category}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        aiDetectedData: { ...prev.aiDetectedData, category: e.target.value }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black placeholder:text-black"
                    />
                  </div>

                  <div className="bg-white rounded-lg p-4 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      value={formData.aiDetectedData.description}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        aiDetectedData: { ...prev.aiDetectedData, description: e.target.value }
                      }))}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black placeholder:text-black"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-yellow-600 animate-spin" />
                </div>
                <p className="text-yellow-800">AI is analyzing your photo...</p>
                <p className="text-sm text-yellow-700 mt-2">This may take a few seconds</p>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Location Details</h3>
              <p className="text-gray-600">Confirm the exact location of the issue</p>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleLocationCapture}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Globe className="h-5 w-5" />
                <span>Get Current Location</span>
              </button>

              {formData.location.coordinates && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="font-medium text-blue-900">Location Captured</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    Coordinates: {formData.location.coordinates.lat.toFixed(6)}, {formData.location.coordinates.lng.toFixed(6)}
                  </p>
                </div>
              )}

              

              {/* Mini Map Preview */}
              <div className="bg-gray-100 rounded-lg h-32 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Map Preview</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-10 w-10 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Additional Details</h3>
              <p className="text-gray-600">Add any extra information about the issue</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Additional Comments</label>
                <textarea
                  value={formData.additionalDetails}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    additionalDetails: e.target.value
                  }))}
                  rows={4}
                  placeholder="Any additional details, suggestions, or context..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Review Your Report</h3>
              <p className="text-gray-600">Please review all details before submitting</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 space-y-4 text-neutral-950">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Issue Details</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Type:</span>
                    <span className="ml-2 font-medium">{formData.aiDetectedData.issueType}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Severity:</span>
                    <span className="ml-2 font-medium">{formData.aiDetectedData.severity}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-600">Description:</span>
                    <p className="mt-1">{formData.aiDetectedData.description}</p>
                  </div>
                </div>
              </div>

              {formData.location.coordinates && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
                  
                  <p className="text-sm text-gray-500">
                    {formData.location.coordinates.lat.toFixed(6)}, {formData.location.coordinates.lng.toFixed(6)}
                  </p>
                </div>
              )}

              {formData.additionalDetails && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Additional Comments</h4>
                  <p className="text-sm text-gray-600">{formData.additionalDetails}</p>
                </div>
              )}

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Photos</h4>
                <div className="grid grid-cols-3 gap-2">
                  {formData.images.map((image) => (
                    <img
                      key={image.id}
                      src={image.preview}
                      alt="Report photo"
                      className="w-full h-20 object-cover rounded-lg"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/citizen/menu')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </button>
            <h1 className="text-lg font-semibold text-gray-900">CivicConnect</h1>
            <div className="w-12"></div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-md mx-auto px-4">
          <div className="flex">
            <button
              className="flex-1 py-3 px-4 text-center font-medium transition-colors text-blue-600 border-b-2 border-blue-600"
            >
              Report Issue
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="space-y-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentStep >= step.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-500'
                  }`}>
                  {currentStep > step.id ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-0.5 mx-2 ${currentStep > step.id ? 'bg-blue-600' : 'bg-gray-200'
                    }`} />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            {renderStepContent()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-2 rounded-lg transition-colors ${currentStep === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              <ArrowLeft className="h-4 w-4 inline mr-2" />
              Previous
            </button>

            {currentStep === 5 ? (
              <button
                onClick={submitReport}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Submit Report
                <CheckCircle className="h-4 w-4 inline ml-2" />
              </button>
            ) : (
              <button
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && formData.images.length === 0) ||
                  (currentStep === 3 && !formData.location.coordinates)
                }
                className={`px-6 py-2 rounded-lg transition-colors ${(currentStep === 1 && formData.images.length === 0) ||
                  (currentStep === 3 && !formData.location.coordinates)
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
              >
                Next
                <ArrowRight className="h-4 w-4 inline ml-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
