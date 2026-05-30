import React, { useState } from 'react'
import Link from 'next/link'

const Whitepaper = () => {
  const [downloadReady, setDownloadReady] = useState(false)

  const handleDownloadPDF = () => {
    const pdfContent = `
    USDX WHITEPAPER v1.0
    ========================================
    
    EXECUTIVE SUMMARY
    USDX is a decentralized exchange protocol built on Ethereum and BSC.
    Key Features:
    - Sub-1% Trading Fees
    - Non-Custodial
    - Community Governed
    - Advanced Security
    
    1. INTRODUCTION
    The cryptocurrency market has grown exponentially, yet centralized exchanges
    remain the primary trading venue. This centralization creates counterparty risk
    and limits accessibility.
    
    2. PROBLEM STATEMENT
    Current Issues:
    - High Trading Fees: 0.5-2%
    - Security Risks: Custodial Model
    - Limited Transparency
    - Geographic Restrictions
    
    3. OUR SOLUTION
    USDX Protocol provides:
    - AMM-based Trading: Instant swaps
    - Smart Contracts: Transparent & Audited
    - Liquidity Pools: Community-provided
    - DAO Governance: Community Decisions
    
    4. TECHNOLOGY
    - Smart Contracts: Solidity
    - Network: Ethereum + BSC
    - Standard: ERC-20 Compatible
    - Security: Multi-sig & Audited
    
    5. TOKENOMICS
    Total Supply: 1,000,000,000 USDX
    - Community: 35% (350M)
    - Development: 25% (250M)
    - Marketing: 20% (200M)
    - Team: 15% (150M)
    - Liquidity: 5% (50M)
    
    6. ROADMAP
    Q2 2024: Beta Launch
    Q3 2024: Mainnet + Governance
    Q4 2024: Mobile App
    Q1 2025: Cross-chain Bridge
    
    7. SECURITY
    - Smart Contract Audits: Pending
    - Bug Bounty Program: Active
    - Multi-signature Wallets: Implemented
    - Risk Management: Comprehensive
    
    8. CONCLUSION
    USDX represents the future of decentralized trading. Join our community
    and shape the future of DeFi.
    
    For more information: https://usdx-exchange.vercel.app
    Twitter: @USDXExchange
    Discord: discord.gg/usdx
    ========================================
    `
    
    const element = document.createElement('a')
    const file = new Blob([pdfContent], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = 'USDX-Whitepaper-v1.0.txt'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const sections = [
    { title: 'Executive Summary', icon: '📋', color: 'cyan' },
    { title: 'Introduction', icon: '👋', color: 'blue' },
    { title: 'Problem', icon: '⚠️', color: 'red' },
    { title: 'Solution', icon: '💡', color: 'yellow' },
    { title: 'Technology', icon: '⚙️', color: 'purple' },
    { title: 'Tokenomics', icon: '💰', color: 'green' },
    { title: 'Roadmap', icon: '🗺️', color: 'pink' },
    { title: 'Security', icon: '🔐', color: 'indigo' }
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-violet-500/15 rounded-full blur-3xl animate-pulse" />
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
            <Link href="/governance" className="hover:text-cyan-400 transition">Governance</Link>
            <Link href="/whitepaper" className="text-cyan-400">Whitepaper</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Hero */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-4 md:mb-6 bg-gradient-to-r from-cyan-400 to-violet-600 bg-clip-text text-transparent">📄 USDX Whitepaper</h1>
          <p className="text-lg md:text-xl text-gray-400 mb-6 md:mb-8">Complete technical documentation & vision</p>
          <button
            onClick={handleDownloadPDF}
            className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-lg md:rounded-xl font-bold hover:from-cyan-400 hover:to-violet-500 transition transform hover:scale-105 text-sm md:text-base shadow-lg"
          >
            📥 Download Whitepaper (PDF)
          </button>
        </div>

        {/* Table of Contents */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-black mb-6">📑 Table of Contents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {sections.map((sec, idx) => (
              <div
                key={idx}
                className="border border-cyan-500/30 rounded-lg md:rounded-xl p-4 hover:border-cyan-400 transition cursor-pointer group bg-black/50 flex items-center gap-3 md:gap-4"
              >
                <span className="text-2xl md:text-3xl">{sec.icon}</span>
                <span className="font-bold text-sm md:text-base group-hover:text-cyan-300 transition">{sec.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-6 md:space-y-12">
          {/* Executive Summary */}
          <section className="border border-white/10 rounded-lg md:rounded-2xl p-6 md:p-8 bg-black/50 backdrop-blur-lg">
            <h2 className="text-2xl md:text-3xl font-black mb-4 flex items-center gap-3">
              <span>📋</span> Executive Summary
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4 text-sm md:text-base">
              USDX is a decentralized exchange protocol enabling peer-to-peer trading with minimal fees, complete transparency, and user custody. Built on Ethereum and Binance Smart Chain, USDX empowers users with true financial sovereignty.
            </p>
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 mt-4 text-sm md:text-base">
              <p className="text-cyan-300 font-bold mb-3">✨ Key Highlights:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 text-sm">
                <li>Sub-1% Trading Fees</li>
                <li>Non-Custodial Model</li>
                <li>DAO Governance</li>
                <li>Multi-chain Support</li>
                <li>Advanced Security</li>
              </ul>
            </div>
          </section>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="border border-red-500/30 rounded-lg md:rounded-2xl p-6 md:p-8 bg-red-500/5 backdrop-blur-lg">
              <h2 className="text-xl md:text-2xl font-black mb-4 flex items-center gap-3">
                <span>⚠️</span> Problem
              </h2>
              <ul className="space-y-3 text-sm md:text-base">
                <li className="text-gray-300"><strong className="text-red-400">High Fees:</strong> 0.5-2% per trade</li>
                <li className="text-gray-300"><strong className="text-red-400">Security Risk:</strong> Centralized custody</li>
                <li className="text-gray-300"><strong className="text-red-400">No Transparency:</strong> Closed systems</li>
                <li className="text-gray-300"><strong className="text-red-400">Limited Access:</strong> Geo-restrictions</li>
              </ul>
            </section>

            <section className="border border-green-500/30 rounded-lg md:rounded-2xl p-6 md:p-8 bg-green-500/5 backdrop-blur-lg">
              <h2 className="text-xl md:text-2xl font-black mb-4 flex items-center gap-3">
                <span>💡</span> Solution
              </h2>
              <ul className="space-y-3 text-sm md:text-base">
                <li className="text-gray-300"><strong className="text-green-400">Low Fees:</strong> &lt;0.25%</li>
                <li className="text-gray-300"><strong className="text-green-400">Self-Custody:</strong> Non-custodial</li>
                <li className="text-gray-300"><strong className="text-green-400">Full Transparency:</strong> On-chain</li>
                <li className="text-gray-300"><strong className="text-green-400">Global Access:</strong> No restrictions</li>
              </ul>
            </section>
          </div>

          {/* Technology */}
          <section className="border border-purple-500/30 rounded-lg md:rounded-2xl p-6 md:p-8 bg-purple-500/5 backdrop-blur-lg">
            <h2 className="text-2xl md:text-3xl font-black mb-6 flex items-center gap-3">
              <span>⚙️</span> Technology Stack
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm md:text-base">
              {[
                { tech: 'Smart Contracts', desc: 'Solidity + Vyper' },
                { tech: 'Blockchain', desc: 'Ethereum & BSC' },
                { tech: 'AMM Model', desc: 'Automated Market Maker' },
                { tech: 'Security', desc: 'Multi-audit + Bug Bounty' }
              ].map((item, idx) => (
                <div key={idx} className="border border-purple-500/20 rounded-lg p-4 bg-purple-500/10">
                  <h4 className="font-black text-purple-300 mb-2">{item.tech}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Roadmap */}
          <section className="border border-blue-500/30 rounded-lg md:rounded-2xl p-6 md:p-8 bg-blue-500/5 backdrop-blur-lg">
            <h2 className="text-2xl md:text-3xl font-black mb-6 flex items-center gap-3">
              <span>🗺️</span> Development Roadmap
            </h2>
            <div className="space-y-4 text-sm md:text-base">
              {[
                { q: 'Q2 2024', items: ['Beta Launch', 'Testnet', 'Community'] },
                { q: 'Q3 2024', items: ['Mainnet', 'Governance', 'Liquidity Mining'] },
                { q: 'Q4 2024', items: ['Mobile App', 'Advanced Orders', 'Partnerships'] },
                { q: 'Q1 2025', items: ['Cross-chain', 'NFT Support', 'API Release'] }
              ].map((phase, idx) => (
                <div key={idx} className="border border-blue-500/20 rounded-lg p-4 bg-blue-500/10">
                  <h4 className="font-black text-blue-300 mb-2 text-base md:text-lg">{phase.q}</h4>
                  <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
                    {phase.items.map((item, i) => <li key={i}>{item}</li>)}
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