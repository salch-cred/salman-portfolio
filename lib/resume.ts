// One source for the /resume page and the PDF. Single column, standard headings, plain text.
// GitHub contribution graph, not the filtered main-branch ledger.
import PROFILE_STATS from '../data/profile.json' with { type: 'json' };
export { PROFILE_STATS };
export const commitTotal = PROFILE_STATS.agent + PROFILE_STATS.official + PROFILE_STATS.labs;
export const RESUME = {
  name: 'Mahammad Salman',
  title: 'AI/ML Engineer | AI Security Engineer | Agent Infrastructure',
  contact: [
    'Mangaluru, India',
    'salmanchamumu@gmail.com',
    'github.com/salch-cred',
    'salch.is-a.dev',
  ],
  summary:
    `AI/ML and AI security engineer building LLM applications and access controls for AI agents. Credited with ${commitTotal} commit contributions and ${PROFILE_STATS.merged} merged pull requests across three Nous Research repositories as of ${PROFILE_STATS.asOf}.`,
  skills: [
    ['Languages', 'Python, TypeScript, Go, JavaScript, SQL, Solidity, Move, Rust, Bash'],
    [
      'AI and Machine Learning',
      'PyTorch, TensorFlow, scikit-learn, pandas, NumPy, Hugging Face, LlamaIndex, RAG, LLM evaluation, feature engineering, data analysis',
    ],
    ['AI Agents', 'Model Context Protocol (MCP), Agent Client Protocol (ACP), x402, tool calling, memory stores, sandboxes'],
    ['Web Development', 'React, Next.js, Node.js, FastAPI, Flask, Express, GraphQL, tRPC, REST APIs, WebSockets, Tailwind CSS'],
    [
      'Data and Cloud',
      'PostgreSQL, Redis, SQLite, MongoDB, pgvector, ClickHouse, Docker, GitHub Actions, Vercel, Cloudflare Workers, Linux, Terraform',
    ],
    ['AI Security', 'Agent permissions, access control, command authorization, replay protection'],
    ['Testing', 'Pytest, Vitest, Playwright'],
  ],
  experience: [
    {
      role: 'Open Source Contributor',
      org: 'Nous Research, Hermes Agent',
      meta: 'Remote | Jul 2026 - Present',
      bullets: [
        `GitHub credits: ${PROFILE_STATS.agent} in Hermes Agent, ${PROFILE_STATS.official} in Official Plugins and ${PROFILE_STATS.labs} in Labs Plugins, including co-authored work.`,
        'Added an opt-in Matrix policy that limits command approvals to designated accounts so unlisted bots cannot authorize actions with automated reactions.',
        'Capped Python tool checks at 10 seconds to keep a stalled tool from blocking the first agent request.',
        'Extended QQBot message deduplication from 5 minutes to 24 hours. Persisted message IDs across restarts in QQBot and Weixin to prevent duplicate replies.',
        'Published 10 monitoring and digest skills covering TLS expiry, disk usage, public IP changes and releases.',
      ],
    },
  ],
  projects: [
    {
      name: 'RouteBase',
      url: 'https://github.com/salch-cred/vayu-router',
      tech: 'Go, React, TypeScript, Vercel',
      bullets: [
        'Built an OpenAI-compatible gateway that routes prompts by task and estimated cost, retries across LLM providers and reports the routing decision in each response.',
      ],
    },
    {
      name: 'PayMate',
      tech: 'Next.js, TypeScript, Solidity, x402, PostgreSQL, Mistral',
      bullets: [
        'Built non-custodial USDC invoicing and x402 pay-per-use billing for AI agents, live on GOAT mainnet with on-chain settlement verification.',
        'Shipped escrow contracts, ERC-8004 reputation credentials, LLM dispute arbitration and a replay-guarded, idempotent relayer ledger.',
      ],
    },
    {
      name: 'MediVault',
      tech: 'TypeScript, Solidity, 0G, ERC-7857',
      bullets: ['Built a private AI health vault with client-side encryption and ERC-7857 records, with a live mainnet contract.'],
    },
    {
      name: 'GenLayer Adjudication Protocols',
      tech: 'GenLayer, TypeScript, LLM consensus',
      bullets: [
        'Shipped four protocols (Veritas, PolicyCourt, AeroSure, AgentPassport) that run LLM consensus inside contracts for fact-checking, disputes, insurance and bounties.',
      ],
    },
    {
      name: 'MooveGate',
      tech: 'Python, TypeScript, Model Context Protocol',
      bullets: ['Built an MCP server and payment gateway for transactions between AI agents.'],
    },
    {
      name: 'Client Systems',
      tech: 'Next.js, TypeScript, PostgreSQL',
      bullets: [
        'Delivered production software for two businesses: a travel company website, ERP and desktop billing app, and a hardware store site, admin console and billing POS.',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Applications (MCA), AI/ML Engineering and Data Science',
      school: 'Yenepoya University',
      meta: 'In progress. Also studying robotics basics.',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA), Software Development and Web Design',
      school: 'Srinivas University',
      meta: 'Completed',
    },
  ],
};
