import { ForumPost } from './ForumPostCard';

// ─── Shared mock posts ────────────────────────────────────────────────────────
export const MOCK_POSTS: ForumPost[] = [
  {
    id: '1',
    title: 'We live in an era where the future is approaching rapidly',
    excerpt:
      "A speed that is difficult for us to adapt to. AI is learning how to write, how to speak, and even how to think for us. Children are growing up and are more accustomed to tablets than to children's stories. Relationships have become digital. Natural conversation has become scarce.",
    content:
      "We live in an era where the future is approaching rapidly — a speed that is difficult for us to adapt to.\n\nAI is learning how to write, how to speak, and even how to think for us. Children are growing up and are more accustomed to tablets than to children's stories. Relationships have become digital. Natural conversation has become scarce.\n\nBut perhaps the most important question is not how fast the world is changing, but whether we are choosing how we change with it, or whether we are simply being carried along by the current.\n\nThe great challenge of our time is consciousness — maintaining the ability to pause, to reflect, to choose what we adopt and what we leave behind. Technology is a tool; it is neither inherently good nor bad. What matters is the hand that holds it and the intention behind it.\n\nLet us not lose ourselves in the noise. Let us not trade depth for speed. Let us be deliberate in what we allow to shape our minds, our relationships, and our futures.\n\nThe world is accelerating. The question is: are you at the wheel?",
    author: 'Mubarak Hadi',
    authorRole: 'Expert',
    date: 'May 3',
    category: 'Technology & Society',
    coverImage: '/images/demo-forum.png',
    likes: 183,
    comments: 3,
    readTime: 4,
  },
  {
    id: '2',
    title: 'How machine learning is reshaping field data collection',
    excerpt:
      'Modern sensor networks combined with on-device inference are changing the way we gather, validate, and act on data in real time — without waiting for a cloud round-trip.',
    content:
      'Modern sensor networks combined with on-device inference are changing the way we gather, validate, and act on data in real time.\n\nTraditional data pipelines required sending raw sensor readings to a central server, waiting for analysis, and then receiving instructions back in the field. This round-trip introduced latency — sometimes minutes, sometimes hours.\n\nEdge ML changes this equation entirely. By running lightweight models directly on collection devices, decisions can be made in milliseconds, data can be pre-filtered before transmission, and bandwidth requirements drop dramatically.\n\nThe implications for field operations are profound: faster response to anomalies, reduced infrastructure costs, and the ability to operate in low-connectivity environments.\n\nWe are still in the early innings of this shift, but the trajectory is clear.',
    author: 'Sara Khalid',
    authorRole: 'ML Researcher',
    date: 'May 1',
    category: 'Machine Learning',
    likes: 97,
    comments: 8,
    readTime: 5,
  },
  {
    id: '3',
    title: 'Documentation best practices every team should adopt',
    excerpt:
      'The code you write today will be read far more often than it is written. Investing in clear, structured documentation is not overhead — it is leverage.',
    content:
      'The code you write today will be read far more often than it is written.\n\nYet documentation remains one of the most consistently neglected aspects of software development. Teams pour weeks into building features, then ship them with a single-paragraph README that explains almost nothing.\n\nHere are the practices that consistently make the biggest difference:\n\n**1. Write for your future self first.**\nAssume you will have completely forgotten the context in six months. Write accordingly.\n\n**2. Document the why, not just the what.**\nThe code already shows what it does. What the code cannot show is why that approach was chosen over the alternatives.\n\n**3. Keep docs close to the code.**\nDocumentation that lives far from the code it describes will always drift. Co-locate them.\n\n**4. Treat broken docs as bugs.**\nIf a new team member follows your documentation and gets stuck, that is a bug — treat it like one.\n\n**5. Automate what you can.**\nAPI references, type signatures, configuration options — these can often be generated. Save your human attention for the parts that require it.\n\nDocumentation is not overhead. It is leverage.',
    author: 'Mike Wilson',
    authorRole: 'Senior Engineer',
    date: 'Apr 28',
    category: 'Engineering',
    coverImage: '/images/demo-forum.png',
    likes: 64,
    comments: 5,
    readTime: 3,
  },
  {
    id: '4',
    title: 'Community guidelines: how we keep this space healthy',
    excerpt:
      'A forum is only as good as the culture its members create. These are the principles that guide how we engage with each other here.',
    content:
      'A forum is only as good as the culture its members create.\n\nRules can codify the floor — the minimum acceptable behavior. But the ceiling, the quality of discourse we aspire to, is set entirely by the people in the room.\n\nHere is what we believe makes for a healthy community:\n\n**Assume good faith.** Most people asking questions are genuinely trying to learn. Start from that assumption.\n\n**Disagree with ideas, not people.** It is possible — and necessary — to challenge an argument without attacking the person making it.\n\n**Add signal, not noise.** Before posting, ask: does this add something the thread does not already have?\n\n**Share your reasoning.** "I disagree" is a statement. "I disagree because..." is the beginning of a conversation.\n\n**Be patient with newcomers.** We were all beginners once.\n\nThese are not rules. They are an invitation — to contribute to something better than the average internet forum.',
    author: 'Emily Davis',
    date: 'Apr 25',
    category: 'Community',
    likes: 142,
    comments: 12,
    readTime: 3,
  },
  {
    id: '5',
    title: 'API integration patterns: lessons from three years in production',
    excerpt:
      'What the documentation never tells you: rate limits that only appear at scale, the retry logic that will save your service at 3 AM, and why idempotency is non-negotiable.',
    content:
      'What the documentation never tells you about third-party API integration.\n\nAfter three years of integrating APIs across a variety of production systems, a few patterns have become non-negotiable for me.\n\n**Idempotency is not optional.**\nAny operation that can be retried must be safe to retry. Build idempotency keys into your design from day one, not as an afterthought.\n\n**Design for failure, not for success.**\nThe happy path is easy. The hard work is in circuit breakers, exponential backoff, and graceful degradation when the upstream service is struggling.\n\n**Rate limits will surprise you.**\nMost APIs document their rate limits. Few document what happens at the boundary conditions — when you are at 95% of the limit, when you burst briefly over, when the limit resets. Test this explicitly.\n\n**Log the request, not just the response.**\nWhen something goes wrong in production, you will want to know exactly what you sent, not just what you received.\n\n**Version your clients.**\nAPIs change. Build a thin abstraction layer so that when the upstream changes, you have one place to update rather than ten.\n\nThese are hard-won lessons. I hope they save someone a 3 AM incident.',
    author: 'David Brown',
    authorRole: 'Backend Engineer',
    date: 'Apr 22',
    category: 'Engineering',
    coverImage: '/images/demo-forum.png',
    likes: 228,
    comments: 15,
    readTime: 6,
  },
];

