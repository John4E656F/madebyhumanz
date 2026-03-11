import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from 'lucide-react'
import Link from 'next/link'

const footerLinks = {
  Services: [
    { name: 'Website Design', href: '/services/website-design' },
    { name: 'E-commerce', href: '/services/ecommerce' },
    { name: 'SEO & Marketing', href: '/services/seo' },
    { name: 'Mobile Apps', href: '/services/mobile-apps' },
    { name: 'Website Maintenance', href: '/services/maintenance' },
    { name: 'Business Automation', href: '/services/automation' },
  ],
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
  ],
  Resources: [
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Web Design Guide', href: '/guides/web-design' },
    { name: 'SEO Checklist', href: '/guides/seo-checklist' },
    { name: 'Pricing Calculator', href: '/tools/pricing-calculator' },
    { name: 'Free Audit', href: '/tools/free-audit' },
    { name: 'Support Center', href: '/support' },
  ],
  Industries: [
    { name: 'Restaurants & Cafés', href: '/industries/restaurants' },
    { name: 'Medical Practices', href: '/industries/medical' },
    { name: 'Retail Stores', href: '/industries/retail' },
    { name: 'Professional Services', href: '/industries/professional' },
    { name: 'Real Estate', href: '/industries/real-estate' },
    { name: 'Fitness & Wellness', href: '/industries/fitness' },
  ],
}

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/madebyhumanz', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com/madebyhumanz', label: 'Instagram' },
  { icon: Linkedin, href: 'https://linkedin.com/company/madebyhumanz', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/madebyhumanz', label: 'Twitter' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <Link href="/" className="inline-block mb-6">
              <span className="text-3xl font-bold">
                MadeBy<span className="text-primary-400">Humanz</span>
              </span>
            </Link>
            
            <p className="text-gray-400 text-lg max-w-md mb-8">
              We help local Belgian businesses thrive online with beautiful, functional websites and digital solutions.
            </p>
            
            <div className="flex items-center gap-x-4 mb-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-x-3 text-gray-400">
                <MapPin className="h-5 w-5 flex-shrink-0" />
                <span>Brussels, Belgium</span>
              </div>
              <div className="flex items-center gap-x-3 text-gray-400">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+32123456789" className="hover:text-white">
                  +32 123 45 67 89
                </a>
              </div>
              <div className="flex items-center gap-x-3 text-gray-400">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:hello@madebyhumanz.be" className="hover:text-white">
                  hello@madebyhumanz.be
                </a>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-bold text-lg mb-4">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} MadeByHumanz. All rights reserved.
            </div>
            
            <div className="flex flex-wrap gap-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white">
                Cookie Policy
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-white">
                Sitemap
              </Link>
            </div>
            
            <div className="flex items-center gap-x-4">
              <div className="text-sm text-gray-400">
                Languages:
              </div>
              <div className="flex gap-x-2">
                <button className="px-3 py-1 rounded-full bg-gray-800 text-sm hover:bg-gray-700">
                  English
                </button>
                <button className="px-3 py-1 rounded-full bg-gray-800 text-sm hover:bg-gray-700">
                  Nederlands
                </button>
                <button className="px-3 py-1 rounded-full bg-gray-800 text-sm hover:bg-gray-700">
                  Français
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-gray-950 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <div>
              MadeByHumanz is a registered Belgian company. VAT: BE 1234.567.890
            </div>
            <div className="flex items-center gap-x-6">
              <span>Trusted by 50+ businesses across Belgium</span>
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-gray-950 bg-gray-700"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}