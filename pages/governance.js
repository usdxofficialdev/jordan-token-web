import React, { useState } from 'react'
import Link from 'next/link'

const Governance = () => {
  const [activeProposal, setActiveProposal] = useState(0)

  const proposals = [
    {
      id: 1,
      title: 'Increase Liquidity Mining Rewards',
      status: 'Active',
      votes: { yes: 75, no: 25 },
      daysLeft: 3,
      description: 'Increase LM rewards from 5% to 7% APY'
    },
    {
      id: 2,
      title: 'Launch USDX/ETH Trading Pair',
      status: 'Passed',
      votes: { yes: 89, no: 11 },
      daysLeft: 0,
      description: 'Add USDX/ETH on major DEXs'
    },
    {
      id: 3,
      title: 'Community Treasury Allocation',
      status: 'Active',
      votes: { yes: 62, no: 38 },
      daysLeft: 5,
      description: 'Allocate $500K for community projects'
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-violet-500/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/15 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-2xl">
        <div className="max-w-full mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-violet-600 rounded-lg flex items-center justify-center font-black group-hover:scale-110 transition">U</div>
              <span className="text-lg font-black bg-gradient-to-r from-cyan-400 to-violet-600 bg-clip-text text-transparent">USDX</span>
            </div>
          </Link>
          <nav className="hidden md:flex gap-8 text-sm font-bold">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <Link href="/tokenomics" className="hover:text-cyan-400 transition">Tokenomics</Link>
            <Link href="/governance" className="text-cyan-400">Governance</Link>
            <Link href="/whitepaper" className="hover:text-cyan-400 transition">Whitepaper</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Hero */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-4 md:mb-6 bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">🗳️ DAO Governance</h1>
          <p className="text-lg md:text-xl text-gray-400">Your vote, your voice, your future</p>
        </div>

        {/* Governance Structure */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-12 md:mb-16">
          {[
            { title: 'Token Holders', power: 'Voting', icon: '🗳️' },
            { title: 'DAO Members', power: 'Proposals', icon: '📋' },
            { title: 'Core Team', power: 'Execution', icon: '⚙️' },
            { title: 'Community', power: 'Discussion', icon: '💬' }
          ].map((item, idx) => (
            <div key={idx} className="border border-violet-500/30 rounded-lg md:rounded-2xl p-4 md:p-6 bg-black/50 hover:border-violet-400 transition text-center">
              <div className="text-3xl md:text-4xl mb-3">{item.icon}</div>
              <h3 className="font-black text-base md:text-lg mb-1">{item.title}</h3>
              <p className="text-gray-400 text-xs md:text-sm">{item.power}</p>
            </div>
          ))}
        </div>

        {/* Active Proposals */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-black mb-6 md:mb-8">📊 Active Proposals</h2>
          <div className="space-y-3 md:space-y-4">
            {proposals.map((proposal, idx) => (
              <div
                key={idx}
                className="border border-white/10 rounded-lg md:rounded-xl p-4 md:p-6 hover:border-cyan-400 transition bg-black/50 cursor-pointer group"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-0 mb-3 md:mb-4">
                  <div className="flex-1">
                    <h3 className="text-base md:text-xl font-black mb-1 md:mb-2 group-hover:text-cyan-400 transition">{proposal.title}</h3>
                    <p className="text-gray-400 text-xs md:text-sm">{proposal.description}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs md:text-sm font-bold ${
                      proposal.status === 'Active'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {proposal.status}
                    </span>
                    {proposal.daysLeft > 0 && (
                      <p className="text-cyan-400 font-bold mt-2 text-sm">{proposal.daysLeft}d left</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs md:text-sm mb-2">
                    <span className="text-green-400">Yes: {proposal.votes.yes}%</span>
                    <span className="text-red-400">No: {proposal.votes.no}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-400 to-green-500"
                      style={{ width: `${proposal.votes.yes}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Voting Guide */}
        <div className="border border-violet-500/30 rounded-lg md:rounded-2xl p-6 md:p-8 bg-gradient-to-br from-violet-500/10 to-pink-500/10">
          <h2 className="text-2xl md:text-3xl font-black mb-6 md:mb-8">How to Vote</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {[
              { step: '1️⃣', title: 'Hold USDX', desc: '1000+ tokens required' },
              { step: '2️⃣', title: 'Connect Wallet', desc: 'Link to DAO portal' },
              { step: '3️⃣', title: 'Vote', desc: 'Cast your vote on proposals' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-3 text-center md:text-left">
                <div className="text-3xl md:text-4xl">{item.step}</div>
                <h3 className="font-bold text-base md:text-lg">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Governance