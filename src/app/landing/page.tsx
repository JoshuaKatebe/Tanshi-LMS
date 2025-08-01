'use client';
import React, { useState, useEffect } from 'react';
import { 
  
  UserGroupIcon, 
  AcademicCapIcon, 
  ShieldCheckIcon,
  BeakerIcon,
  ClipboardDocumentListIcon,
  ChevronDownIcon,
  StarIcon,
  CheckIcon,
  ArrowRightIcon,
  Bars3Icon,
  XMarkIcon,
  SparklesIcon,
  ChartBarIcon,
  BookOpenIcon,
  CogIcon,
  GlobeAltIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

export default function TanshiLMSLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: BookOpenIcon,
      title: "Ethical AI Integration",
      description: "Transparent AI that supports educators and students with built-in ethical guardrails and explainable recommendations.",
      color: "blue",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: UserGroupIcon,
      title: "Comprehensive Management",
      description: "Complete student lifecycle management from admissions to graduation with intelligent insights and automation.",
      color: "green",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: ShieldCheckIcon,
      title: "Privacy-First Design",
      description: "Data privacy and security at the core, with full compliance and transparent data handling practices.",
      color: "purple",
      gradient: "from-purple-500 to-violet-500"
    },
    {
      icon: ChartBarIcon,
      title: "Predictive Analytics",
      description: "AI-powered insights for dropout risk prediction, performance analysis, and intervention recommendations.",
      color: "orange",
      gradient: "from-orange-500 to-amber-500"
    },
    {
      icon: GlobeAltIcon,
      title: "Global & Local Ready",
      description: "Designed for African institutions with global scalability, multilingual support, and local customization.",
      color: "red",
      gradient: "from-red-500 to-rose-500"
    },
    {
      icon: SparklesIcon,
      title: "AI-Powered Assistance",
      description: "Intelligent tutoring, study assistance, and administrative support that enhances rather than replaces human interaction.",
      color: "indigo",
      gradient: "from-indigo-500 to-blue-500"
    }
  ];

  const modules = [
    {
      title: "Student Portal",
      description: "Personalized learning experience with AI study assistant",
      features: ["AI Study Assistant & Tutor", "Progress Tracking", "Online Exams", "Digital Library Access"],
      color: "purple",
      icon: AcademicCapIcon
    },
    {
      title: "Lecturer Portal", 
      description: "Enhanced teaching tools with AI-assisted insights",
      features: ["AI-Assisted Grading", "Performance Analytics", "Smart Scheduling", "Resource Recommendations"],
      color: "green",
      icon: UserGroupIcon
    },
    {
      title: "Admin Portal",
      description: "Complete institutional management with intelligent automation",
      features: ["Student Management", "Staff Administration", "Financial Tracking", "Dynamic Reports"],
      color: "blue",
      icon: CogIcon
    }
  ];

  const stats = [
    { number: "AI-First", label: "Ethical Design" },
    { number: "100%", label: "Privacy Compliant" },
    { number: "Multi-Lang", label: "Global Ready" },
    { number: "24/7", label: "AI Support" }
  ];

  const testimonials = [
    {
      quote: "Tanshi-LMS transformed our institution's efficiency while maintaining the human touch in education. The AI recommendations are incredibly helpful.",
      author: "Dr. Sarah Mwangi",
      role: "Academic Director",
      rating: 5
    },
    {
      quote: "The ethical AI approach gives us confidence in using technology to enhance learning without compromising our values.",
      author: "Prof. John Banda",
      role: "Dean of Students",
      rating: 5
    },
    {
      quote: "Finally, an education system that understands African institutions while providing world-class technology.",
      author: "Grace Phiri",
      role: "Registrar",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl mr-3">
                <BookOpenIcon className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Tanshi-LMS
                </h1>
                <p className="text-sm text-gray-600">AI-Enhanced Education</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Features
              </a>
              <a href="#modules" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Modules
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Pricing
              </a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Contact
              </a>
              <div className="flex space-x-3">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105">
                  Request Demo
                </button>
                <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-all">
                  Login
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6 text-gray-700" />
              ) : (
                <Bars3Icon className="h-6 w-6 text-gray-700" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  Features
                </a>
                <a href="#modules" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  Modules
                </a>
                <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  Pricing
                </a>
                <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  Contact
                </a>
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium">
                    Request Demo
                  </button>
                  <button className="w-full border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium">
                    Login
                  </button>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
          {/* Floating AI elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200/30 rounded-full animate-pulse flex items-center justify-center">
            <SparklesIcon className="h-8 w-8 text-blue-500" />
          </div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-purple-200/20 rounded-full animate-bounce flex items-center justify-center" style={{animationDuration: '3s'}}>
            <BookOpenIcon className="h-12 w-12 text-purple-500" />
          </div>
          <div className="absolute bottom-20 left-20 w-16 h-16 bg-green-200/40 rounded-full animate-pulse flex items-center justify-center" style={{animationDelay: '1s'}}>
            <ShieldCheckIcon className="h-6 w-6 text-green-500" />
          </div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-6 py-2 mb-8">
              <SparklesIcon className="h-5 w-5 text-blue-600 mr-2" />
              <span className="text-blue-800 font-semibold">Ethical AI-Powered Education Management</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="block">Tanshi-LMS</span>
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                AI That Supports,
              </span>
              <span className="block bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Not Supplants
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              Revolutionary education management with transparent, ethical AI. Streamline operations, 
              enhance learning, and empower educators with privacy-first technology designed for modern institutions.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center">
                Request Demo
                <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:border-blue-500 hover:text-blue-600 transition-all transform hover:scale-105 flex items-center">
                View Pricing
                <EyeIcon className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              </button>
            </div>
            
            <div className="mt-8 text-sm text-gray-500">
              ✨ Trusted by educational institutions across Africa and beyond
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDownIcon className="h-8 w-8 text-gray-400" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Built with Ethics at the Core
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our AI-enhanced platform transforms educational management while maintaining 
              transparency, privacy, and human-centered design principles.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Complete System Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive portals designed for every stakeholder in your educational institution,
              enhanced with intelligent AI assistance.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <div 
                key={index} 
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-${module.color}-500 to-${module.color}-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <module.icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {module.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {module.description}
                </p>
                
                <div className="space-y-3">
                  {module.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center text-sm text-gray-700">
                      <CheckIcon className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                <button className={`mt-6 w-full bg-gradient-to-r from-${module.color}-500 to-${module.color}-600 text-white py-3 rounded-lg font-semibold hover:from-${module.color}-600 hover:to-${module.color}-700 transition-all transform hover:scale-105`}>
                  Explore Module
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Trusted by Educators Worldwide
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how institutions are transforming their operations with Tanshi-LMS
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="font-semibold text-gray-900">{testimonial.author}</div>
                <div className="text-sm text-gray-600">{testimonial.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Institution?
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-12 leading-relaxed">
            Join the future of ethical AI-enhanced education management. 
            Request a demo and see how Tanshi-LMS can revolutionize your academic operations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center">
              Request Demo
              <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105 flex items-center">
              Contact Sales
              <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center mb-6">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mr-3">
                  <BookOpenIcon className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Tanshi-LMS</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Ethical AI-powered education management system designed to support, 
                not supplant, human educators and administrators.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Product</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#modules" className="hover:text-white transition-colors">Modules</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#security" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Company</h4>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#careers" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#blog" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact</h4>
              <div className="text-gray-300 space-y-3">
                <p>joshua@tanshidigitalsolutions.site</p>
                <p>+260 761 583 901</p>
                <p>Lusaka, Zambia</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Tanshi Digital Solutions. All rights reserved. Built with ethics and innovation in mind.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}