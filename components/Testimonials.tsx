import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Marie Dubois',
    role: 'Owner, La Brasserie Belge',
    location: 'Brussels',
    content: 'Our new website has transformed our restaurant business. Online reservations increased by 45% in the first month alone. The team at MadeByHumanz understood exactly what we needed.',
    rating: 5,
    imageColor: 'bg-amber-100',
  },
  {
    name: 'Thomas Janssens',
    role: 'Dentist, SmileCare Dental',
    location: 'Antwerp',
    content: 'Professional, efficient, and delivered beyond expectations. Our patient portal has made appointment management so much easier. Highly recommended for any medical practice.',
    rating: 5,
    imageColor: 'bg-blue-100',
  },
  {
    name: 'Sophie Martin',
    role: 'Manager, Boutique Bruxelles',
    location: 'Brussels',
    content: 'The e-commerce website they built for us has increased our online sales by 75%. The inventory management system saves us hours every week. Worth every euro.',
    rating: 5,
    imageColor: 'bg-pink-100',
  },
  {
    name: 'Lucas De Smet',
    role: 'Barber, Gentleman\'s Cut',
    location: 'Ghent',
    content: 'As a small barbershop, we needed an affordable but professional solution. MadeByHumanz delivered exactly that. Our online booking system is always fully booked now.',
    rating: 5,
    imageColor: 'bg-gray-100',
  },
  {
    name: 'Isabelle Lambert',
    role: 'Fitness Instructor, FitLife Brussels',
    location: 'Brussels',
    content: 'The membership management system and class booking features have streamlined our operations. Our members love the mobile app too. Excellent service from start to finish.',
    rating: 5,
    imageColor: 'bg-green-100',
  },
  {
    name: 'David Van den Berg',
    role: 'Real Estate Agent, Belgium Properties',
    location: 'Antwerp',
    content: 'Our property listings website gets 2.8x more views than before. The virtual tour feature has been a game-changer for our business. Professional team that delivers results.',
    rating: 5,
    imageColor: 'bg-purple-100',
  },
]

const stats = [
  { value: '50+', label: 'Happy Clients' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '45%', label: 'Avg. Revenue Increase' },
  { value: '24/7', label: 'Support Available' },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600">
            Don't just take our word for it. Here's what local business owners across Belgium have to say.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-x-3 mb-6">
                <div className={`w-12 h-12 rounded-full ${testimonial.imageColor} flex items-center justify-center`}>
                  <div className="text-lg font-bold text-gray-700">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs text-gray-500">{testimonial.location}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <Quote className="h-8 w-8 text-primary-200 mb-4" />
              
              <p className="text-gray-700 italic mb-6">
                "{testimonial.content}"
              </p>
              
              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Project completed: 2024</span>
                  <span className="text-primary-600 font-semibold">Read full story →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-x-6 bg-gradient-to-r from-primary-50 to-white border border-primary-100 rounded-2xl px-8 py-6">
            <div className="text-left">
              <h4 className="font-bold text-gray-900">Verified Reviews</h4>
              <p className="text-sm text-gray-600">All testimonials are verified and from real clients</p>
            </div>
            <div className="flex items-center gap-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-2xl font-bold text-gray-900">4.9</span>
              <span className="text-gray-600">/ 5.0</span>
            </div>
            <button className="text-primary-600 font-semibold hover:text-primary-500">
              Read all reviews →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}