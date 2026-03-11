'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ExternalLink, TrendingUp, Users, Star, Filter, Grid, List, 
  Play, Eye, Code, Heart, MessageCircle, Sparkles 
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import InteractiveCard from '@/components/ui/InteractiveCard'
import TypewriterText from '@/components/ui/TypewriterText'
import ParallaxSection from '@/components/ui/ParallaxSection'

const portfolioItems = [
  {
    id: 'la-brasserie',
    category: 'Restaurant',
    title: 'La Brasserie Belge',
    description: 'Modern restaurant website with online reservations, menu management, and event booking.',
    location: 'Brussels',
    duration: '4 weeks',
    results: [
      { icon: TrendingUp, value: '45%', label: 'Increase in reservations' },
      { icon: Users, value: '2.3x', label: 'More website visitors' },
      { icon: Star, value: '4.9', label: 'Customer rating' },
    ],
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-50',
    tags: ['Web Design', 'E-commerce', 'Booking System'],
    features: ['Online reservations', 'Menu management', 'Event booking', 'Gallery', 'Reviews'],
    challenge: 'The restaurant needed to modernize their booking process and attract younger customers while maintaining their traditional Belgian charm.',
    solution: 'We created a responsive website with an intuitive booking system, beautiful food photography, and integration with their existing POS system.',
  },
  {
    id: 'smilecare',
    category: 'Dental Clinic',
    title: 'SmileCare Dental',
    description: 'Professional dental practice website with appointment booking, patient portal, and educational content.',
    location: 'Antwerp',
    duration: '6 weeks',
    results: [
      { icon: TrendingUp, value: '60%', label: 'More appointment requests' },
      { icon: Users, value: '1.8x', label: 'New patient inquiries' },
      { icon: Star, value: '4.8', label: 'Patient satisfaction' },
    ],
    color: 'from-blue-500 to-cyan-600',
    bgColor: 'bg-blue-50',
    tags: ['Web Design', 'Patient Portal', 'Booking System'],
    features: ['Appointment booking', 'Patient portal', 'Treatment information', 'Team profiles', 'Testimonials'],
    challenge: 'Patients were calling during limited hours, and the clinic needed a way to manage appointments more efficiently.',
    solution: 'We built a 24/7 online booking system with a secure patient portal for medical history and appointment management.',
  },
  {
    id: 'gentlemans-cut',
    category: 'Barbershop',
    title: 'Gentleman\'s Cut',
    description: 'Barbershop website with online booking, service catalog, gift cards, and style gallery.',
    location: 'Ghent',
    duration: '3 weeks',
    results: [
      { icon: TrendingUp, value: '55%', label: 'Increase in bookings' },
      { icon: Users, value: '3.1x', label: 'Social media engagement' },
      { icon: Star, value: '4.9', label: 'Client reviews' },
    ],
    color: 'from-gray-800 to-gray-900',
    bgColor: 'bg-gray-50',
    tags: ['Web Design', 'Booking System', 'E-commerce'],
    features: ['Online booking', 'Service catalog', 'Gift cards', 'Barber profiles', 'Style gallery'],
    challenge: 'Walk-ins were inconsistent, and the barbershop wanted to build a loyal customer base with recurring appointments.',
    solution: 'We created a membership system with recurring booking options and integrated gift card sales for holiday promotions.',
  },
  {
    id: 'boutique-bruxelles',
    category: 'Retail Store',
    title: 'Boutique Bruxelles',
    description: 'E-commerce website for fashion boutique with inventory management, size guides, and lookbooks.',
    location: 'Brussels',
    duration: '8 weeks',
    results: [
      { icon: TrendingUp, value: '75%', label: 'Online sales growth' },
      { icon: Users, value: '2.5x', label: 'Return customers' },
      { icon: Star, value: '4.7', label: 'Product reviews' },
    ],
    color: 'from-pink-500 to-rose-600',
    bgColor: 'bg-pink-50',
    tags: ['E-commerce', 'Inventory Management', 'Web Design'],
    features: ['Product catalog', 'Size guides', 'Lookbooks', 'Inventory sync', 'Shipping integration'],
    challenge: 'The boutique wanted to expand beyond their physical location but needed an easy way to manage inventory across both channels.',
    solution: 'We built a custom inventory management system that syncs online and in-store sales in real-time.',
  },
  {
    id: 'fitlife',
    category: 'Fitness Studio',
    title: 'FitLife Brussels',
    description: 'Fitness studio website with class schedules, membership signup, trainer profiles, and workout plans.',
    location: 'Brussels',
    duration: '5 weeks',
    results: [
      { icon: TrendingUp, value: '40%', label: 'Membership signups' },
      { icon: Users, value: '2.2x', label: 'Class attendance' },
      { icon: Star, value: '4.8', label: 'Member rating' },
    ],
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    tags: ['Web Design', 'Membership System', 'Booking'],
    features: ['Class schedules', 'Membership signup', 'Trainer profiles', 'Workout plans', 'Progress tracking'],
    challenge: 'Members were confused about class schedules and had difficulty booking spots in popular classes.',
    solution: 'We created a real-time booking system with waitlists and integrated it with their existing membership management.',
  },
  {
    id: 'belgium-properties',
    category: 'Real Estate',
    title: 'Belgium Properties',
    description: 'Real estate agency website with property listings, virtual tours, agent profiles, and mortgage calculator.',
    location: 'Antwerp',
    duration: '7 weeks',
    results: [
      { icon: TrendingUp, value: '50%', label: 'More inquiries' },
      { icon: Users, value: '2.8x', label: 'Property views' },
      { icon: Star, value: '4.9', label: 'Agent rating' },
    ],
    color: 'from-purple-500 to-indigo-600',
    bgColor: 'bg-purple-50',
    tags: ['Web Design', 'Property Listings', 'Virtual Tours'],
    features: ['Property listings', 'Virtual tours', 'Agent profiles', 'Mortgage calculator', 'Neighborhood guides'],
    challenge: 'The agency needed to showcase properties effectively and generate qualified leads in a competitive market.',
    solution: 'We implemented 360° virtual tours, detailed neighborhood guides, and a lead qualification system.',
  },
]

