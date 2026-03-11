'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, User, Eye, Heart, Tag, Search, Filter, 
  TrendingUp, Clock, BookOpen, Sparkles 
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import InteractiveCard from '@/components/ui/InteractiveCard'
import TypewriterText from '@/components/ui/TypewriterText'

// Mock blog posts - in production, these would come from Prisma
const blogPosts = [
  {
    id: '1',
    title: 'The Human Touch: Why Hand-Crafted Websites Still Matter',
    excerpt: 'In an age of AI-generated designs, discover why human creativity and attention to detail create websites that truly connect with customers.',
    author: 'Alex Dubois',
    date: '2024-03-15',
    readTime: '5 min',
    views: 1245,
    likes: 89,
    category: 'Design',
    tags: ['Design', 'Creativity', 'AI'],
    color: 'from-blue-500 to-cyan-600',
    featured: true,
  },
  {
    id: '2',
    title: 'Local SEO Strategies for Belgian Businesses',
    excerpt: 'Learn how to optimize your website for local search and attract more customers in your area with these proven strategies.',
    author: 'Isabelle Lambert',
    date: '2024-03-10',
    readTime: '8 min',
    views: 892,
    likes: 45,
    category: 'Marketing',
    tags: ['SEO', 'Marketing', 'Local'],
    color: 'from-emerald-500 to-green-600',
    featured: true,
  },
  {
    id: '3',
    title: 'Building E-commerce That Converts: A Belgian Case Study',
    excerpt: 'How we helped a Brussels boutique increase online sales by 75% with a custom e-commerce solution.',
    author: 'Sophie Martin',
    date: '2024-03-05',
    readTime: '10 min',
    views: 1567,
    likes: 102,
    category: 'Case Study',
    tags: ['E-commerce', 'Case Study', 'Conversion'],
    color: 'from-purple-500 to-pink-600',
    featured: false,
  },
  {
    id: '4',
    title: 'Mobile-First Design: Why It\'s Essential for Belgian Users',
    excerpt: 'With over 60% of web traffic coming from mobile devices in Belgium, learn how to design for mobile-first success.',
    author: 'Alex Dubois',
    date: '2024-02-28',
    readTime: '6 min',
    views: 734,
    likes: 32,
    category: 'Development',
    tags: ['Mobile', 'Development', 'UX'],
    color: 'from-amber-500 to-orange-600',
    featured: false,
  },
  {
    id: '5',
    title: 'Website Maintenance: What You Need to Know',
    excerpt: 'Regular maintenance isn\'t optional. Learn what goes into keeping your website secure, fast, and up-to-date.',
    author: 'Thomas Janssens',
    date: '2024-02-20',
    readTime: '7 min',
    views: 621,
    likes: 28,
    category: 'Maintenance',
    tags: ['Maintenance', 'Security', 'Performance'],
    color: 'from-rose-500 to-red-600',
    featured: false,
  },
  {
    id: '6',
    title: 'The Psychology of Color in Web Design',
    excerpt: 'How color choices influence user behavior and conversions in the Belgian market.',
    author: 'Alex Dubois',
    date: '2024-02-15',
    readTime: '9 min',
    views: 945,
    likes: 56,
    category: 'Design',
    tags: ['Design', 'Psychology', 'Color'],
    color: 'from-indigo-500 to-violet-600',
    featured: false,
  },
]

const categories = ['All', 'Design', 'Marketing', 'Case Study', 'Development', 'Maintenance']
const tags = ['All', 'Design', 'SEO', 'E-commerce', 'Mobile', 'UX', 'Security', 'Psychology']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTag, setSelectedTag] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = blogPosts.filter(post => {
    if (selectedCategory !== 'All' && post.category !== selectedCategory) return false
    if (selectedTag !== 'All' && !post.tags.includes(selectedTag)) return false
    if (searchQuery && !post.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const featuredPosts = blogPosts.filter(post => post.featured)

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
                Insights & Expertise
              </span>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                <TypewriterText 
                  text="MadeByHumanz Blog"
                  speed={60}
                  className="block"
                />
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
                Practical insights, case studies, and expert advice to help your Belgian business thrive online.
              </p>
            </motion.div>
          </div>
        </div>
        
        {/* Animated background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute top-1/3 left-1/3 h-96 w-96 rounded-full bg-primary-100 opacity-10 blur-3xl"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Featured Articles
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <InteractiveCard key={post.id} intensity={20} scale={1.02}>
                  <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
                    <div className={`h-48 bg-gradient-to-br ${post.color} relative overflow-hidden`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BookOpen className="h-16 w-16 text-white opacity-80" />
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-x-1 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                          <TrendingUp className="h-3 w-3" />
                          Featured
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <div className="flex items-center gap-x-4 text-sm text-gray-500 mb-4">
                        <span className="flex items-center gap-x-1">
                          <Calendar className="h-4 w-4" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-x-1">
                          <Clock className="h-4 w-4" />
                          {post.readTime} read
                        </span>
                        <span className="flex items-center gap-x-1">
                          <User className="h-4 w-4" />
                          {post.author}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-x-4">
                          <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                            {post.category}
                          </span>
                          <div className="flex items-center gap-x-2 text-gray-500">
                            <Eye className="h-4 w-4" />
                            <span>{post.views}</span>
                            <Heart className="h-4 w-4 ml-2" />
                            <span>{post.likes}</span>
                          </div>
                        </div>
                        
                        <button className="text-primary-600 font-semibold hover:text-primary-500">
                          Read article →
                        </button>
                      </div>
                    </div>
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filters & Search */}
      <section className="py-8 sticky top-20 z-40 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-gray-100 rounded-full px-4 py-2 text-sm font-semibold text-gray-700"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 5).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3 py-1 rounded-full text-sm font-semibold transition-all ${
                      selectedTag === tag
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <InteractiveCard key={post.id} intensity={15}>
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow h-full">
                  <div className={`h-40 bg-gradient-to-br ${post.color} relative`}>
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-x-1 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-semibold px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-x-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-x-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{post.author}</span>
                      </div>
                      
                      <div className="flex items-center gap-x-4 text-gray-500">
                        <div className="flex items-center gap-x-1">
                          <Eye className="h-3 w-3" />
                          <span className="text-xs">{post.views}</span>
                        </div>
                        <div className="flex items-center gap-x-1">
                          <Heart className="h-3 w-3" />
                          <span className="text-xs">{post.likes}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex flex-wrap gap-2">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </InteractiveCard>
            ))}
          </div>
          
          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600">Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <InteractiveCard intensity={20}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 lg:p-16 text-white text-center">
              <h2 className="text-4xl font-bold mb-6">
                Stay Updated
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                Get the latest insights on web design, marketing, and growing your Belgian business online.
              </p>
              
              <div className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100">
                    Subscribe
                  </button>
                </div>
                <p className="text-sm text-gray-400 mt-4">
                  No spam. Unsubscribe anytime.
                </p>
              </div>
            </div>
          </InteractiveCard>
        </div>
      </section>

      <Footer />
    </main>
  )
}