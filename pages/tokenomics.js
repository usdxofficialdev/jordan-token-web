import React, { useState } from 'react'
import Link from 'next/link'

const Tokenomics = () => {
  const [activeTab, setActiveTab] = useState('distribution')

  const tokenData = {
    totalSupply: '1,000,000,000',
    circulatingSupply: '250,000,000',
    marketCap: '$2,400,000',
    pricePerToken: '$0.0096'
  }

  const distribution = [
    { name: 'Community & Rewards', percentage: 35, color: 'from-cyan-400 to-blue-500', amount: '350M USDX' },
    { name: 'Development Fund', percentage: 25, color: 'from-violet-500 to-purple-600', amount: '250M USDX' },
    { name: 'Marketing & Growth', percentage: 20, color: 'from-pink-500 to-rose-600', amount: '200M USDX' },
    { name: 'Team & Advisors', percentage: 15, color: 'from-orange-400 to-red-500', amount: '150M USDX' },
    { name: 'Liquidity Pool', percentage: 5, color: 'from-green-400 to-emerald-500', amount: '50M USDX' }
  ]

  const vesting = [
    { phase: 'Phase 1', duration: '6 Months', unlocked: '15%', description: 'Initial Launch' },
    { phase: 'Phase 2', duration: 'Months 7-18', unlocked: '40%', description: 'Gradual Release' },
    { phase: 'Phase 3', duration: 'Months 19-36', unlocked: '35%', description: 'Full Unlock' },
    { phase: 'Phase 4', duration: 'Months 37+', unlocked: '10%', description: 'Perpetual Rewards' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0e27] to-black text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/50 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-violet-600 rounded-lg flex items-center justify-center font-black text-lg group-hover:scale-110 transition">U</div>
              <span className="text-xl font-black tracking-wider bg-gradient-to-r from-cyan-400 to-violet-600 bg-clip-text text-transparent">USDX</span>
            </div>
          </Link>
          <nav className="flex gap-8 text-sm font-bold">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <Link href="/tokenomics" className="text-cyan-400">Tokenomics</Link>
            <Link href="/governance" className="hover:text-cyan-400 transition">Governance</Link>
            <Link href="/whitepaper" className="hover:text-cyan-400 transition">Whitepaper</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 bg-clip-text text-transparent">USDX Tokenomics</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Sustainable token economics designed for long-term growth and community empowerment</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {[
            { label: 'Total Supply', value: tokenData.totalSupply, icon: '📊' },
            { label: 'Circulating', value: tokenData.circulatingSupply, icon: '💰' },
            { label: 'Market Cap', value: tokenData.marketCap, icon: '📈' },
            { label: 'Price', value: tokenData.pricePerToken, icon: '💹' }
          ].map((stat, idx) => (
            <div key={idx} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition duration-500" />
              <div className="relative border border-cyan-500/20 rounded-2xl p-6 bg-white/5 backdrop-blur-xl group-hover:border-cyan-400 transition">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                <p className="text-2xl font-black text-cyan-400">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-12 border-b border-white/10 pb-4">
          {['distribution', 'vesting', 'utility'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 font-bold rounded-lg transition ${
                activeTab === tab
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'distribution' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Pie Chart Visual */}
              <div className="flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <div className="absolute inset-0 rounded-full border-[20px] border-transparent"
                    style={{
                      borderTopColor: '#06b6d4',
                      borderRightColor: '#06b6d4',
                      borderBottomColor: '#a855f7',
                      borderLeftColor: '#a855f7'
                    }}
                  />
                </div>
              </div>
              {/* Distribution List */}
              <div className="space-y-4">
                {distribution.map((item, idx) => (
                  <div key={idx} className="border border-white/10 rounded-xl p-4 hover:border-cyan-400 transition">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <span className="text-cyan-400 font-black">{item.amount}</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${item.color}`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <p className="text-sm text-gray-400 mt-1">{item.percentage}% of Total Supply</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'vesting' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-black mb-8">Token Vesting Schedule</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {vesting.map((phase, idx) => (
                <div key={idx} className="border border-cyan-500/30 rounded-xl p-6 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 hover:border-cyan-400 transition">
                  <h3 className="text-xl font-black text-cyan-400 mb-2">{phase.phase}</h3>
                  <p className="text-sm text-gray-400 mb-4">{phase.duration}</p>
                  <div className="space-y-2">
                    <p className="text-lg font-black text-green-400">{phase.unlocked}</p>
                    <p className="text-xs text-gray-500">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'utility' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-black mb-8">Token Utility</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Trading Fees', desc: 'Reduced trading fees for USDX holders', icon: '💳' },
                { title: 'Governance', desc: 'Vote on protocol upgrades and changes', icon: '🗳️' },
                { title: 'Staking Rewards', desc: 'Earn passive income by staking USDX', icon: '🎁' },
                { title: 'Liquidity Mining', desc: 'Provide liquidity and earn rewards', icon: '💧' }
              ].map((util, idx) => (
                <div key={idx} className="border border-violet-500/30 rounded-xl p-6 bg-gradient-to-br from-violet-500/10 to-pink-500/10">
                  <div className="text-4xl mb-3">{util.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{util.title}</h3>
                  <p className="text-gray-400">{util.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default Tokenomics