const categories = ['All', 'Restaurant', 'Dental Clinic', 'Barbershop', 'Retail Store', 'Fitness Studio', 'Real Estate']
const tags = ['All', 'Web Design', 'E-commerce', 'Booking System', 'Membership System', 'Property Listings', 'Patient Portal']

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTag, setSelectedTag] = useState('All')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  const filteredItems = portfolioItems.filter(item => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false
    if (selectedTag !== 'All' && !item.tags.includes(selectedTag)) return false
    return true
  })

  const selectedItem = portfolioItems.find(item => item.id === selectedProject)

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-x-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700 mb-6">
                <Sparkles className="h-4 w-4" />
                Award-Winning Work
              </span>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                <TypewriterText 
                  text="Portfolio That Inspires"
                  speed={60}
                  className="block"
                />
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
                Real projects, real results. See how we've helped local Belgian businesses 
                transform their online presence and achieve remarkable growth.
              </p>
            </motion.div>
          </div>
        </div>
        
        {/* Animated background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary-100 opacity-20 blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary-100 opacity-10 blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 sticky top-20 z-40 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                      selectedCategory === category
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="bg-gray-100 rounded-full px-4 py-2 text-sm font-semibold text-gray-700"
                >
                  {tags.map((tag) => (
                    <option key={tag} value={tag}>{tag}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-full ${viewMode === 'grid' ? 'bg-white shadow' : ''}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-full ${viewMode === 'list' ? 'bg-white shadow' : ''}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${selectedTag}-${viewMode}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-8'}
            >
              {filteredItems.map((item) => (
                <InteractiveCard key={item.id} intensity={15} scale={1.02}>
                  <motion.div
                    layoutId={`card-${item.id}`}
                    onClick={() => setSelectedProject(item.id)}
                    className={`cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow'
                        : 'bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow'
                    }`}
                  >
                    {viewMode === 'grid' ? (
                      <>
                        <div className={`h-48 bg-gradient-to-br ${item.color} relative overflow-hidden`}>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-white text-center p-8">
                              <div className="text-4xl font-bold mb-2">{item.category}</div>
                              <div className="text-lg opacity-90">Case Study</div>
                            </div>
                          </div>
                          <div className="absolute top-4 right-4">
                            <span className="inline-flex items-center gap-x-1 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                              View Project
                              <ExternalLink className="h-3 w-3" />
                            </span>
                          </div>
                        </div>
                        <div className="p-8">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                              {item.category}
                            </span>
                            <span className="text-sm text-gray-500">{item.duration}</span>
                          </div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 mb-6">
                            {item.description}
                          </p>
                          <div className="grid grid-cols-3 gap-4">
                            {item.results.map((result, idx) => (
                              <div key={idx} className="text-center">
                                <div className="flex items-center justify-center gap-x-1 mb-1">
                                  <result.icon className="h-4 w-4 text-primary-600" />
                                  <span className="text-2xl font-bold text-gray-900">{result.value}</span>
                                </div>
                                <div className="text-xs text-gray-500">{result.label}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col lg:flex-row gap-8">
                        <div className={`lg:w-1/3 h-48 lg:h-auto rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                          <div className="text-white text-center p-8">
                            <div className="text-3xl font-bold mb-2">{item.category}</div>
                            <div className="text-lg opacity-90">Case Study</div>
                          </div>
                        </div>
                        <div className="lg:w-2/3">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-x-4">
                              <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                                {item.category}
                              </span>
                              <span className="text-sm text-gray-500">{item.location}</span>
                              <span className="text-sm text-gray-500">{item.duration}</span>
                            </div>
                            <ExternalLink className="h-5 w-5 text-gray-400" />
                          </div>
                          <h3 className="text-3xl font-bold text-gray-900 mb-3">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 mb-6 text-lg">
                            {item.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-6">
                            {item.tags.map((tag) => (
                              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            {item.results.map((result, idx) => (
                              <div key={idx} className="text-center">
                                <div className="flex items-center justify-center gap-x-1 mb-1">
                                  <result.icon className="h-4 w-4 text-primary-600" />
                                  <