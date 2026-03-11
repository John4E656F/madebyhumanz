'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, Phone, MapPin, Clock, Send, CheckCircle, 
  MessageSquare, Calendar, Sparkles, Coffee, Handshake 
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import InteractiveCard from '@/components/ui/InteractiveCard'
import TypewriterText from '@/components/ui/TypewriterText'

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    description: 'For detailed inquiries and project proposals',
    details: 'hello@madebyhumanz.be',
    action: 'mailto:hello@madebyhumanz.be',
    color: 'from-blue-500 to-cyan-600',
    response: 'Response within 24 hours',
  },
  {
    icon: Phone,
    title: 'Call Us',
    description: 'For urgent matters and quick questions',
    details: '+32 123 45 67 89',
    action: 'tel:+32123456789',
    color: 'from-emerald-500 to-green-600',
    response: 'Mon-Fri, 9AM-6PM',
  },
  {
    icon: MessageSquare,
    title: 'Live Chat',
    description: 'For instant answers during business hours',
    details: 'Click to start chat',
    action: '#chat',
    color: 'from-purple-500 to-pink-600',
    response: 'Available now',
  },
  {
    icon: Calendar,
    title: 'Book a Call',
    description: 'For in-depth consultations and strategy sessions',
    details: 'Schedule 30-min call',
    action: '#calendar',
    color: 'from-amber-500 to-orange-600',
    response: 'Flexible scheduling',
  },
]

const faqs = [
  {
    question: 'What is your typical project timeline?',
    answer: 'Most website projects take 2-6 weeks from start to launch, depending on complexity. We provide a detailed timeline during our initial consultation.',
  },
  {
    question: 'Do you work with businesses outside Belgium?',
    answer: 'While we specialize in the Belgian market, we work with businesses across Europe. However, our local expertise gives us an edge with Belgian clients.',
  },
  {
    question: 'What is your pricing structure?',
    answer: 'We offer transparent project-based pricing for websites (starting at €1,500) and monthly retainers for ongoing services. Every proposal includes a detailed breakdown.',
  },
  {
    question: 'Do you provide ongoing support after launch?',
    answer: 'Yes! We offer maintenance plans starting at €150/month that include updates, security monitoring, and technical support.',
  },
  {
    question: 'What industries do you specialize in?',
    answer: 'We have extensive experience with restaurants, medical practices, retail stores, professional services, real estate, and fitness businesses in Belgium.',
  },
  {
    question: 'Can you work with my existing website?',
    answer: 'Absolutely. We offer website redesigns, migrations, and improvements for existing sites. We\'ll audit your current site and recommend the best approach.',
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        business: '',
        service: '',
        message: '',
      })
    }, 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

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
                Let's Create Together
              </span>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                <TypewriterText 
                  text="Get in Touch"
                  speed={60}
                  className="block"
                />
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
                Ready to transform your business? Let's have a conversation about your goals, 
                challenges, and how we can help you succeed online.
              </p>
            </motion.div>
          </div>
        </div>
        
        {/* Animated background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute top-1/3 left-1/3 h-96 w-96 rounded-full bg-primary-100 opacity-10 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <InteractiveCard key={index} intensity={15}>
                <a
                  href={method.action}
                  className="block bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow h-full"
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${method.color} text-white mb-6`}>
                    <method.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {method.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {method.description}
                  </p>
                  <div className="text-lg font-semibold text-gray-900 mb-2">
                    {method.details}
                  </div>
                  <div className="text-sm text-gray-500">
                    {method.response}
                  </div>
                </a>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Send Us a Message
              </h2>
              
              <InteractiveCard intensity={20}>
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        Message Sent!
                      </h3>
                      <p className="text-gray-600 mb-8">
                        Thank you for reaching out. We'll get back to you within 24 hours.
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsSubmitted(false)}
                        className="px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-500"
                      >
                        Send Another Message
                      </motion.button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label htmlFor="business" className="block text-sm font-medium text-gray-700 mb-2">
                            Business Name
                          </label>
                          <input
                            type="text"
                            id="business"
                            name="business"
                            value={formData.business}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="Your Business"
                          />
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="hello@yourbusiness.be"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="+32 123 45 67 89"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                          Service Interested In
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="">Select a service</option>
                          <option value="website">Website Design</option>
                          <option value="ecommerce">E-commerce</option>
                          <option value="seo">SEO & Marketing</option>
                          <option value="mobile">Mobile Apps</option>
                          <option value="maintenance">Website Maintenance</option>
                          <option value="automation">Business Automation</option>
                          <option value="consultation">Just a Consultation</option>
                        </select>
                      </div>
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                          Tell us about your project *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="What are your goals? What challenges are you facing? Any specific requirements?"
                        />
                      </div>
                      
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full inline-flex items-center justify-center gap-x-2 rounded-lg bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="h-5 w-5" />
                          </>
                        )}
                      </motion.button>
                      
                      <p className="text-sm text-gray-500 text-center">
                        By submitting, you agree to our Privacy Policy. We'll contact you within 24 hours.
                      </p>
                    </form>
                  )}
                </div>
              </InteractiveCard>
            </div>
            
            {/* Contact Info & FAQs */}
            <div>
              {/* Office Info */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Our Office
                </h3>
                <InteractiveCard intensity={10}>
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="space-y-6">
                      <div className="flex items-start gap-x-4">
                        <MapPin className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                          <p className="text-gray-600">
                            MadeByHumanz HQ<br />
                            Brussels, Belgium
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-x-4">
                        <Clock className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Business Hours</h4>
                          <p className="text-gray-600">
                            Monday - Friday: 9:00 AM - 6:00 PM<br />
                            Saturday: By appointment only<br />
                            Sunday: Closed
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-x-4">
                        <Coffee className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Meeting Preference</h4>
                          <p className="text-gray-600">
                            We love meeting clients in person at cafés across Belgium, 
                            or via video call for your convenience.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </InteractiveCard>
              </div>
              
              {/* FAQs */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <InteractiveCard key={index} intensity={5}>
                      <div className="bg-white rounded-2xl shadow p-6">
                        <h4 className="font-semibold text-gray-900 mb-2">
                          {faq.question}
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {faq.answer}
                        </p>
                      </div>
                    </InteractiveCard>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <InteractiveCard intensity={20}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 lg:p-16 text-white text-center">
              <Handshake className="h-16 w-16 mx-auto mb-6 opacity-80" />
              <h2 className="text-4xl font-bold mb-6">
                Let's Build Something Amazing
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                Whether you're ready to start a project or just want to explore possibilities, 
                we're here to listen and help.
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
                  View Our Portfolio
                </motion.button>
              </div>
            </div>
          </InteractiveCard>
        </div>
      </section>

      <Footer />
    </main>
  )
}