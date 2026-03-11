import { Palette, ShoppingCart, Search, Smartphone, Zap, Shield } from 'lucide-react'

const services = [
  {
    icon: Palette,
    title: 'Website Design',
    description: 'Beautiful, conversion-optimized designs tailored to your business and local market.',
    features: ['Mobile-first responsive design', 'Brand identity integration', 'User experience optimization'],
    price: 'From €1,500',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    description: 'Online stores with secure payments, inventory management, and order tracking.',
    features: ['Product management', 'Secure checkout', 'Shipping integration'],
    price: 'From €3,500',
  },
  {
    icon: Search,
    title: 'SEO & Marketing',
    description: 'Get found by local customers with search engine optimization and digital marketing.',
    features: ['Local SEO optimization', 'Google Business setup', 'Content strategy'],
    price: 'From €800/month',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native mobile applications for iOS and Android to engage customers on the go.',
    features: ['Cross-platform development', 'Push notifications', 'App store submission'],
    price: 'From €5,000',
  },
  {
    icon: Zap,
    title: 'Website Maintenance',
    description: 'Keep your website secure, updated, and performing at its best with ongoing support.',
    features: ['Security updates', 'Performance monitoring', 'Content updates'],
    price: 'From €150/month',
  },
  {
    icon: Shield,
    title: 'Business Automation',
    description: 'Streamline operations with custom software solutions and workflow automation.',
    features: ['Booking systems', 'CRM integration', 'Reporting dashboards'],
    price: 'Custom pricing',
  },
]

export default function Services() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Services for Every Business Need
          </h2>
          <p className="text-xl text-gray-600">
            From simple websites to complete digital transformation, we provide solutions that help local businesses thrive online.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-100 text-primary-600 mb-6">
                <service.icon className="h-7 w-7" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-gray-900">
                    {service.price}
                  </span>
                  <button className="text-primary-600 font-semibold hover:text-primary-500">
                    Learn more →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-x-4 bg-white rounded-2xl shadow-lg px-8 py-6">
            <div className="text-left">
              <h4 className="font-semibold text-gray-900">Need a custom solution?</h4>
              <p className="text-sm text-gray-600">We tailor our services to your specific business requirements</p>
            </div>
            <button className="rounded-md bg-primary-600 px-6 py-3 text-white font-semibold hover:bg-primary-500">
              Get Custom Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}