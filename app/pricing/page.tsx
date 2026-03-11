'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  CheckCircle, XCircle, Zap, Sparkles, Target, 
  Shield, Clock, Users, TrendingUp, Award 
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import InteractiveCard from '@/components/ui/InteractiveCard'
import TypewriterText from '@/components/ui/TypewriterText'

const plans = [
  {
    name: 'Basic Website',
    price: '€1,500',
    description: 'Perfect for small businesses getting started online',
    color: 'from-blue-500 to-cyan-600',
    features: [
      '5-page responsive website',
      'Mobile-first design',
      'Basic SEO setup',
      'Contact form',
      'Google Analytics integration',
      '1 month of support',
    ],
    notIncluded: [
      'E-commerce functionality',
      'Custom animations',
      'Advanced SEO',
      'Ongoing maintenance',
    ],
    timeline: '2-3 weeks',
    bestFor: 'Startups, freelancers, small local businesses',
  },
  {
    name: 'Advanced Website',
    price: '€3,500',
    description: 'For growing businesses needing more features',
    color: 'from-purple-500 to-pink-600',
    features: [
      '10-page responsive website',
      'Custom design system',
      'Advanced SEO optimization',
      'Blog integration',
      'Booking/contact system',
      '3 months of support',
      'Performance optimization',
      'Accessibility compliance',
    ],
    notIncluded: [
      'E-commerce with inventory',
      'Custom web applications',
      'Enterprise features',
    ],
    timeline: '4-6 weeks',
    bestFor: 'Established businesses, professional services',
    popular: true,
  },
  {
    name: 'Full Package',
    price: '€6,000',
    description: 'Complete digital solution for serious growth',
    color: 'from-amber-500 to-orange-600',
    features: [
      '15+ page website',
      'Custom illustrations/animations',
      'Comprehensive SEO strategy',
      'E-commerce functionality',
      'Membership/booking system',
      '6 months of support',
      'Performance monitoring',
      'Security hardening',
      'Training sessions',
      'Priority support',
    ],
    notIncluded: [
      'Enterprise-scale systems',
      'Custom SaaS platforms',
    ],
    timeline: '6-8 weeks',
    bestFor: 'Growing companies, e-commerce, service businesses',
  },
]

const services = [
  {
    name: 'Website Maintenance',
    price: '€150/month',
    description: 'Keep your website secure, updated, and performing at its best',
    features: [
      'Security updates & monitoring',
      'Performance optimization',
      'Content updates (up to 5 hours/month)',
      'Backup management',
      'Technical support',
      'Monthly reports',
    ],
  },
  {
    name: 'SEO & Marketing',
    price: '€800/month',
    description: 'Get found by more customers and grow your online presence',
    features: [
      'Keyword research & strategy',
      'On-page optimization',
      'Content creation',
      'Link building',
      'Local SEO',
      'Monthly performance reports',
    ],
  },
  {
    name: 'Social Media Management',
    price: '€500/month',
    description: 'Build your brand and engage with your audience',
    features: [
      'Content strategy & planning',
      'Post creation & scheduling',
      'Community management',
      'Performance tracking',
      'Monthly strategy review',
    ],
  },
]

