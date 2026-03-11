'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus, Edit, Trash2, Eye, Calendar, User, 
  BarChart, FileText, Settings, LogOut, 
  CheckCircle, XCircle, TrendingUp 
} from 'lucide-react'
import Navigation from '@/components/Navigation'

// Mock data for admin dashboard
const posts = [
  { id: '1', title: 'The Human Touch: Why Hand-Crafted Websites Still Matter', status: 'Published', views: 1245, likes: 89, date: '2024-03-15' },
  { id: '2', title: 'Local SEO Strategies for Belgian Businesses', status: 'Published', views: 892, likes: 45, date: '2024-03-10' },
  { id: '3', title: 'Building E-commerce That Converts', status: 'Draft', views: 0, likes: 0, date: '2024-03-05' },
  { id: '4', title: 'Mobile-First Design Essentials', status: 'Published', views: 734, likes: 32, date: '2024-02-28' },
  { id: '5', title: 'Website Maintenance Guide', status: 'Scheduled', views: 0, likes: 0, date: '2024-03-20' },
]

const stats = [
  { label: 'Total Posts', value: '24', change: '+12%', icon: FileText, color: 'blue' },
  { label: 'Total Views', value: '45.2K', change: '+24%', icon: Eye, color: 'green' },
  { label: 'Total Likes', value: '2.1K', change: '+18%', icon: TrendingUp, color: 'purple' },
  { label: 'Engagement Rate', value: '4.7%', change: '+3%', icon: BarChart, color: 'amber' },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('posts')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: isSidebarOpen ? 0 : -300 }}
          className="fixed lg:relative h-screen bg-white border-r border-gray-200 w-64 lg:w-72 z-40"
        >
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-8">
              Admin Dashboard
            </h2>
            
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('posts')}
                className={`w-full flex items-center gap-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'posts' 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <FileText className="h-5 w-5" />
                Posts
              </button>
              
              <button
                onClick={() => setActiveTab('analytics')}
                className={`w-full flex items-center gap-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'analytics' 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <BarChart className="h-5 w-5" />
                Analytics
              </button>
              
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === 'settings' 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Settings className="h-5 w-5" />
                Settings
              </button>
            </nav>
            
            <div className="mt-12 pt-8 border-t border-gray-200">
              <button className="w-full flex items-center gap-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg">
                <LogOut className="h-5 w-5" />
                Logout
              </button>
            </div>
          </div>
        </motion.aside>

        {/* Main Content */}
        <div className="flex-1 p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {activeTab === 'posts' && 'Blog Posts'}
                {activeTab === 'analytics' && 'Analytics'}
                {activeTab === 'settings' && 'Settings'}
              </h1>
              <p className="text-gray-600">
                Manage your content and track performance
              </p>
            </div>
            
            <div className="flex items-center gap-x-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
              >
                ☰
              </button>
              
              {activeTab === 'posts' && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-500"
                >
                  <Plus className="h-5 w-5" />
                  New Post
                </motion.button>
              )}
            </div>
          </div>

          {/* Stats Cards */}
          {activeTab === 'posts' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className={`h-8 w-8 text-${stat.color}-500`} />
                    <span className="text-sm font-semibold text-green-600">
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Posts Table */}
          {activeTab === 'posts' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl shadow overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Title</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Views</th>
                      <th className="px6 py-4 text-left text-sm font-semibold text-gray-900">Likes</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {posts.map((post) => (
                      <tr key={post.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{post.title}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-x-1 px-3 py-1 rounded-full text-xs font-semibold ${
                            post.status === 'Published' 
                              ? 'bg-green-100 text-green-800'
                              : post.status === 'Draft'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {post.status === 'Published' && <CheckCircle className="h-3 w-3" />}
                            {post.status === 'Draft' && <XCircle className="h-3 w-3" />}
                            {post.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-x-2">
                            <Eye className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-900">{post.views}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{post.likes}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-x-2 text-sm text-gray-500">
                            <Calendar className="h-4 w-4" />
                            {post.date}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-x-2">
                            <button className="p-2 text-gray-600 hover:text-primary-600">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="p-2 text-gray-600 hover:text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Analytics Dashboard */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Traffic Overview</h3>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">Chart would go here</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Posts</h3>
                  <div className="space-y-4">
                    {posts.slice(0, 3).map((post) => (
                      <div key={post.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium text-gray-900">{post.title}</div>
                          <div className="text-sm text-gray-500">{post.views} views</div>
                        </div>
                        <div className="text-primary-600 font-semibold">
                          {Math.round((post.likes / post.views) * 100)}% engagement
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Blog Settings</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Blog Title
                  </label>
                  <input
                    type="text"
                    defaultValue="MadeByHumanz Blog"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Blog Description
                  </label>
                  <textarea
                    rows={3}
                    defaultValue="Practical insights, case studies, and expert advice to help your Belgian business thrive online."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Posts Per Page
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                    <option>6</option>
                    <option>9</option>
                    <option>12</option>
                    <option>15</option>
                  </select>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                    Reset
                  </button>
                  <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}