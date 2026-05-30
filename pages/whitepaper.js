import React from 'react'
import Link from 'next/link'

const Whitepaper = () => {
  const sections = [
    { title: 'Executive Summary', icon: '📋' },
    { title: 'Introduction', icon: '🎯' },
    { title: 'Problem Statement', icon: '⚠️' },
    { title: 'Our Solution', icon: '💡' },
    { title: 'Technology', icon: '⚙️' },
    { title: 'Tokenomics', icon: '📊' },
    { title: 'Roadmap', icon: '🛣️' },
    { title: 'Security', icon: '🔒' }
  ]

  const content = {
    executive: 'USDX is a next-generation decentralized exchange platform built on Ethereum and Binance Smart Chain. Our mission is to democratize trading and provide users with complete control over their assets.',
    problem: 'Current centralized exchanges suffer from high fees, security risks, and lack of transparency. Users must trust third parties with their private keys and funds.',
    solution: 'USDX leverages smart contracts and decentralized liquidity pools to enable peer-to-peer trading with minimal fees, complete transparency, and user custody.'
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0e27] to-black text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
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
            <Link href="/governance" className="hover:text-cyan-400 transition">Governance</Link>
            <Link href="/whitepaper" className="text-cyan-400">Whitepaper</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-violet-600 bg-clip-text text-transparent">USDX Whitepaper</h1>
          <p className="text-xl text-gray-400">Technical documentation and strategic vision</p>
          <button className="mt-6 px-8 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-lg font-bold hover:scale-105 transition">
            📥 Download PDF
          </button>
        </div>

        {/* TOC */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {sections.map((sec, idx) => (
            <div key={idx} className="border border-cyan-500/20 rounded-lg p-4 hover:border-cyan-400 transition cursor-pointer group flex items-center gap-4">
              <span className="text-2xl">{sec.icon}</span>
              <span className="font-bold group-hover:text-cyan-400 transition">{sec.title}</span>
            </div>
          ))}
        </div>

        {/* Content Sections */}
        <div className="space-y-12">
          {/* Executive Summary */}
          <section className="border border-white/10 rounded-2xl p-8 bg-white/5 backdrop-blur-xl">
            <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
              <span>📋</span> Executive Summary
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              {content.executive}
            </p>
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 mt-4">
              <p className="text-cyan-300 font-semibold">Key Highlights:</p>
              <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1">
                <li>Decentralized trading on multiple blockchains</li>
                <li>Sub-1% trading fees with instant settlement</li>
                <li>Community-governed protocol (DAO)</li>
                <li>Advanced security with multiple audits</li>
              </ul>
            </div>
          </section>

          {/* Problem Statement */}
          <section className="border border-white/10 rounded-2xl p-8 bg-white/5 backdrop-blur-xl">
            <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
              <span>⚠️</span> Problem Statement
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              {content.problem}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {[
                { title: 'High Fees', value: '0.5-2%' },
                { title: 'Security Risk', value: 'Custodial' },
                { title: 'Downtime', value: 'Frequent' }
              ].map((item, idx) => (
                <div key={idx} className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-center">
                  <p className="text-red-400 font-bold">{item.title}</p>
                  <p className="text-2xl font-black text-red-300 mt-2">{item.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Our Solution */}
          <section className="border border-white/10 rounded-2xl p-8 bg-white/5 backdrop-blur-xl">
            <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
              <span>💡</span> Our Solution
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              {content.solution}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {[
                { title: 'Low Fees', value: '0.05%' },
                { title: 'Self-Custody', value: 'Non-Custodial' },
                { title: '99.9% Uptime', value: 'Reliable' }
              ].map((item, idx) => (
                <div key={idx} className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 text-center">
                  <p className="text-green-400 font-bold">{item.title}</p>
                  <p className="text-2xl font-black text-green-300 mt-2">{item.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technology */}
          <section className="border border-white/10 rounded-2xl p-8 bg-white/5 backdrop-blur-xl">
            <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
              <span>⚙️</span> Technology Stack
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { tech: 'Smart Contracts', desc: 'Solidity on EVM chains' },
                { tech: 'AMM Protocol', desc: 'Automated Market Maker' },
                { tech: 'Liquidity Pools', desc: 'Multi-token pairs' },
                { tech: 'Flash Loans', desc: 'Uncollateralized borrowing' }
              ].map((item, idx) => (
                <div key={idx} className="border border-violet-500/20 rounded-lg p-4 hover:border-violet-400 transition">
                  <h3 className="font-black text-lg text-violet-400 mb-2">{item.tech}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Roadmap */}
          <section className="border border-white/10 rounded-2xl p-8 bg-white/5 backdrop-blur-xl">
            <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
              <span>🛣️</span> Development Roadmap
            </h2>
            <div className="space-y-4">
              {[
                { q: 'Q2 2024', items: ['Launch Beta', 'Initial Community', 'Testnet'] },
                { q: 'Q3 2024', items: ['Mainnet Launch', 'Liquidity Mining', 'First Governance'] },
                { q: 'Q4 2024', items: ['Mobile App', 'Advanced Features', 'Partnerships'] },
                { q: 'Q1 2025', items: ['Cross-chain Bridge', 'NFT Support', 'API Release'] }
              ].map((phase, idx) => (
                <div key={idx} className="border border-blue-500/20 rounded-lg p-4 hover:border-blue-400 transition">
                  <h3 className="font-black text-lg text-blue-400 mb-2">{phase.q}</h3>
                  <ul className="list-disc list-inside text-gray-400 space-y-1">
                    {phase.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Whitepaper