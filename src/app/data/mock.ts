export const MOCK_JOBS = [
  {
    id: 'job-1',
    title: 'Smart Contract Audit for DeFi Protocol',
    client: 'DeFi Safe LLC',
    clientRating: 4.9,
    budget: 5000,
    deadline: '2023-12-01',
    description: 'We need an experienced security researcher to audit our Solidity smart contracts before mainnet launch.',
    tags: ['Solidity', 'Security', 'Audit', 'DeFi'],
    location: 'Remote',
    postedAt: '2 days ago'
  },
  {
    id: 'job-2',
    title: 'React & Tailwind Frontend for NFT Marketplace',
    client: 'CryptoArt Inc',
    clientRating: 4.7,
    budget: 3500,
    deadline: '2023-11-20',
    description: 'Looking for a pixel-perfect frontend developer to build our NFT marketplace UI.',
    tags: ['React', 'Tailwind', 'Web3.js'],
    location: 'Remote',
    postedAt: '5 hours ago'
  },
  {
    id: 'job-3',
    title: 'Rust Developer for Solana Program',
    client: 'SolSpeed',
    clientRating: 4.5,
    budget: 8000,
    deadline: '2024-01-15',
    description: 'Need a high-performance Rust developer to optimize our on-chain order book.',
    tags: ['Rust', 'Solana', 'Backend'],
    location: 'Europe Preferred',
    postedAt: '1 week ago'
  }
];

export const MOCK_SERVICES = [
  {
    id: 'svc-1',
    title: 'I will develop a secure custom smart contract',
    freelancer: 'Alex Chain',
    trustScore: 98,
    price: 500,
    deliveryTime: '3 days',
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=600',
    rating: 5.0,
    reviews: 42
  },
  {
    id: 'svc-2',
    title: 'I will create a modern whitepaper design',
    freelancer: 'Sarah Design',
    trustScore: 92,
    price: 150,
    deliveryTime: '2 days',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e0c766?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviews: 156
  },
  {
    id: 'svc-3',
    title: 'I will consult on your tokenomics strategy',
    freelancer: 'Dr. Token',
    trustScore: 99,
    price: 1000,
    deliveryTime: '7 days',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
    rating: 5.0,
    reviews: 12
  }
];

export const MOCK_LEDGER = [
  {
    hash: '0x8f2d...3a1b',
    nonce: 14205,
    timestamp: '2023-10-25 14:30:00',
    sender: 'Alice Client',
    receiver: 'Escrow Contract',
    amount: '5000 USDC',
    status: 'Confirmed'
  },
  {
    hash: '0x7e1c...9b2a',
    nonce: 14204,
    timestamp: '2023-10-25 12:15:00',
    sender: 'Escrow Contract',
    receiver: 'Bob Freelancer',
    amount: '1200 USDC',
    status: 'Confirmed'
  },
  {
    hash: '0x1a2b...3c4d',
    nonce: 14203,
    timestamp: '2023-10-24 09:45:00',
    sender: 'Charlie User',
    receiver: 'Marketplace Fee',
    amount: '50 USDC',
    status: 'Pending'
  }
];

export const MOCK_DISPUTES = [
  {
    id: 'disp-1',
    jobId: 'job-99',
    jobTitle: 'Logo Design for DeFi',
    plaintiff: 'Alice Client',
    defendant: 'Bob Designer',
    reason: 'Deliverables do not match requirements',
    status: 'Under Review',
    amount: 300,
    evidenceCount: 3
  }
];
