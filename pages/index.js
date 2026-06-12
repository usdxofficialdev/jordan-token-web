import React, { useState, useEffect, useRef } from 'react';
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
  const [showContractModal, setShowContractModal] = useState(false);
  const [contractAddress, setContractAddress] = useState('');
  const [swapLoading, setSwapLoading] = useState(false);
  const [prices, setPrices] = useState({ BNB: 600, USDT: 1, USDC: 1, USDX: 0.0096 });
  const mouseRef = useRef(null);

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

  const calculateSwapAmount = (amount, from, to) => {
    if (!amount) return '';
    const fromPrice = prices[from];
    const toPrice = prices[to];
    const result = (amount * fromPrice) / toPrice;
    return result.toFixed(6);
  };

  useEffect(() => {
    if (fromAmount) {
      const calculated = calculateSwapAmount(fromAmount, fromToken, toToken);
      setToAmount(calculated);
    }
  }, [fromAmount, fromToken, toToken]);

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
    const temp = fromAmount;
    setFromAmount(toAmount);
    setToAmount(temp);
  };

  const handleSwap = async () => {
    if (!wallet) {
      alert('Please connect wallet first!');
      return;
    }
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      alert('Enter valid amount!');
      return;
    }
    if (parseFloat(fromAmount) > parseFloat(balance)) {
      alert('Insufficient balance!');
      return;
    }
    
    setSwapLoading(true);
    setTimeout(() => {
      alert(`✅ Swap Successful!\n${fromAmount} ${fromToken} → ${toAmount} ${toToken}`);
      setFromAmount('');
      setToAmount('');
      setSwapLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Ultra Advanced Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-600/5 via-transparent to-violet-600/5" />
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
        <div 
          ref={mouseRef}
          className="absolute w-72 h-72 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 rounded-full blur-3xl pointer-events-none"
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
            transform: 'translate(-50%, -50%)',
            transition: 'all 0.1s ease-out'
          }}
        />
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-xl border-cyan-500/30' 
          : 'bg-black/50 backdrop-blur-lg border-white/10'
      }`}>
        <div className="max-w-full mx-auto px-3 md:px-8 h-[70px] md:h-[80px] flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3 group">
            <div className="w-9 md:w-11 h-9 md:h-11 bg-gradient-to-br from-cyan-400 via-cyan-500 to-violet-600 rounded-lg md:rounded-full flex items-center justify-center font-black text-lg md:text-xl group-hover:scale-110 transition shadow-lg shadow-cyan-500/50">
              U
            </div>
            <h1 className="text-base md:text-lg font-black tracking-widest bg-gradient-to-r from-cyan-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent drop-shadow-lg">
              USDX
            </h1>
          </div>

          <div className="hidden lg:flex items-center gap-6 md:gap-8">
            {[
              ['Trade', '#trade'],
              ['Tokenomics', '/tokenomics'],
              ['Governance', '/governance'],
              ['Whitepaper', '/whitepaper'],
              ['Staking & Rewards', 'https://dead-token-exchange.vercel.app']
            ].map(([name, link]) => (
              <a
                key={name}
                href={link}
                target={link.startsWith('http') ? '_blank' : undefined}
                rel={link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-gray-300 hover:text-cyan-300 transition font-bold text-sm hover:drop-shadow-lg"
              >
                {name}
              </a>
            ))}
          </div>

          <button
            onClick={openWallet}
            className="px-3 md:px-6 h-10 md:h-[50px] text-xs md:text-base rounded-xl md:rounded-2xl font-black bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 transition shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105"
          >
            {wallet ? `${wallet.slice(0, 5)}...${wallet.slice(-3)}` : 'Connect'}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-full mx-auto px-3 md:px-8 pt-4 md:pt-8 pb-20 md:pb-24">
        {/* Hero Section - Mobile First */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.65fr_0.55fr] gap-4 md:gap-8 items-start mb-8 md:mb-16">
          {/* Chart Section */}
          <div className="border border-cyan-500/30 rounded-2xl md:rounded-[35px] bg-gradient-to-br from-cyan-500/15 to-violet-500/10 backdrop-blur-xl p-4 md:p-6 min-h-[350px] md:min-h-[760px] flex flex-col hover:border-cyan-400 transition shadow-2xl hover:shadow-cyan-500/20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 md:gap-0 mb-4 md:mb-6">
              <h2 className="text-base md:text-lg font-black tracking-wider text-cyan-300">USDX / BNB</h2>
              <div className="flex items-center gap-2 md:gap-4 text-xs md:text-sm flex-wrap">
                <span className="text-green-400 font-black animate-pulse">📈 +12.45%</span>
                <span className="text-gray-400">MCAP $2.4M</span>
                <span className="text-gray-400">VOL $428K</span>
              </div>
            </div>
            <div className="h-[300px] md:h-[640px] rounded-xl md:rounded-[18px] overflow-hidden border border-cyan-500/20 shadow-xl">
              <iframe
                src="https://s.tradingview.com/widgetembed/?symbol=BINANCE:BNBUSDT&interval=15&theme=dark&style=1"
                width="100%"
                height="100%"
                frameBorder="0"
                className="rounded-xl"
              ></iframe>
            </div>
          </div>

          {/* Swap Card - Ultra Advanced */}
          <div className="border border-cyan-500/40 rounded-2xl md:rounded-[22px] bg-gradient-to-br from-black/70 via-violet-900/20 to-black/70 backdrop-blur-2xl p-4 md:p-6 shadow-2xl hover:border-cyan-300 transition lg:sticky lg:top-[90px]">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 md:mb-8">
              <div>
                <h2 className="text-lg md:text-xl font-black tracking-widest bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">SWAP</h2>
                <p className="text-[10px] md:text-xs text-gray-400 mt-1">Instant Exchange</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setShowContractModal(true)}
                  className="p-2 md:p-3 rounded-lg bg-violet-500/20 border border-violet-500/50 hover:border-violet-400 transition hover:bg-violet-500/30"
                  title="Add Contract"
                >
                  📋
                </button>
                <button className="p-2 md:p-3 rounded-lg bg-cyan-500/20 border border-cyan-500/50 hover:border-cyan-400 transition hover:bg-cyan-500/30">
                  ⚙️
                </button>
              </div>
            </div>

            {/* From Token */}
            <div className="bg-black/60 border border-cyan-500/30 rounded-xl md:rounded-[16px] p-3 md:p-4 mb-1 md:mb-2 hover:border-cyan-400 transition">
              <div className="flex justify-between text-[10px] md:text-xs text-cyan-400/70 uppercase tracking-widest mb-2 md:mb-3 font-bold">
                <span>From</span>
                <span>Balance: {wallet ? balance : '0'} {fromToken}</span>
              </div>
              <div className="flex items-center justify-between gap-2 md:gap-3">
                <input
                  type="number"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  placeholder="0.0"
                  className="bg-transparent outline-none text-2xl md:text-3xl font-black tracking-tight w-full text-cyan-300 placeholder-gray-600"
                />
                <select
                  value={fromToken}
                  onChange={(e) => setFromToken(e.target.value)}
                  className="bg-cyan-500/20 border border-cyan-500/40 rounded-lg md:rounded-[14px] px-2 md:px-3 py-2 min-w-[70px] md:min-w-[95px] outline-none text-xs md:text-sm font-bold text-cyan-300 hover:border-cyan-400 transition"
                >
                  <option>BNB</option>
                  <option>USDT</option>
                  <option>USDC</option>
                  <option>USDX</option>
                </select>
              </div>
              <p className="text-[9px] md:text-[10px] text-gray-500 mt-2">≈ ${(fromAmount * prices[fromToken]).toFixed(2)}</p>
            </div>

            {/* Switch Button */}
            <div className="flex justify-center -my-2 md:-my-3 relative z-20 mb-1 md:mb-2">
              <button
                onClick={switchTokens}
                className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-gradient-to-r from-cyan-500/40 to-violet-500/40 border border-cyan-400/50 text-lg md:text-xl backdrop-blur-md hover:scale-110 transition hover:from-cyan-500/60 hover:to-violet-500/60 shadow-lg hover:shadow-cyan-500/50 font-bold"
              >
                ⇅
              </button>
            </div>

            {/* To Token */}
            <div className="bg-black/60 border border-violet-500/30 rounded-xl md:rounded-[16px] p-3 md:p-4 mb-4 md:mb-6 hover:border-violet-400 transition">
              <div className="flex justify-between text-[10px] md:text-xs text-violet-400/70 uppercase tracking-widest mb-2 md:mb-3 font-bold">
                <span>To</span>
                <span>Estimated Output</span>
              </div>
              <div className="flex items-center justify-between gap-2 md:gap-3">
                <input
                  type="number"
                  value={toAmount}
                  readOnly
                  placeholder="0.0"
                  className="bg-transparent outline-none text-2xl md:text-3xl font-black tracking-tight w-full text-violet-300 placeholder-gray-600"
                />
                <select
                  value={toToken}
                  onChange={(e) => setToToken(e.target.value)}
                  className="bg-violet-500/20 border border-violet-500/40 rounded-lg md:rounded-[14px] px-2 md:px-3 py-2 min-w-[70px] md:min-w-[95px] outline-none text-xs md:text-sm font-bold text-violet-300 hover:border-violet-400 transition"
                >
                  <option>USDX</option>
                  <option>USDT</option>
                  <option>USDC</option>
                  <option>BNB</option>
                </select>
              </div>
              <p className="text-[9px] md:text-[10px] text-gray-500 mt-2">≈ ${(toAmount * prices[toToken]).toFixed(2)}</p>
            </div>

            {/* Swap Stats */}
            <div className="grid grid-cols-2 gap-2 mb-4 text-[10px] md:text-xs">
              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-2 md:p-3">
                <p className="text-gray-400">Rate</p>
                <p className="font-bold text-cyan-300">1 {fromToken} = {(prices[fromToken]/prices[toToken]).toFixed(4)} {toToken}</p>
              </div>
              <div className="bg-violet-500/10 border border-violet-500/20 rounded-lg p-2 md:p-3">
                <p className="text-gray-400">Fee</p>
                <p className="font-bold text-violet-300">0.25%</p>
              </div>
            </div>

            {/* Main Swap Button */}
            <button
              onClick={handleSwap}
              disabled={swapLoading || !fromAmount}
              className="w-full h-12 md:h-[52px] rounded-xl md:rounded-[16px] bg-gradient-to-r from-cyan-500 via-cyan-400 to-violet-600 hover:from-cyan-400 hover:via-cyan-300 hover:to-violet-500 disabled:opacity-50 transition text-xs md:text-sm font-black tracking-widest shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 disabled:hover:scale-100"
            >
              {swapLoading ? '⏳ Processing...' : wallet ? '🚀 Execute Swap' : '🔌 Connect Wallet'}
            </button>

            {/* Open Positions */}
            <div className="mt-4 md:mt-6 border border-cyan-500/30 rounded-lg md:rounded-[18px] bg-black/40 backdrop-blur-lg p-3 md:p-5 hover:border-cyan-400 transition">
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <h3 className="text-xs md:text-sm font-black tracking-widest text-cyan-300 flex items-center gap-2">
                  <span className="text-lg md:text-xl">📊</span> Open Positions
                </h3>
                <span className="text-green-400 text-[9px] md:text-xs font-black animate-pulse flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>Live
                </span>
              </div>
              <div className="space-y-2">
                <div className="border border-green-500/20 rounded-lg p-2 md:p-3 bg-green-500/5 hover:border-green-400 transition cursor-pointer">
                  <div className="flex justify-between mb-1">
                    <span className="text-[9px] md:text-xs font-black text-green-400 flex items-center gap-1"><span>✓</span> BUY USDX</span>
                    <span className="text-green-400 text-[9px] md:text-xs font-black">+12.45%</span>
                  </div>
                  <div className="flex justify-between text-[8px] md:text-[10px] text-gray-400">
                    <span>Entry: 0.0084</span>
                    <span>Size: 250 USD</span>
                  </div>
                </div>
                <div className="border border-red-500/20 rounded-lg p-2 md:p-3 bg-red-500/5 hover:border-red-400 transition cursor-pointer">
                  <div className="flex justify-between mb-1">
                    <span className="text-[9px] md:text-xs font-black text-red-400 flex items-center gap-1"><span>✕</span> SELL BNB</span>
                    <span className="text-red-400 text-[9px] md:text-xs font-black">-2.14%</span>
                  </div>
                  <div className="flex justify-between text-[8px] md:text-[10px] text-gray-400">
                    <span>Entry: 602</span>
                    <span>Size: 120 USD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-6 mt-8 md:mt-16">
          {[
            { title: 'Trade', link: '#trade', icon: '💱', desc: 'Swap instantly' },
            { title: 'Tokenomics', link: '/tokenomics', icon: '📊', desc: 'Distribution' },
            { title: 'Governance', link: '/governance', icon: '🗳️', desc: 'Vote' },
            { title: 'Whitepaper', link: '/whitepaper', icon: '📄', desc: 'Docs' },
            { title: 'Network', link: 'https://dead-token-exchange.vercel.app', icon: '🌐', desc: 'Rewards' }
          ].map(({ title, link, icon, desc }) => (
            <a key={title} href={link} target={link.startsWith('http') ? '_blank' : undefined} rel={link.startsWith('http') ? 'noopener noreferrer' : undefined}>
              <div className="border border-cyan-500/30 rounded-xl md:rounded-[30px] bg-gradient-to-br from-black/60 to-violet-900/20 backdrop-blur-lg p-4 md:p-6 hover:border-cyan-300 transition group cursor-pointer shadow-lg hover:shadow-cyan-500/30 transform hover:scale-105">
                <div className="text-3xl md:text-4xl mb-3 group-hover:scale-125 transition">{icon}</div>
                <h3 className="text-base md:text-lg font-black tracking-wider text-cyan-300 mb-2 group-hover:text-cyan-200 transition">{title}</h3>
                <p className="text-gray-400 mb-4 text-xs md:text-sm">{desc}</p>
                <span className="text-violet-400 font-black text-sm group-hover:text-cyan-300 transition flex items-center gap-1">Explore <span>→</span></span>
              </div>
            </a>
          ))}
        </section>
      </main>

      {/* Contract Modal */}
      {showContractModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="border border-cyan-500/50 rounded-2xl bg-gradient-to-br from-black/90 to-violet-900/30 backdrop-blur-xl p-6 max-w-md w-full shadow-2xl">
            <h2 className="text-xl font-black text-cyan-300 mb-4">📋 Contract Address</h2>
            <p className="text-gray-400 text-sm mb-4">Paste your USDX smart contract address (optional)</p>
            <input
              type="text"
              value={contractAddress}
              onChange={(e) => setContractAddress(e.target.value)}
              placeholder="0x..."
              className="w-full bg-black/50 border border-cyan-500/30 rounded-lg p-3 text-cyan-300 placeholder-gray-600 mb-4 outline-none text-xs focus:border-cyan-400 transition"
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (contractAddress) {
                    alert('✅ Contract added: ' + contractAddress);
                  }
                  setShowContractModal(false);
                }}
                className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-black font-black py-2 rounded-lg transition"
              >
                Save
              </button>
              <button
                onClick={() => setShowContractModal(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-black py-2 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/80 backdrop-blur-xl mt-16 relative z-10">
        <div className="max-w-full mx-auto px-3 md:px-8 py-8 md:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-6 md:mb-8 text-sm md:text-base">
            <div>
              <div className="flex items-center gap-2 mb-3 md:mb-4">
                <div className="w-7 md:w-8 h-7 md:h-8 bg-gradient-to-br from-cyan-400 to-violet-600 rounded-lg flex items-center justify-center font-black text-sm md:text-base">U</div>
                <span className="text-base md:text-lg font-black bg-gradient-to-r from-cyan-400 to-violet-600 bg-clip-text text-transparent">USDX</span>
              </div>
              <p className="text-gray-400 text-xs md:text-sm">Next-gen trading</p>
            </div>
            <div>
              <h4 className="font-black mb-2 md:mb-4 text-cyan-300">Product</h4>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition">Exchange</a></li>
                <li><a href="/tokenomics" className="hover:text-cyan-400 transition">Tokenomics</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black mb-2 md:mb-4 text-violet-300">Community</h4>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-gray-400">
                <li><a href="#" className="hover:text-cyan-400 transition">Discord</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition">Twitter</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black mb-2 md:mb-4 text-pink-300">Network</h4>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-gray-400">
                <li><a href="/whitepaper" className="hover:text-cyan-400 transition">Whitepaper</a></li>
                <li><a href="https://dead-token-exchange.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">USDX Network</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 md:pt-8 text-center text-gray-400 text-xs md:text-sm">
            <p>© 2024 USDX Exchange. Built for the decentralized future. 🚀</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;