// ─── Shared categories ────────────────────────────────────────────────────────
export const CATEGORIES = [
  'All',
  'Technology & Society',
  'Machine Learning',
  'Engineering',
  'Community',
  'Leadership',
  'Design',
  'Product',
  'Research',
  'Career Growth',
];

export const VISIBLE_COUNT = 4; // pills always shown (incl. "All")

// ─── Featured Forums ─────────────────────────────────────────────────────────
export interface FeaturedForum {
  id: string;
  title: string;
  description: string;
  image: string;
  members: number;
  category: string;
}

export const FEATURED_FORUMS: FeaturedForum[] = [
  {
    id: 'ff1',
    title: 'AI & The Future of Work',
    description: 'Exploring how artificial intelligence is transforming careers, industries, and the nature of human labour.',
    image: '/images/demo-forum.png',
    members: 1420,
    category: 'Technology & Society',
  },
  {
    id: 'ff2',
    title: 'Engineering Excellence',
    description: 'Best practices, architecture patterns, and hard-won lessons from engineers shipping production systems.',
    image: '/images/demo-forum.png',
    members: 983,
    category: 'Engineering',
  },
  {
    id: 'ff3',
    title: 'Community & Culture',
    description: 'Building healthier online spaces — how we communicate, collaborate, and grow together.',
    image: '/images/demo-forum.png',
    members: 641,
    category: 'Community',
  },
   {
    id: 'ff4',
    title: 'Community & Culture',
    description: 'Building healthier online spaces — how we communicate, collaborate, and grow together.',
    image: '/images/demo-forum.png',
    members: 641,
    category: 'Community',
  },
];
