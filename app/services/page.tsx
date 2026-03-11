'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Palette, ShoppingCart, Search, Smartphone, Zap, Shield, 
  CheckCircle, ArrowRight, Sparkles, Target, Rocket, Users 
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import InteractiveCard from '@/components/ui/InteractiveCard'
import TypewriterText from '@/components/ui/TypewriterText'
import ParallaxSection from '@/components/ui/ParallaxSection'

const services = [
  {
    id: 'website-design',
    icon: Palette,
    title: 'Website Design',
    description: 'Beautiful, conversion-optimized designs that tell your story and drive results.',
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-50',
    features: [
      'Mobile-first responsive design',
      'Brand identity integration',
      'User experience optimization',
      'Conversion rate optimization',
      'Accessibility compliance',
      'Performance optimization',
    ],
    process: [
      { step: 1, title: 'Discovery', description: 'Understand your business and goals' },
      { step: 2, title: 'Strategy', description: 'Plan the user journey and structure' },
      { step: 3, title: 'Design', description: 'Create visual concepts and prototypes' },
      { step: 4, title: 'Development', description: 'Build with modern technologies' },
      { step: 5, title: 'Launch', description: 'Deploy and optimize for success' },
    ],
    price: 'From €1,500',
    timeline: '2-4 weeks',
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    title: 'E-commerce',
    description: 'Online stores that sell. Built for conversion, security, and scalability.',
    color: 'from-emerald-500 to-green-600',
    bgColor: 'bg-emerald-50',
    features: [
      'Product management system',
      'Secure payment integration',
      'Inventory management',
      'Order tracking',
      'Customer accounts',
      'Marketing tools',
    ],
    process: [
      { step: 1, title: 'Planning', description: 'Define products and user flow' },
      { step: 2, title: 'Design', description: 'Create shopping experience' },
      { step: 3, title: 'Development', description: 'Build store functionality' },
      { step: 4, title: 'Integration', description: 'Connect payments and shipping' },
      { step: 5, title: 'Launch', description: 'Go live with marketing' },
    ],
    price: 'From €3,500',
    timeline: '4-8 weeks',
  },
  {
    id: 'seo',
    icon: Search,
    title: 'SEO & Marketing',
    description: 'Get found by the right customers. Dominate local search results.',
    color: 'from-blue-500 to-cyan-600',
    bgColor: 'bg-blue-50',
    features: [
      'Local SEO optimization',
      'Google Business setup',
      'Content strategy',
      'Link building',
      'Analytics setup',
      'Performance tracking',
    ],
    process: [
      { step: 1, title: 'Audit', description: 'Analyze current performance' },
      { step: 2, title: 'Research', description: 'Find keywords and opportunities' },
      { step: 3, title: 'Optimization', description: 'Improve on-page elements' },
      { step: 4, title: 'Content', description: 'Create valuable content' },
      { step: 5, title: 'Monitoring', description: 'Track and adjust strategy' },
    ],
    price: 'From €800/month',
    timeline: 'Ongoing',
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native experiences that engage customers wherever they are.',
    color: 'from-purple-500 to-pink-600',
    bgColor: 'bg-purple-50',
    features: [
      'Cross-platform development',
      'Push notifications',
      'Offline functionality',
      'App store submission',
      'User authentication',
      'API integration',
    ],
    process: [
      { step: 1, title: 'Concept', description: 'Define app purpose and features' },
      { step: 2, title: 'Design', description: 'Create mobile UX/UI' },
      { step: 3, title: 'Development', description: 'Build native functionality' },
      { step: 4, title: 'Testing', description: 'Ensure quality and performance' },
      { step: 5, title: 'Launch', description: 'Publish to app stores' },
    ],
    price: 'From €5,000',
    timeline: '6-12 weeks',
  },
  {
    id: 'maintenance',
    icon: Zap,
    title: 'Website Maintenance',
    description: 'Keep your website secure, fast, and always up-to-date.',
    color: 'from-rose-500 to-red-600',
    bgColor: 'bg-rose-50',
    features: [
      'Security updates',
      'Performance monitoring',
      'Content updates',
      'Backup management',
      'Technical support',
      'Analytics reporting',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Review current status' },
      { step: 2, title: 'Planning', description: 'Create maintenance schedule' },
      { step: 3, title: 'Implementation', description: 'Apply updates and fixes' },
      { step: 4, title: 'Monitoring', description: 'Track performance 24/7' },
      { step: 5, title: 'Reporting', description: 'Share insights and improvements' },
    ],
    price: 'From €150/month',
    timeline: 'Ongoing',
  },
  {
    id: 'automation',
    icon: Shield,
    title: 'Business Automation',
    description: 'Streamline operations and save time with smart automation.',
    color: 'from-indigo-500 to-violet-600',
    bgColor: 'bg-indigo-50',
    features: [
      'Workflow automation',
      'CRM integration',
      'Reporting dashboards',
      'Data synchronization',
      'Custom software',
      'API development',
    ],
    process: [
      { step: 1, title: 'Analysis', description: 'Identify automation opportunities' },
      { step: 2, title: 'Design', description: 'Plan automated workflows' },
      { step: 3, title: 'Development', description: 'Build automation tools' },
      { step: 4, title: 'Integration', description: 'Connect with existing systems' },
      { step: 5, title: 'Training', description: 'Teach your team to use it' },
    ],
    price: 'Custom pricing',
    timeline: '4-12 weeks',
  },
]