const faq = [
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes! We offer flexible payment options including 50% upfront and 50% on completion, or monthly installments for larger projects.',
  },
  {
    question: 'What if I need changes after launch?',
    answer: 'We include post-launch support in all packages. For ongoing work, we recommend our maintenance plans or offer hourly rates for ad-hoc requests.',
  },
  {
    question: 'Can I upgrade my plan later?',
    answer: 'Absolutely. Many clients start with a Basic website and upgrade as their business grows. We make the transition seamless.',
  },
  {
    question: 'What\'s included in "support"?',
    answer: 'Support includes bug fixes, minor updates, and technical assistance. Major new features would be quoted separately.',
  },
  {
    question: 'Do you work with international clients?',
    answer: 'While we specialize in the Belgian market, we work with clients across Europe. All prices are in EUR and include Belgian VAT.',
  },
  {
    question: 'How do you handle project timelines?',
    answer: 'We provide a detailed timeline at project start and use agile methodology with regular check-ins to ensure we stay on track.',
  },
]

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'project' | 'monthly'>('project')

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
                Transparent Pricing
              </span>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                <TypewriterText 
                  text="Investment, Not Expense"
                  speed={60}
                  className="block"
                />
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
                Clear pricing for clear results. We believe in transparency and 
                delivering value that grows your business.
              </p>
              
              <div className="inline-flex items-center bg-gray-100 rounded-full p-1">
                <button
                  onClick={() => setBillingCycle('project')}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    billingCycle === 'project'
                      ? 'bg-white text-gray-900 shadow'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Project-Based
                </button>
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-white text-gray-900 shadow'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Monthly Services
                </button>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Animated background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute top-1/4 right-1/4 h-64 w-64 rounded-full bg-primary-100 opacity-20 blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {billingCycle === 'project' ? (
            <>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Website Packages
                </h2>
                <p className="text-xl text-gray-600">
                  Choose the package that fits your business needs and budget.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {plans.map((plan, index) => (
                  <InteractiveCard key={index} intensity={15} scale={plan.popular ? 1.05 : 1.02}>
                    <div className={`relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-shadow h-full ${
                      plan.popular ? 'ring-2 ring-primary-500' : ''
                    }`}>
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="inline-flex items-center gap-x-1 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
                            <Award className="h-3 w-3" />
                            Most Popular
                          </span>
                        </div>
                      )}
                      
                      <div className="p-8">
                        <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${plan.color} text-white mb-6`}>
                          <Target className="h-7 w-7" />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          {plan.name}
                        </h3>
                        <div className="text-4xl font-bold text-gray-900 mb-4">
                          {plan.price}
                        </div>
                        <p className="text-gray-600 mb-8">
                          {plan.description}
                        </p>
                        
                        <div className="space-y-4 mb-8">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-x-2">
                              <CheckCircle className="h-5 w-5 text-green-500" />
                              What's included:
                            </h4>
                            <ul className="space-y-2">
                              {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-x-2 text-gray-700">
                                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500"></div>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          {plan.notIncluded.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-x-2">
                                <XCircle className="h-5 w-5 text-gray-400" />
                                Not included:
                              </h4>
                              <ul className="space-y-2">
                                {plan.notIncluded.map((item, idx) => (
                                  <li key={idx} className="flex items-center gap-x-2 text-gray-500">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                        
                        <div className="space-y-4 pt-8 border-t border-gray-200">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-x-2 text-gray-600">
                              <Clock className="h-4 w-4" />
                              <span>Timeline:</span>
                            </div>
                            <span className="font-semibold text-gray-900">{plan.timeline}</span>
                          </div>
                          
                          <div>
                            <div className="text-sm text-gray-500 mb-1">Best for:</div>
                            <div className="text-gray-700">{plan.bestFor}</div>
                          </div>
                        </div>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`w-full mt-8 py-4 rounded-lg font-semibold ${
                            plan.popular
                              ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:shadow-lg'
                              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                          }`}
                        >
                          Choose {plan.name}
                        </motion.button>
                      </div>
                    </div>
                  </InteractiveCard>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Ongoing Services
                </h2>
                <p className="text-xl text-gray-600">
                  Keep your digital presence strong with our monthly services.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <InteractiveCard key={index} intensity={10}>
                    <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow h-full">
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-100 text-primary-600 mb-6">
                        <Shield className="h-7 w-7" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {service.name}
                      </h3>
                      <div className="text-3xl font-bold text-gray-900 mb-4">
                        {service.price}
                      </div>
                      <p className="text-gray-600 mb-8">
                        {service.description}
                      </p>
                      
                      <ul className="space-y-3 mb-8">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-x-3 text-gray-700">
                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-500"
                      >
                        Add {service.name}
                      </motion.button>
                    </div>
                  </InteractiveCard>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <InteractiveCard intensity={20}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 lg:p-16 text-white">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-bold mb-6">
                    Need a Custom Solution?
                  </h2>
                  <p className="text-xl text-gray-300 mb-8">
                    Every business is unique. If our standard packages don't fit your needs, 
                    we'll create a custom proposal tailored to your specific requirements.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-x-3">
                      <Zap className="h-5 w-5 text-primary-400" />
                      <span>Custom web applications</span>
                    </div>
                    <div className="flex items-center gap-x-3">
                      <Users className="h-5 w-5 text-primary-400" />
                      <span>Enterprise solutions</span>
                    </div>
                    <div className="flex items-center gap-x-3">
                      <TrendingUp className="h-5 w-5 text-primary-400" />
                      <span>Complex integrations</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
                  <h3 className="text-2xl font-bold mb-6">Get a Custom Quote</h3>
                  <p className="text-gray-300 mb-8">
                    Tell us about your project and we'll provide a detailed proposal within 48 hours.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100"
                  >
                    Request Custom Quote
                  </motion.button>
                </div>
              </div>
            </div>
          </InteractiveCard>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Got questions? We've got answers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {faq.map((item, index) => (
              <InteractiveCard key={index} intensity={5}>
                <div className="bg-white rounded-2xl shadow p-6 h-full">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    {item.question}
                  </h3>
                  <p className="text-gray-600">
                    {item.answer}
                  </p>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <InteractiveCard intensity={15}>
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-12 lg:p-16 text-white">
                <h2 className="text-4xl font-bold mb-6">
                  Ready to Invest in Your Business?
                </h2>
                <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                  Let's discuss your project and find the perfect solution for your budget and goals.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100"
                  >
                    Schedule Free Consultation
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10"
                  >
                    Download Pricing Guide (PDF)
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