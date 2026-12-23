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
  { value: '3+', label: 'Findings reported' },
  { value: '2+', label: 'Years shipping' },
];

export interface Project {
  id: string;
  title: string;
  kicker: string;
  description: string;
  category: 'Audits' | 'Protocols' | 'Tooling';
  tags: string[];
  video?: string;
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
    video: '/videos/billfold-demo.mp4',
    github: 'https://github.com/web3wizzz/billfold',
  },
  {
    id: 'float',
    title: 'Float',
    kicker: 'Agent wallet payments',
    description:
      'An agent wallet for tUSD8 on Aevum, with policy-controlled vault payments, escrow, scheduled transfers, and a web console.',
    category: 'Protocols',
    tags: ['TypeScript', 'Solidity', 'Foundry', 'Aevum', 'tUSD8'],
    video: '/videos/float-demo.mp4',
    github: 'https://github.com/web3wizzz/float',
    demo: 'https://float-blush-nu.vercel.app',
  },
  {
    id: 'go-evm-lite',
    title: 'Go EVM Lite',
    kicker: 'Ethereum Virtual Machine in Go',
    description:
      'A lightweight EVM built from scratch to explore bytecode execution, 256-bit arithmetic, memory, storage, gas and contract state.',
    category: 'Tooling',
    tags: ['Go', 'EVM', 'Ethereum'],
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
    github: 'https://github.com/web3wizzz/Dash_Escrow_Payment',
    demo: 'https://dash-web3wizzz.vercel.app',
  },
  {
    id: 'tank',
    title: 'Tank',
    kicker: 'S3 for Web3',
    description:
      'Decentralized, verifiable file storage with Reed-Solomon redundancy and on-chain proofs.',
    category: 'Tooling',
    tags: ['Go', 'Next.js', 'React', 'TypeScript', 'SQLite', 'Solidity', 'Foundry', 'Anvil'],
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
    org: 'Crypto community',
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
