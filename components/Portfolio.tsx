import { ExternalLink, TrendingUp, Users, Star } from 'lucide-react'

const portfolioItems = [
  {
    category: 'Restaurant',
    title: 'La Brasserie Belge',
    description: 'Modern restaurant website with online reservations and menu management.',
    results: [
      { icon: TrendingUp, label: '45%', description: 'Increase in reservations' },
      { icon: Users, label: '2.3x', description: 'More website visitors' },
      { icon: Star, label: '4.9', description: 'Customer rating' },
    ],
    imageColor: 'bg-gradient-to-br from-amber-500 to-orange-600',
  },
  {
    category: 'Dental Clinic',
    title: 'SmileCare Dental',
    description: 'Professional dental practice website with appointment booking and patient portal.',
    results: [
      { icon: TrendingUp, label: '60%', description: 'More appointment requests' },
      { icon: Users, label: '1.8x', description: 'New patient inquiries' },
      { icon: Star, label: '4.8', description: 'Patient satisfaction' },
    ],
    imageColor: 'bg-gradient-to-br from-blue-500 to-cyan-600',
  },
  {
    category: 'Barbershop',
    title: 'Gentleman\'s Cut',
    description: 'Barbershop website with online booking, service catalog, and gift cards.',
    results: [
      { icon: TrendingUp, label: '55%', description: 'Increase in bookings' },
      { icon: Users, label: '3.1x', description: 'Social media engagement' },
      { icon: Star, label: '4.9', description: 'Client reviews' },
    ],
    imageColor: 'bg-gradient-to-br from-gray-800 to-gray-900',
  },
  {
    category: 'Retail Store',
    title: 'Boutique Bruxelles',
    description: 'E-commerce website for fashion boutique with inventory management.',
    results: [
      { icon: TrendingUp, label: '75%', description: 'Online sales growth' },
      { icon: Users, label: '2.5x', description: 'Return customers' },
      { icon: Star, label: '4.7', description: 'Product reviews' },
    ],
    imageColor: 'bg-gradient-to-br from-pink-500 to-rose-600',
  },
  {
    category: 'Fitness Studio',
    title: 'FitLife Brussels',
    description: 'Fitness studio website with class schedules, membership signup, and trainer profiles.',
    results: [
      { icon: TrendingUp, label: '40%', description: 'Membership signups' },
      { icon: Users, label: '2.2x', description: 'Class attendance' },
      { icon: Star, label: '4.8', description: 'Member rating' },
    ],
    imageColor: 'bg-gradient-to-br from-green-500 to-emerald-600',
  },
  {
    category: 'Real Estate',
    title: 'Belgium Properties',
    description: 'Real estate agency website with property listings and virtual tours.',
    results: [
      { icon: TrendingUp, label: '50%', description: 'More inquiries' },
      { icon: Users, label: '2.8x', description: 'Property views' },
      { icon: Star, label: '4.9', description: 'Agent rating' },
    ],
    imageColor: 'bg-gradient-to-br from-purple-500 to-indigo-600',
  },
]

export default function Portfolio() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Real Results for Real Businesses
          </h2>
          <p className="text-xl text-gray-600">
            See how we've helped local businesses across Belgium grow their online presence and revenue.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative">
                <div className={`h-48 ${item.imageColor} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <div className="text-4xl font-bold mb-2">{item.category}</div>
                      <div className="text-lg opacity-90">Case Study</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-x-1 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                    Live Site
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-sm text-gray-500">6 weeks</span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 mb-6">
                  {item.description}
                </p>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {item.results.map((result, idx) => (
                    <div key={idx} className="text-center">
                      <div className="flex items-center justify-center gap-x-1 mb-1">
                        <result.icon className="h-4 w-4 text-primary-600" />
                        <span className="text-2xl font-bold text-gray-900">{result.label}</span>
                      </div>
                      <div className="text-xs text-gray-500">{result.description}</div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full py-3 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors">
                  View Case Study
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl shadow-xl px-8 py-10 text-white max-w-4xl mx-auto">
            <div className="text-left">
              <h3 className="text-2xl font-bold mb-2">Ready to see your business here?</h3>
              <p className="opacity-90">Join 50+ local businesses who trust MadeByHumanz</p>
            </div>
            <div className="flex gap-4">
              <button className="bg-white text-primary-700 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100">
                View All Projects
              </button>
              <button className="bg-primary-800 text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary-900">
                Start Your Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}