import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useWeb3Modal } from '@web3modal/ethers/react';
import { ethers } from 'ethers';

const Home = () => {
  const { open } = useWeb3Modal();
  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState('0');
  const [fromToken, setFromToken] = useState('BNB');
  const [toToken, setToToken] = useState('USDX');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const openWallet = async () => {
    try {
      await open();
      if (!window.ethereum) return;
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send('eth_requestAccounts', []);
      const account = accounts[0];
      setWallet(account);
      const balanceWei = await provider.getBalance(account);
      const balanceEth = ethers.formatEther(balanceWei);
      setBalance(parseFloat(balanceEth).toFixed(4));
    } catch (err) {
      console.log(err);
    }
  };

  const switchTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse" />
        <div 
          className="absolute w-64 h-64 bg-pink-500/10 rounded-full blur-2xl pointer-events-none"
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
            transform: 'translate(-50%, -50%)'
          }}
        />
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 z-50 border-b border-white/10 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-2xl' : 'bg-transparent'
      }`}>
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 h-[80px] flex items-center justify-between">
          <div className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-gradient-to-br from-cyan-400 to-violet-600 rounded-full flex items-center justify-center font-black text-xl group-hover:scale-110 transition">U</div>
            <h1 className="text-lg font-black tracking-[2px] bg-gradient-to-r from-cyan-400 to-violet-600 bg-clip-text text-transparent">USDX</h1>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {[
              ['Trade', '#trade'],
              ['Tokenomics', '/tokenomics'],
              ['Governance', '/governance'],
              ['Whitepaper', '/whitepaper']
            ].map(([name, link]) => (
              <Link
                key={name}
                href={link}
                className="text-gray-300 hover:text-cyan-400 transition font-semibold"
              >
                {name}
              </Link>
            ))}
          </div>

          <button
            onClick={openWallet}
            className="bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 transition px-6 h-[50px] rounded-2xl font-black shadow-lg hover:shadow-cyan-500/50"
          >
            {wallet ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}` : 'Connect Wallet'}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-4 md:px-8 pt-6 pb-24 relative z-10">
        {/* Hero Section */}
        <section className="grid xl:grid-cols-[1.65fr_0.55fr] gap-8 items-start mb-16">
          {/* Chart Section */}
          <div className="border border-cyan-500/20 rounded-[35px] bg-gradient-to-br from-cyan-500/10 to-violet-500/10 backdrop-blur-xl p-6 min-h-[760px] flex flex-col hover:border-cyan-400 transition shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-black tracking-[2px] text-cyan-400">USDX / BNB</h2>
              <div className="flex items-center gap-4">
                <span className="text-green-400 font-black text-sm animate-pulse">+12.45%</span>
                <span className="text-[11px] text-gray-400">MCAP $2.4M</span>
                <span className="text-[11px] text-gray-400">VOL $428K</span>
              </div>
            </div>
            <div className="h-[640px] rounded-[18px] overflow-hidden border border-cyan-500/20 shadow-[0_0_30px_rgba(34,211,238,0.1)]">
              <iframe
                src="https://s.tradingview.com/widgetembed/?symbol=BINANCE:BNBUSDT&interval=15&theme=dark&style=1"
                width="100%"
                height="100%"
                frameBorder="0"
              ></iframe>
            </div>
          </div>

          {/* Swap Card */}
          <div className="border border-cyan-500/30 rounded-[22px] bg-gradient-to-br from-black/50 to-violet-900/20 backdrop-blur-2xl p-6 max-w-[520px] mx-auto shadow-2xl sticky top-[95px] hover:border-cyan-400 transition">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-lg font-black tracking-[2px] bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">SWAP</h2>
              <button className="text-2xl hover:scale-110 transition">⚙️</button>
            </div>

            {/* From Token */}
            <div className="bg-black/40 border border-cyan-500/20 rounded-[16px] p-4 mb-2 hover:border-cyan-400 transition">
              <div className="flex justify-between text-[11px] text-cyan-400/70 uppercase tracking-[2px] mb-3 font-bold">
                <span>From</span>
                <span>Balance: {wallet ? balance : '0'}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <input
                  type="number"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  placeholder="0.0"
                  className="bg-transparent outline-none text-3xl font-black tracking-tight w-full text-cyan-300"
                />
                <select
                  value={fromToken}
                  onChange={(e) => setFromToken(e.target.value)}
                  className="bg-cyan-500/10 border border-cyan-500/30 rounded-[14px] px-3 py-2 min-w-[95px] outline-none text-sm font-bold hover:border-cyan-400 transition"
                >
                  <option>BNB</option>
                  <option>USDT</option>
                  <option>USDC</option>
                  <option>USDX</option>
                </select>
              </div>
            </div>

            {/* Switch Button */}
            <div className="flex justify-center -my-3 relative z-20 mb-2">
              <button
                onClick={switchTokens}
                className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500/30 to-violet-500/30 border border-cyan-400/40 text-lg backdrop-blur-md hover:scale-110 transition hover:from-cyan-500/50 hover:to-violet-500/50 shadow-lg"
              >
                ⇅
              </button>
            </div>

            {/* To Token */}
            <div className="bg-black/40 border border-cyan-500/20 rounded-[16px] p-4 mb-4 hover:border-cyan-400 transition">
              <div className="flex justify-between text-[11px] text-cyan-400/70 uppercase tracking-[2px] mb-3 font-bold">
                <span>To</span>
                <span>Estimated</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <input
                  type="number"
                  value={toAmount}
                  onChange={(e) => setToAmount(e.target.value)}
                  placeholder="0.0"
                  className="bg-transparent outline-none text-3xl font-black tracking-tight w-full text-violet-300"
                />
                <select
                  value={toToken}
                  onChange={(e) => setToToken(e.target.value)}
                  className="bg-violet-500/10 border border-violet-500/30 rounded-[14px] px-3 py-2 min-w-[95px] outline-none text-sm font-bold hover:border-violet-400 transition"
                >
                  <option>USDX</option>
                  <option>USDT</option>
                  <option>USDC</option>
                  <option>BNB</option>
                </select>
              </div>
            </div>

            <button
              onClick={openWallet}
              className="w-full h-[52px] rounded-[16px] bg-gradient-to-r from-cyan-500 to-violet-600 text-black hover:from-cyan-400 hover:to-violet-500 transition text-sm font-black tracking-[2px] shadow-lg hover:shadow-cyan-500/50"
            >
              {wallet ? '🚀 Start TRADE' : 'Connect Wallet'}
            </button>

            {/* Open Positions */}
            <div className="mt-6 border border-cyan-500/20 rounded-[18px] bg-black/30 p-5 hover:border-cyan-400 transition">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-black tracking-[2px] text-cyan-400">📊 OPEN POSITIONS</h3>
                <span className="text-green-400 text-xs font-black animate-pulse">● Live</span>
              </div>
              <div className="space-y-3">
                <div className="border border-cyan-500/10 rounded-[12px] p-3 bg-black/50 hover:border-cyan-400 transition">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-black text-green-400">✓ BUY USDX</span>
                    <span className="text-green-400 text-xs font-black">+12.45%</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>Entry: 0.0084</span>
                    <span>Size: 250 USD</span>
                  </div>
                </div>
                <div className="border border-cyan-500/10 rounded-[12px] p-3 bg-black/50 hover:border-cyan-400 transition">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-black text-red-400">✗ SELL BNB</span>
                    <span className="text-red-400 text-xs font-black">-2.14%</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>Entry: 602</span>
                    <span>Size: 120 USD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="grid md:grid-cols-5 gap-6 mt-12">
          {[
            { title: 'Trade', link: '#trade', icon: '💱', desc: 'Swap tokens instantly' },
            { title: 'Tokenomics', link: '/tokenomics', icon: '📊', desc: 'Token distribution' },
            { title: 'Governance', link: '/governance', icon: '🗳️', desc: 'Community voting' },
            { title: 'Whitepaper', link: '/whitepaper', icon: '📄', desc: 'Technical docs' },
            { title: 'Community', link: '#', icon: '👥', desc: 'Join us now' }
          ].map(({ title, link, icon, desc }) => (
            <Link key={title} href={link}>
              <div className="border border-cyan-500/20 rounded-[30px] bg-gradient-to-br from-black/50 to-violet-900/20 p-6 hover:border-cyan-400 transition group cursor-pointer shadow-lg hover:shadow-cyan-500/30">
                <div className="text-4xl mb-3 group-hover:scale-110 transition">{icon}</div>
                <h3 className="text-lg font-black tracking-[2px] text-cyan-400 mb-2 group-hover:text-cyan-300 transition">{title}</h3>
                <p className="text-gray-400 mb-4 text-sm">{desc}</p>
                <span className="text-violet-400 font-black group-hover:text-cyan-400 transition">Explore →</span>
              </div>
            </Link>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/50 backdrop-blur-xl mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-violet-600 rounded-lg flex items-center justify-center font-black">U</div>
                <span className="text-lg font-black bg-gradient-to-r from-cyan-400 to-violet-600 bg-clip-text text-transparent">USDX</span>
              </div>
              <p className="text-gray-400 text-sm">The future of decentralized trading</p>
            </div>
            <div>
              <h4 className="font-black mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-cyan-400 transition">Exchange</Link></li>
                <li><Link href="/tokenomics" className="hover:text-cyan-400 transition">Tokenomics</Link></li>
                <li><Link href="#" className="hover:text-cyan-400 transition">API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-cyan-400 transition">Discord</Link></li>
                <li><Link href="#" className="hover:text-cyan-400 transition">Twitter</Link></li>
                <li><Link href="#" className="hover:text-cyan-400 transition">Telegram</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/whitepaper" className="hover:text-cyan-400 transition">Whitepaper</Link></li>
                <li><Link href="#" className="hover:text-cyan-400 transition">Privacy</Link></li>
                <li><Link href="#" className="hover:text-cyan-400 transition">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 USDX Exchange. Built for the future. 🚀</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;