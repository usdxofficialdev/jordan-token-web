import React, { useState } from 'react'
import Link from 'next/link'

const Tokenomics = () => {
  const [activeTab, setActiveTab] = useState('distribution')
  const [isMobile, setIsMobile] = useState(false)

  React.useEffect(() => {
    setIsMobile(window.innerWidth < 768)
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const tokenData = [
    { label: 'Total Supply', value: '1B USDX', icon: '📊', color: 'from-cyan-500 to-blue-600' },
    { label: 'Circulating', value: '250M', icon: '💰', color: 'from-violet-500 to-purple-600' },
    { label: 'Market Cap', value: '$2.4M', icon: '💹', color: 'from-pink-500 to-rose-600' },
    { label: 'Price', value: '$0.0096', icon: '💲', color: 'from-orange-500 to-red-600' }
  ]

  const distribution = [
    { name: 'Community', percentage: 35, color: 'from-cyan-400 to-blue-500', amount: '350M' },
    { name: 'Development', percentage: 25, color: 'from-violet-500 to-purple-600', amount: '250M' },
    { name: 'Marketing', percentage: 20, color: 'from-pink-500 to-rose-600', amount: '200M' },
    { name: 'Team', percentage: 15, color: 'from-orange-400 to-red-500', amount: '150M' },
    { name: 'Liquidity', percentage: 5, color: 'from-green-400 to-emerald-500', amount: '50M' }
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/15 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-2xl">
        <div className="max-w-full mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-violet-600 rounded-lg flex items-center justify-center font-black group-hover:scale-110 transition shadow-lg shadow-cyan-500/50">U</div>
              <span className="text-lg font-black tracking-wider bg-gradient-to-r from-cyan-400 to-violet-600 bg-clip-text text-transparent">USDX</span>
            </div>
          </Link>
          <nav className="hidden md:flex gap-8 text-sm font-bold">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <Link href="/tokenomics" className="text-cyan-400">Tokenomics</Link>
            <Link href="/governance" className="hover:text-cyan-400 transition">Governance</Link>
            <Link href="/whitepaper" className="hover:text-cyan-400 transition">Whitepaper</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Hero */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-4 md:mb-6 bg-gradient-to-r from-cyan-400 to-violet-600 bg-clip-text text-transparent">📊 Tokenomics</h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">Sustainable economics for long-term growth</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-12 md:mb-16">
          {tokenData.map((stat, idx) => (
            <div key={idx} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition" />
              <div className="relative border border-cyan-500/30 rounded-2xl p-4 md:p-6 bg-black/50 backdrop-blur-lg group-hover:border-cyan-400 transition shadow-lg">
                <div className="text-3xl md:text-4xl mb-2">{stat.icon}</div>
                <p className="text-gray-400 text-xs md:text-sm mb-2">{stat.label}</p>
                <p className="text-xl md:text-2xl font-black text-cyan-400">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 md:gap-4 mb-8 overflow-x-auto pb-2">
          {['distribution', 'vesting', 'utility'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 md:px-6 py-2 font-bold rounded-lg transition whitespace-nowrap text-sm md:text-base ${
                activeTab === tab
                  ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-400'
                  : 'text-gray-400 hover:text-white border border-white/20'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'distribution' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              <div className="flex items-center justify-center">
                <div className="w-64 h-64 relative">
                  {distribution.map((item, idx) => {
                    const angle = (idx / distribution.length) * 360
                    const radius = 120
                    const x = radius * Math.cos((angle * Math.PI) / 180)
                    const y = radius * Math.sin((angle * Math.PI) / 180)
                    return (
                      <div
                        key={idx}
                        className="absolute w-12 h-12 flex items-center justify-center rounded-full font-bold text-xs transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r border border-white/20"
                        style={{
                          left: `${50 + (x / radius) * 40}%`,
                          top: `${50 + (y / radius) * 40}%`,
                          backgroundImage: `linear-gradient(to right, rgb(34, 211, 238), rgb(139, 92, 246))`,
                        }}
                      >
                        {item.percentage}%
                      </div>
                    )
                  })}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-black border border-cyan-500/30 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-2xl font-black text-cyan-400">1B</p>
                        <p className="text-xs text-gray-400">Total</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {distribution.map((item, idx) => (
                  <div key={idx} className="border border-white/10 rounded-lg p-4 hover:border-cyan-400 transition bg-black/50">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold">{item.name}</h3>
                      <span className="text-cyan-400 font-black text-lg">{item.amount}</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${item.color}`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{item.percentage}% of Total</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'vesting' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { phase: 'Phase 1', duration: '6 Mo', unlock: '15%', desc: 'Launch' },
              { phase: 'Phase 2', duration: '7-18 Mo', unlock: '40%', desc: 'Release' },
              { phase: 'Phase 3', duration: '19-36 Mo', unlock: '35%', desc: 'Unlock' },
              { phase: 'Phase 4', duration: '37+ Mo', unlock: '10%', desc: 'Rewards' }
            ].map((p, idx) => (
              <div key={idx} className="border border-cyan-500/30 rounded-lg p-4 md:p-6 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 hover:border-cyan-400 transition">
                <h3 className="text-lg md:text-xl font-black text-cyan-400 mb-2">{p.phase}</h3>
                <p className="text-xs md:text-sm text-gray-400 mb-4">{p.duration}</p>
                <p className="text-2xl md:text-3xl font-black text-green-400">{p.unlock}</p>
                <p className="text-xs text-gray-500 mt-2">{p.desc}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'utility' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {[
              { title: '💳 Trading', desc: 'Reduced fees for holders' },
              { title: '🗳️ Governance', desc: 'Vote on protocol upgrades' },
              { title: '💎 Staking', desc: 'Earn passive rewards' },
              { title: '🌊 Liquidity', desc: 'LP rewards & incentives' }
            ].map((util, idx) => (
              <div key={idx} className="border border-violet-500/30 rounded-lg p-4 md:p-6 bg-gradient-to-br from-violet-500/10 to-pink-500/10 hover:border-violet-400 transition">
                <div className="text-3xl md:text-4xl mb-3">{util.title.split(' ')[0]}</div>
                <h3 className="text-lg font-bold mb-2">{util.title.split(' ')[1]}</h3>
                <p className="text-gray-400 text-sm">{util.desc}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Tokenomics