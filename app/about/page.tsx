'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, Heart, Target, Zap, Sparkles, Award, 
  Coffee, Handshake, Globe, Building, Rocket, Star 
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import InteractiveCard from '@/components/ui/InteractiveCard'
import TypewriterText from '@/components/ui/TypewriterText'
import ParallaxSection from '@/components/ui/ParallaxSection'

const team = [
  {
    name: 'Alex Dubois',
    role: 'Creative Director',
    bio: 'Former art director at Ogilvy Brussels. Believes great design should tell a story and evoke emotion.',
    expertise: ['UI/UX Design', 'Brand Strategy', 'Art Direction'],
    funFact: 'Collects vintage Belgian comic books',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    name: 'Sophie Martin',
    role: 'Lead Developer',
    bio: 'Full-stack developer with 10+ years experience. Loves solving complex problems with elegant code.',
    expertise: ['React/Next.js', 'Node.js', 'API Design'],
    funFact: 'Competitive chess player on weekends',
    color: 'from-purple-500 to-pink-600',
  },
  {
    name: 'Thomas Janssens',
    role: 'Project Manager',
    bio: 'Keeps projects on track and clients happy. Background in hospitality means he knows customer service.',
    expertise: ['Agile Methodology', 'Client Relations', 'Budget Management'],
    funFact: 'Makes award-winning craft beer at home',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Isabelle Lambert',
    role: 'Marketing Strategist',
    bio: 'Helps businesses find their voice and reach their audience. Data-driven but creatively minded.',
    expertise: ['SEO/SEM', 'Content Strategy', 'Analytics'],
    funFact: 'Speaks 4 languages fluently',
    color: 'from-emerald-500 to-green-600',
  },
]

const values = [
  {
    icon: Heart,
    title: 'We Care Deeply',
    description: 'About your business, your customers, and getting you real results. This isn\'t just a project to us.',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Target,
    title: 'Goal-Oriented',
    description: 'Every design decision, every line of code serves a purpose. We measure success by your business metrics.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Zap,
    title: 'Fast & Efficient',
    description: 'We move quickly without sacrificing quality. Time is money, and we respect both.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Handshake,
    title: 'Partnership',
    description: 'We work with you, not for you. Your insights + our expertise = amazing results.',
    color: 'bg-emerald-50 text-emerald-600',
  },
]

const timeline = [
  {
    year: '2018',
    title: 'The Beginning',
    description: 'Started as a freelance web designer helping local Brussels businesses go online.',
    milestone: 'First 10 clients',
  },
  {
    year: '2019',
    title: 'Team Growth',
    description: 'Brought on our first developer and project manager to handle growing demand.',
    milestone: 'Team of 3',
  },
  {
    year: '2020',
    title: 'Pandemic Pivot',
    description: 'Helped businesses adapt to online-first world during COVID-19.',
    milestone: '50+ projects',
  },
  {
    year: '2021',
    title: 'Agency Formation',
    description: 'Officially formed MadeByHumanz as a full-service digital agency.',
    milestone: 'Registered company',
  },
  {
    year: '2022',
    title: 'Expansion',
    description: 'Expanded services to include e-commerce, mobile apps, and business automation.',
    milestone: 'New service lines',
  },
  {
    year: '2023',
    title: 'Award Recognition',
    description: 'Received first design awards and expanded team to current size.',
    milestone: 'First awards',
  },
  {
    year: '2024',
    title: 'Today',
    description: 'Helping 50+ Belgian businesses thrive online with beautiful, functional solutions.',
    milestone: 'Current team',
  },
]

