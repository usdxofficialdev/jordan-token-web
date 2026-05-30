import '../styles/globals.css'
import { createWeb3Modal, defaultConfig } from '@web3modal/ethers/react'
import { ethers } from 'ethers'

const projectId = 'f523ce22bed6a9a2acc600cadd1473c5'

const mainnet = {
  chainId: 1,
  name: 'Ethereum',
  currency: 'ETH',
  explorerUrl: 'https://etherscan.io',
  rpcUrl: 'https://cloudflare-eth.com'
}

const bsc = {
  chainId: 56,
  name: 'Binance Smart Chain',
  currency: 'BNB',
  explorerUrl: 'https://bscscan.com',
  rpcUrl: 'https://bsc-dataseed.binance.org'
}

const metadata = {
  name: 'USDX Exchange',
  description: 'Next Generation Trading Platform',
  url: 'https://usdx-exchange.vercel.app',
  icons: ['https://usdx-exchange.vercel.app/logo.png']
}

createWeb3Modal({
  ethersConfig: defaultConfig({ metadata }),
  chains: [mainnet, bsc],
  projectId,
  enableAnalytics: false
})

export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />
}