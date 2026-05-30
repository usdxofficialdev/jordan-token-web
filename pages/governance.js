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
      description: 'Proposal to increase LM rewards from 5% to 7% APY'
    },
    {
      id: 2,
      title: 'Launch USDX/ETH Trading Pair',
      status: 'Passed',
      votes: { yes: 89, no: 11 },
      daysLeft: 0,
      description: 'Add official USDX/ETH pair on major DEXs'
    },
    {
      id: 3,
      title: 'Community Treasury Allocation',
      status: 'Active',
      votes: { yes: 62, no: 38 },
      daysLeft: 5,
      description: 'Allocate $500K for community development projects'
    }
  ]

  const govStructure = [
    { role: 'Token Holders', power: 'Voting Rights', icon: '🗳️' },
    { role: 'DAO Members', power: 'Proposal Creation', icon: '📝' },
    { role: 'Core Team', power: 'Execution', icon: '⚙️' },
    { role: 'Community', power: 'Discussion & Feedback', icon: '💬' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0e27] to-black text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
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
            <Link href="/tokenomics" className="hover:text-cyan-400 transition">Tokenomics</Link>
            <Link href="/governance" className="text-cyan-400">Governance</Link>
            <Link href="/whitepaper" className="hover:text-cyan-400 transition">Whitepaper</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-violet-400 via-pink-500 to-red-600 bg-clip-text text-transparent">DAO Governance</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Community-driven decision making. Your vote, your voice, your future.</p>
        </div>

        {/* Governance Structure */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {govStructure.map((item, idx) => (
            <div key={idx} className="border border-violet-500/20 rounded-2xl p-6 bg-white/5 backdrop-blur-xl text-center hover:border-violet-400 transition">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="font-black text-lg mb-2">{item.role}</h3>
              <p className="text-gray-400 text-sm">{item.power}</p>
            </div>
          ))}
        </div>

        {/* Active Proposals */}
        <div className="mb-16">
          <h2 className="text-4xl font-black mb-8">Active Proposals</h2>
          <div className="space-y-4">
            {proposals.map((proposal, idx) => (
              <div
                key={idx}
                onClick={() => setActiveProposal(idx)}
                className="border border-white/10 rounded-xl p-6 hover:border-cyan-400 transition cursor-pointer group bg-white/5 backdrop-blur-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-black mb-2 group-hover:text-cyan-400 transition">{proposal.title}</h3>
                    <p className="text-gray-400 text-sm">{proposal.description}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      proposal.status === 'Active'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {proposal.status}
                    </span>
                    {proposal.daysLeft > 0 && (
                      <p className="text-cyan-400 font-bold mt-2">{proposal.daysLeft} days left</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm mb-2">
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

        {/* Voting Guidelines */}
        <div className="border border-violet-500/30 rounded-2xl p-8 bg-gradient-to-br from-violet-500/10 to-pink-500/10">
          <h2 className="text-3xl font-black mb-6">How to Vote</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '1', title: 'Hold USDX', desc: 'Hold minimum 1000 USDX tokens' },
              { step: '2', title: 'Visit DAO Portal', desc: 'Connect wallet to governance portal' },
              { step: '3', title: 'Cast Your Vote', desc: 'Vote on active proposals' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 flex items-center justify-center font-black text-xl">{item.step}</div>
                <h3 className="font-black text-lg">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Governance