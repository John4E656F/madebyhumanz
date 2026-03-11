import { Calendar, MessageSquare, Phone, Mail } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Left side - Form */}
              <div className="p-12 lg:p-16">
                <h2 className="text-4xl font-bold text-white mb-4">
                  Ready to Grow Your Business?
                </h2>
                <p className="text-primary-100 text-lg mb-10">
                  Get a free consultation and quote for your project. No commitment, just honest advice.
                </p>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="business" className="block text-sm font-medium text-white mb-2">
                        Business Name
                      </label>
                      <input
                        type="text"
                        id="business"
                        className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="Your Business"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="hello@yourbusiness.be"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="+32 123 45 67 89"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-white mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                    >
                      <option value="" className="bg-primary-800">Select a service</option>
                      <option value="website" className="bg-primary-800">Website Design</option>
                      <option value="ecommerce" className="bg-primary-800">E-commerce</option>
                      <option value="seo" className="bg-primary-800">SEO & Marketing</option>
                      <option value="mobile" className="bg-primary-800">Mobile Apps</option>
                      <option value="maintenance" className="bg-primary-800">Website Maintenance</option>
                      <option value="automation" className="bg-primary-800">Business Automation</option>
                      <option value="custom" className="bg-primary-800">Custom Solution</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                      Tell us about your project
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                      placeholder="What are your goals? What challenges are you facing? Any specific requirements?"
                    />
                  </div>
                  
                  <div className="flex items-center gap-x-4">
                    <button
                      type="submit"
                      className="flex-1 bg-white text-primary-700 font-semibold py-4 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      Get Your Free Quote
                    </button>
                    <button
                      type="button"
                      className="flex-1 bg-transparent border-2 border-white text-white font-semibold py-4 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      Schedule a Call
                    </button>
                  </div>
                  
                  <p className="text-sm text-primary-200 text-center">
                    By submitting, you agree to our Privacy Policy. We'll contact you within 24 hours.
                  </p>
                </form>
              </div>
              
              {/* Right side - Contact info */}
              <div className="bg-white p-12 lg:p-16">
                <h3 className="text-3xl font-bold text-gray-900 mb-8">
                  Other Ways to Connect
                </h3>
                
                <div className="space-y-8 mb-12">
                  <div className="flex items-start gap-x-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Call Us</h4>
                      <p className="text-gray-600">Speak directly with our team</p>
                      <a href="tel:+32123456789" className="text-primary-600 font-semibold hover:text-primary-500">
                        +32 123 45 67 89
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-x-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Email Us</h4>
                      <p className="text-gray-600">Send us your questions or requirements</p>
                      <a href="mailto:hello@madebyhumanz.be" className="text-primary-600 font-semibold hover:text-primary-500">
                        hello@madebyhumanz.be
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-x-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Book a Meeting</h4>
                      <p className="text-gray-600">Schedule a 30-minute video call</p>
                      <button className="text-primary-600 font-semibold hover:text-primary-500">
                        Choose a time slot →
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-x-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Live Chat</h4>
                      <p className="text-gray-600">Chat with us during business hours</p>
                      <button className="text-primary-600 font-semibold hover:text-primary-500">
                        Start chat now →
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="font-bold text-gray-900 mb-3">What happens next?</h4>
                  <ol className="space-y-4">
                    <li className="flex items-center gap-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary-600 text-white text-sm flex items-center justify-center flex-shrink-0">1</div>
                      <span className="text-gray-700">We review your requirements</span>
                    </li>
                    <li className="flex items-center gap-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary-600 text-white text-sm flex items-center justify-center flex-shrink-0">2</div>
                      <span className="text-gray-700">Schedule a free consultation call</span>
                    </li>
                    <li className="flex items-center gap-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary-600 text-white text-sm flex items-center justify-center flex-shrink-0">3</div>
                      <span className="text-gray-700">Receive a detailed proposal</span>
                    </li>
                    <li className="flex items-center gap-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary-600 text-white text-sm flex items-center justify-center flex-shrink-0">4</div>
                      <span className="text-gray-700">Start your project with us</span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}