import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  const benefits = [
    'Mobile-first responsive design',
    'SEO optimized for local search',
    'Fast loading & high performance',
    'Easy content management',
    'Ongoing support & maintenance',
    'Belgian market expertise',
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      <div className="container mx-auto px-4 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="lg:pr-12">
            <div className="inline-flex items-center gap-x-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700 mb-6">
              <Sparkles className="h-4 w-4" />
              Made in Belgium for Belgian Businesses
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Beautiful Websites for{' '}
              <span className="text-primary-600">Local Businesses</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              We design and develop modern websites that help barbershops, dentists, 
              restaurants, and retail shops attract more customers and grow their business.
            </p>
            
            <div className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-primary-600 px-8 py-3 text-lg font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                Get Your Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-8 py-3 text-lg font-semibold text-gray-900 shadow-sm hover:bg-gray-50"
              >
                View Our Work
              </Link>
            </div>
            
            <div className="mt-12 flex items-center gap-x-6 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-white bg-gray-200"
                  />
                ))}
              </div>
              <span>
                Trusted by <strong className="text-gray-900">50+</strong> local businesses across Belgium
              </span>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-500 to-primary-700" />
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
              <div className="text-3xl font-bold text-gray-900">€68,500</div>
              <div className="text-sm text-gray-600">Average client revenue increase</div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
              <div className="text-3xl font-bold text-gray-900">98%</div>
              <div className="text-sm text-gray-600">Client satisfaction rate</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background elements */}
      <div className="absolute top-0 right-0 -z-10">
        <div className="h-64 w-64 rounded-full bg-primary-100 opacity-50 blur-3xl" />
      </div>
      <div className="absolute bottom-0 left-0 -z-10">
        <div className="h-64 w-64 rounded-full bg-primary-100 opacity-30 blur-3xl" />
      </div>
    </div>
  )
}