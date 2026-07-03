python app.py
2026-01-30 22:53:00,832 - INFO - Initializing Model Manager...
2026-01-30 22:53:00,837 - INFO - 🤖 Starting model initialization...
2026-01-30 22:53:05,877 - ERROR - ❌ Model initialization failed: Traceback (most recent call last):
  File "C:\Users\juluk\AppData\Local\Programs\Python\Python312\Lib\site-packages\tensorflow\python\pywrap_tensorflow.py", line 73, in <module>     
    from tensorflow.python._pywrap_tensorflow_internal import *
ImportError: DLL load failed while importing _pywrap_tensorflow_internal: A dynamic link library (DLL) initialization routine failed.


Failed to load the native TensorFlow runtime.    
See https://www.tensorflow.org/install/errors for some common causes and solutions.
If you need help, create an issue at https://github.com/tensorflow/tensorflow/issues and include the entire stack trace above this error message.  
Traceback (most recent call last):
  File "C:\Users\juluk\AppData\Local\Programs\Python\Python312\Lib\site-packages\tensorflow\python\pywrap_tensorflow.py", line 73, in <module>     
    from tensorflow.python._pywrap_tensorflow_internal import *
ImportError: DLL load failed while importing _pywrap_tensorflow_internal: A dynamic link library (DLL) initialization routine failed.

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "C:\Users\juluk\Downloads\Attendance-Management-system-using-face-recognition-master\Attendance-Management-system-using-face-recognition-master\backend\app.py", line 168, in <module>       
    model_manager = ModelManager()
                    ^^^^^^^^^^^^^^
  File "C:\Users\juluk\Downloads\Attendance-Management-system-using-face-recognition-master\Attendance-Management-system-using-face-recognition-master\backend\app.py", line 74, in __new__
    cls._instance._initialize_models()
  File "C:\Users\juluk\Downloads\Attendance-Management-system-using-face-recognition-master\Attendance-Management-system-using-face-recognition-master\backend\app.py", line 128, in _initialize_models
    raise e
  File "C:\Users\juluk\Downloads\Attendance-Management-system-using-face-recognition-master\Attendance-Management-system-using-face-recognition-master\backend\app.py", line 88, in _initialize_models
    from mtcnn import MTCNN
  File "C:\Users\juluk\AppData\Local\Programs\Python\Python312\Lib\site-packages\mtcnn\__init__.py", line 23, in <module>
    from mtcnn.mtcnn import MTCNN
  File "C:\Users\juluk\AppData\Local\Programs\Python\Python312\Lib\site-packages\mtcnn\mtcnn.py", line 23, in <module>
    import tensorflow as tf
  File "C:\Users\juluk\AppData\Local\Programs\Python\Python312\Lib\site-packages\tensorflow\__init__.py", line 40, in <module>
    from tensorflow.python import pywrap_tensorflow as _pywrap_tensorflow  # pylint: disable=unused-import
    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\juluk\AppData\Local\Programs\Python\Python312\Lib\site-packages\tensorflow\python\pywrap_tensorflow.py", line 88, in <module>     
    raise ImportError(
ImportError: Traceback (most recent call last):  
  File "C:\Users\juluk\AppData\Local\Programs\Python\Python312\Lib\site-packages\tensorflow\python\pywrap_tensorflow.py", line 73, in <module>     
    from tensorflow.python._pywrap_tensorflow_internal import *
ImportError: DLL load failed while importing _pywrap_tensorflow_internal: A dynamic link library (DLL) initialization routine failed.


Failed to load the native TensorFlow runtime.    
See https://www.tensorflow.org/install/errors for some common causes and solutions.
If you need help, create an issue at https://github.com/tensorflow/tensorflow/issues and include the entire stack trace above this error message.  
PS C:\Users\juluk\Downloads\Attendance-Management-system-using-face-recognition-master\Attendance-Management-system-using-face-recognition-master\backend></module>'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Head from 'next/head';
import Link from 'next/link';
import { FiMenu, FiX, FiArrowRight, FiCheckCircle, FiClock, FiUsers, FiBarChart2 } from 'react-icons/fi';
import HeroSection from '@/app/components/HeroSection';
import FeaturesSection from "@/app/components/FeatureSection";
import TestimonialsSection from "@/app/components/TestimonialsSection";
import HowItWorksSection from "@/app/components/WorkSection";
import AboutSection from "@/app/components/AboutSection";
import ContactSection from "@/app/components/ContactSection";
import Footer from "@/app/components/Footer";

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1500);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-lg font-medium text-gray-700">Loading Attendance System...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>FaceRecSys - Modern Attendance Management System</title>
        <meta name="description" content="Efficient and accurate face recognition based attendance system for educational institutions and businesses." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
        {/* Navigation */}
        <nav 
          className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 shadow-md py-2' : 'bg-transparent py-4'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex-shrink-0 flex items-center">
                <Link href="/" className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <FiUsers className="text-white text-xl" />
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    FaceRecSys
                  </span>
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:block">
                <div className="ml-10 flex items-center space-x-8">
                  {navLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="hidden md:flex items-center space-x-4">
                <Link
                  href="/signin"
                  className="px-5 py-2.5 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-all duration-300 border border-blue-200"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Get Started
                </Link>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
                >
                  {mobileMenuOpen ? (
                    <FiX className="block h-6 w-6" />
                  ) : (
                    <FiMenu className="block h-6 w-6" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden bg-white border-t border-gray-200"
              >
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                  {navLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  ))}
                  <div className="pt-4 pb-2 space-y-2">
                    <Link
                      href="/signin"
                      className="block w-full text-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-blue-600 bg-white hover:bg-blue-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/signup"
                      className="block w-full text-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Main Content */}
        <main className="pt-20">
          {/* Hero Section */}
          <section className="relative overflow-hidden">
            <HeroSection />
          </section>

          {/* Features Section */}
          <section id="features" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Powerful Features for Seamless Attendance
                </h2>
                <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                  Everything you need to manage attendance efficiently and accurately
                </p>
              </div>
              <FeaturesSection />
            </div>
          </section>

          {/* How It Works Section */}
          <section id="how-it-works" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  How It Works
                </h2>
                <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                  Simple steps to get started with our attendance system
                </p>
              </div>
              <HowItWorksSection />
            </div>
          </section>

          {/* Testimonials Section */}
          <section id="testimonials" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  What Our Users Say
                </h2>
                <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                  Trusted by educational institutions and businesses worldwide
                </p>
              </div>
              <TestimonialsSection />
            </div>
          </section>
        </section>
        
        {/* About Section */}
        <section id="about" className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <AboutSection />
          </div>
        </section>
        
        {/* Contact Section */}
        <section id="contact" className="relative bg-gradient-to-r from-slate-50 to-blue-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <ContactSection />
          </div>
        </section>
      </div>
      
      {/* Modern Footer */}
      <Footer />
    </main>
  );
}
