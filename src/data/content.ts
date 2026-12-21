import resumeUrl from '../assets/Olubiyi_Elijah_Resume.pdf';

export const PROFILE = {
  alias: 'Web3wizzz',
  realName: 'Olubiyi Elijah',
  role: 'Web3 Developer, DeFi Engineer & Smart Contract Security',
  since: 'Freelancing since 2023',
  intro:
    'I design, build and review on-chain systems, with a focus on secure smart contracts, DeFi applications and the tools that keep them reliable.',
  about:
    'Olubiyi Elijah, known on-chain as Web3wizzz, is a Web2/Web3 developer and smart contract auditor working across protocol engineering and security research. Every line of contract code is an economic promise, so it gets treated like one.',
  email: 'eliasworkspace@gmail.com',
  location: 'Lagos, Nigeria | Remote worldwide',
  github: 'https://github.com/web3wizzz',
  resume: resumeUrl,
  twitter: 'https://x.com/ox_spade',
  linkedin: 'https://www.linkedin.com/in/web3wizzz',
};

/** Short capability list shown down the right edge of the hero. */
export const CAPABILITIES = [
  'Audit smart contracts',
  'Build DeFi protocols',
  'Implement ERC standards',
  'Develop indexers & relayers',
  'Integrate wallets',
];

export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: '$1K+', label: 'TVL reviewed' },
  { value: '5+', label: 'Findings reported' },
  { value: '2+', label: 'Years shipping' },
];

export interface Project {
  id: string;
  title: string;
  kicker: string;
  description: string;
  category: 'Audits' | 'Protocols' | 'Tooling';
  tags: string[];
  ogImage: string;
  github?: string;
  demo?: string;
  report?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'billfold',
    title: 'Billfold',
    kicker: 'Web3 wallet',
    description:
      'A Web3 wallet project for managing and interacting with digital assets.',
    category: 'Protocols',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Solidity', 'Foundry', 'Arc'],
    ogImage:
      'https://opengraph.githubassets.com/2812b8fcbbd80c11bedc44bed3d2ffb2e830510e5b11edd03c01e47f9f15ee5d/web3wizzz/billfold',
    github: 'https://github.com/web3wizzz/billfold',
  },
  {
    id: 'go-evm-lite',
    title: 'Go EVM Lite',
    kicker: 'Ethereum Virtual Machine in Go',
    description:
      'A lightweight EVM built from scratch to explore bytecode execution, 256-bit arithmetic, memory, storage, gas and contract state.',
    category: 'Tooling',
    tags: ['Go', 'EVM', 'Ethereum'],
    ogImage:
      'https://opengraph.githubassets.com/232a574f7d12d12fe0d709d0adc1a5e60e88f794954febad05de54e71ce5123b/web3wizzz/go-evm-lite',
    github: 'https://github.com/web3wizzz/go-evm-lite',
  },
  {
    id: 'dash-escrow-payment',
    title: 'DA$H',
    kicker: 'USDC payments on Arc',
    description:
      'A non-custodial USDC payment app with wallet handles, payment requests, QR payments, escrow orders and scheduled payouts.',
    category: 'Protocols',
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Bun',
      'wagmi v2',
      'Solidity',
      'Foundry',
      'Arc',
    ],
    ogImage:
      'https://opengraph.githubassets.com/60cd03f42521bec2e8252081da3717c32e5ac239b1a67516c29eafd625d239d3/web3wizzz/Dash_Escrow_Payment',
    github: 'https://github.com/web3wizzz/Dash_Escrow_Payment',
    demo: 'https://dash-web3wizzz.vercel.app',
  },
  {
    id: 'flint',
    title: 'Flint',
    kicker: 'Soroban security tooling',
    description:
      'A static security scanner for Soroban smart contracts, with an on-chain audit registry on Stellar testnet and an MCP server for AI agents.',
    category: 'Audits',
    tags: ['Rust', 'Soroban', 'Stellar'],
    ogImage:
      'https://opengraph.githubassets.com/17787600c323a1148b26ec5aa476fc9c92f829879c439d3f1ec09af14afb2df7/web3wizzz/flint',
    github: 'https://github.com/web3wizzz/flint',
  },
  {
    id: 'tank',
    title: 'Tank',
    kicker: 'S3 for Web3',
    description:
      'Decentralized, verifiable file storage with Reed-Solomon redundancy and on-chain proofs.',
    category: 'Tooling',
    tags: ['Go', 'Next.js', 'React', 'TypeScript', 'SQLite', 'Solidity', 'Foundry', 'Anvil'],
    ogImage:
      'https://opengraph.githubassets.com/cc059bad88a70301f445ad52026b501c60a0c9bad1ba97729b1b567ff51e6c7c/web3wizzz/tank',
    github: 'https://github.com/web3wizzz/tank',
  },
];

export const PROJECT_FILTERS = ['All work', 'Audits', 'Protocols', 'Tooling'] as const;

export interface Service {
  title: string;
  summary: string;
  points: string[];
}

export const SERVICES: Service[] = [
  {
    title: 'Smart contract audits',
    summary:
      'Focused smart contract reviews with clear threat models, reproducible findings and practical remediation guidance.',
    points: ['Threat model & scoping', 'Manual review', 'Foundry and Hardhat testing', 'Fix review'],
  },
  {
    title: 'DeFi protocol development',
    summary:
      'Vaults, lending markets, AMMs and staking, designed for composability and a clean upgrade path.',
    points: ['Architecture & storage layout', 'Reference implementation', 'Test suite and fork tests', 'Deployment scripts'],
  },
  {
    title: 'Indexers & relayers',
    summary:
      'Off-chain services in Go and Rust that stay in sync with the chain and survive reorgs.',
    points: ['Reorg-safe event pipelines', 'RPC failover', 'Queueing and retries', 'Observability built in'],
  },
  {
    title: 'Wallet & dApp integration',
    summary:
      'The layer between your contracts and the browser: connection, signing, and honest error states.',
    points: ['WalletConnect v2 + SIWE', 'Type-safe ABI pipeline', 'Transaction status UX', 'Gas estimation'],
  },
  {
    title: 'Security retainers',
    summary:
      'Ongoing review for teams that ship weekly, so changes get looked at before they reach mainnet.',
    points: ['PR-level contract review', 'Upgrade diffing', 'Incident response on call', 'Monthly report'],
  },
];

export interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  summary: string;
}

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2023 — 2025',
    role: 'Freelance software developer',
    org: 'Self-employed · remote',
    summary:
      'Built smart contracts and DeFi features, responsive React applications, and Go or TypeScript microservices. Reviewed contract code for common security flaws and managed delivery independently.',
  },
  {
    period: '2022 — 2023',
    role: 'Community manager',
    org: 'Crypto community · remote',
    summary:
      'Managed community engagement and moderation, hosted AMAs and educational events, and helped members use wallets and DeFi safely.',
  },
  {
    period: '2023 — Now',
    role: 'B.Sc. Cyber Security',
    org: 'Obafemi Awolowo University',
    summary:
      'Undergraduate studies in cyber security, alongside practical work in blockchain development, protocol tooling and software engineering.',
  },
];