const benefits = [
  {
    icon: Target,
    title: 'Goal-Oriented',
    description: 'Every project starts with clear business objectives and measurable outcomes.',
  },
  {
    icon: Rocket,
    title: 'Fast Delivery',
    description: 'We work efficiently without compromising quality. Time is money for your business.',
  },
  {
    icon: Users,
    title: 'Collaborative',
    description: 'You\'re involved at every step. This is your project, we\'re just helping build it.',
  },
  {
    icon: Sparkles,
    title: 'Creative Excellence',
    description: 'We push boundaries while staying practical. Beautiful design that actually works.',
  },
]

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState(services[0])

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
                Made for Belgian Businesses
              </span>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                <TypewriterText 
                  text="Services That Drive Growth"
                  speed={60}
                  className="block"
                />
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
                We don't just build websites. We create digital solutions that help local businesses 
                attract customers, increase revenue, and thrive in the modern market.
              </p>
            </motion.div>
          </div>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute top-1/4 left-1/4 -z-10">
          <motion.div
            className="h-64 w-64 rounded-full bg-primary-100 opacity-30 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        </div>
        <div className="absolute bottom-1/4 right-1/4 -z-10">
          <motion.div
            className="h-64 w-64 rounded-full bg-primary-100 opacity-20 blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        </div>
      </section>

      {/* Service Selection */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto pb-4 space-x-4 scrollbar-hide">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`flex-shrink-0 px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedService.id === service.id
                    ? `bg-gradient-to-r ${service.color} text-white shadow-lg`
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Service Detail */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedService.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Left side - Service details */}
                <div>
                  <InteractiveCard intensity={20}>
                    <div className={`rounded-3xl ${selectedService.bgColor} p-8`}>
                      <div className="flex items-center gap-x-4 mb-6">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedService.color} flex items-center justify-center`}>
                          <selectedService.icon className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-gray-900">{selectedService.title}</h2>
                          <p className="text-gray-600">{selectedService.description}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-3">What's included:</h3>
                          <ul className="space-y-2">
                            {selectedService.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-x-3">
                                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                                <span className="text-gray-700">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
                          <div>
                            <div className="text-sm text-gray-500">Starting from</div>
                            <div className="text-2xl font-bold text-gray-900">{selectedService.price}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Timeline</div>
                            <div className="text-2xl font-bold text-gray-900">{selectedService.timeline}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </InteractiveCard>
                </div>
                
                {/* Right side - Process */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-8">Our Process</h3>
                  <div className="space-y-6">
                    {selectedService.process.map((step) => (
                      <motion.div
                        key={step.step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: step.step * 0.1 }}
                        className="flex items-start gap-x-4"
                      >
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                            <span className="text-white font-bold">{step.step}</span>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{step.title}</h4>
                          <p className="text-gray-600">{step.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-8 w-full lg:w-auto inline-flex items-center justify-center gap-x-2 rounded-lg bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Start Your {selectedService.title} Project
                    <ArrowRight className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Benefits Section */}
      <ParallaxSection speed={0.3} direction="up">
        <section className="py-24 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose MadeByHumanz
              </h2>
              <p className="text-xl text-gray-600">
                We're different because we care about your business as much as you do.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <InteractiveCard key={index} intensity={10}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-100 text-primary-600 mb-6">
                      <benefit.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <InteractiveCard intensity={15}>
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 lg:p-16 text-white">
                <h2 className="text-4xl font-bold mb-6">
                  Ready to Transform Your Business?
                </h2>
                <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                  Let's discuss your project and create a custom solution that drives real results for your business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100"
                  >
                    Schedule Free Consultation
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10"
                  >
                    View Pricing Guide
                  </motion.button>
                </div>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}