export default function AboutPage() {
  const [hoveredTeam, setHoveredTeam] = useState<string | null>(null)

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
                The Humans Behind the Pixels
              </span>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                <TypewriterText 
                  text="MadeByHumanz, For Real"
                  speed={60}
                  className="block"
                />
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
                We're a small team of passionate designers, developers, and strategists 
                who believe technology should serve people, not the other way around.
              </p>
            </motion.div>
          </div>
        </div>
        
        {/* Animated background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute top-1/3 left-1/4 h-64 w-64 rounded-full bg-primary-100 opacity-20 blur-3xl"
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

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  It all started in a small Brussels café in 2018. Our founder, Alex, was helping 
                  the café owner build a simple website to showcase their menu and opening hours.
                </p>
                <p>
                  What began as a freelance project quickly grew as other local businesses saw 
                  the results. A barbershop needed online booking. A dentist wanted a patient portal. 
                  A boutique needed e-commerce.
                </p>
                <p>
                  Today, we're a tight-knit team of specialists who still operate with that 
                  café mentality: personal, passionate, and deeply invested in our clients' success.
                </p>
                <p className="font-semibold text-gray-900">
                  We're not a factory. We're craftspeople. And every project gets our full attention.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <InteractiveCard intensity={20}>
                <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-12 text-white">
                  <div className="text-center">
                    <Coffee className="h-16 w-16 mx-auto mb-6 opacity-80" />
                    <h3 className="text-2xl font-bold mb-4">Still Coffee-Fueled</h3>
                    <p className="opacity-90">
                      We still meet clients in cafés across Belgium. 
                      There's something about good coffee and real conversation 
                      that sparks the best ideas.
                    </p>
                  </div>
                </div>
              </InteractiveCard>
              
              <motion.div
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Belgian team, based in Brussels</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <ParallaxSection speed={0.3} direction="up">
        <section className="py-24 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our Values
              </h2>
              <p className="text-xl text-gray-600">
                These aren't just words on a wall. They're how we work every day.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <InteractiveCard key={index} intensity={10}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${value.color.split(' ')[0]} mb-6`}>
                      <value.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600">
                      {value.description}
                    </p>
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Team Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet the Team
            </h2>
            <p className="text-xl text-gray-600">
              Real people with real expertise, united by a passion for great work.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                onMouseEnter={() => setHoveredTeam(member.name)}
                onMouseLeave={() => setHoveredTeam(null)}
                className="relative"
              >
                <InteractiveCard intensity={15}>
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden group">
                    <div className={`h-48 bg-gradient-to-br ${member.color} relative overflow-hidden`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white text-center">
                          <div className="text-3xl font-bold mb-2">{member.name.split(' ')[0][0]}{member.name.split(' ')[1][0]}</div>
                          <div className="text-lg opacity-90">Team Member</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">
                        {member.name}
                      </h3>
                      <p className="text-primary-600 font-semibold mb-4">
                        {member.role}
                      </p>
                      <p className="text-gray-600 mb-6">
                        {member.bio}
                      </p>
                      
                      <AnimatePresence>
                        {hoveredTeam === member.name && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-6 border-t border-gray-200">
                              <h4 className="font-semibold text-gray-900 mb-2">Expertise</h4>
                              <div className="flex flex-wrap gap-2 mb-4">
                                {member.expertise.map((skill) => (
                                  <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                              <div className="text-sm">
                                <span className="font-semibold text-gray-900">Fun fact:</span>{' '}
                                <span className="text-gray-600">{member.funFact}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      {hoveredTeam !== member.name && (
                        <div className="pt-6 border-t border-gray-200">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">Hover to learn more</span>
                            <Users className="h-4 w-4 text-gray-400" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </InteractiveCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              From a one-person operation to a trusted agency for Belgian businesses.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-500 to-primary-700 hidden lg:block" />
            
            <div className="space-y-12 lg:space-y-0">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col lg:flex-row items-center ${
                    index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary-600 border-4 border-white shadow-lg z-10 hidden lg:block" />
                  
                  {/* Content */}
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <InteractiveCard intensity={10}>
                      <div className="bg-white rounded-2xl shadow-lg p-8">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-2xl font-bold text-primary-600">{item.year}</span>
                          <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                            {item.milestone}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                          {item.title}
                        </h3>
                        <p className="text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    </InteractiveCard>
                  </div>
                  
                  {/* Spacer for even items */}
                  <div className="lg:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <InteractiveCard intensity={20}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 lg:p-16 text-white text-center">
              <div className="max-w-2xl mx-auto">
                <Building className="h-16 w-16 mx-auto mb-6 opacity-80" />
                <h2 className="text-4xl font-bold mb-6">
                  Work With Real Humans
                </h2>
                <p className="text-xl text-gray-300 mb-10">
                  No bots. No templates. No offshore teams. Just passionate professionals 
                  who care about your business as much as you do.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100"
                  >
                    Meet the Team
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10"
                  >
                    Start Your Project
                  </motion.button>
                </div>
              </div>
            </div>
          </InteractiveCard>
        </div>
      </section>

      <Footer />
    </main>
  )
}