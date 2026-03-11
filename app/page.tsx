export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            MadeByHumanz
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Web agency for local businesses in Belgium
          </p>
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Project Setup Complete
            </h2>
            <p className="text-gray-600 mb-6">
              Your MadeByHumanz web agency project has been initialized with:
            </p>
            <ul className="text-left space-y-3 text-gray-700 mb-8">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                Next.js 14 + TypeScript + Tailwind CSS
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                MongoDB + Backblaze B2 integration
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                Complete business documentation
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                Market research & financial planning
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                Private GitHub repository
              </li>
            </ul>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-medium text-gray-800 mb-3">Next Steps:</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Set up MongoDB Atlas database</li>
                <li>Configure Backblaze B2 storage</li>
                <li>Update environment variables</li>
                <li>Start building your agency website</li>
                <li>Begin local business outreach</li>
              </ol>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-bold text-lg mb-2">Business Plan</h3>
              <p className="text-gray-600 text-sm">
                Complete strategy for launching and growing your agency
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-bold text-lg mb-2">Market Research</h3>
              <p className="text-gray-600 text-sm">
                Analysis of Belgian local business market and competitors
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-bold text-lg mb-2">Financial Plan</h3>
              <p className="text-gray-600 text-sm">
                Revenue projections, expenses, and profitability analysis
              </p>
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>MadeByHumanz © 2026 • Private Repository</p>
          <p className="mt-2">Target: Local businesses in Belgium (barbershops, dentists, restaurants, retail)</p>
        </div>
      </footer>
    </div>
  )
}