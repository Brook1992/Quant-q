import { RoadmapStep, SkillData } from './types';

export const INITIAL_SKILL_DATA: SkillData[] = [
  { subject: 'System Design', javaDev: 90, quantDev: 85, fullRange: 100 },
  { subject: 'Concurrency', javaDev: 85, quantDev: 95, fullRange: 100 },
  { subject: 'Statistics', javaDev: 30, quantDev: 90, fullRange: 100 },
  { subject: 'Financial Theory', javaDev: 10, quantDev: 80, fullRange: 100 },
  { subject: 'Python/Data', javaDev: 40, quantDev: 90, fullRange: 100 },
  { subject: 'Latency Opt.', javaDev: 60, quantDev: 100, fullRange: 100 },
];

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    id: 1,
    title: "The Language Paradigm Shift",
    description: "Understand the dichotomy: Python for Research vs. Java/C++ for Execution.",
    javaContext: "You don't need to abandon Java. Java is excellent for execution gateways (FIX), risk checks, and HFT (using LMAX Disruptor/Aeron). But you MUST learn Python (Pandas/NumPy) for data analysis and strategy prototyping.",
    keyTopics: ["Python for Data Analysis (Pandas)", "Jupyter Notebooks", "JNI / Foreign Linker API (Java 22+)", "Zero-GC Java patterns"],
    resources: ["Book: Python for Finance", "Library: Agrona (High performance Java)", "Concept: Java Records vs DataFrames"],
    status: 'active'
  },
  {
    id: 2,
    title: "Mathematical Foundations",
    description: "The core engine of Quant. Moving from deterministic logic to probabilistic modeling.",
    javaContext: "In Web Dev, A causes B. In Quant, A correlates with B with p-value < 0.05. You need to relearn probability.",
    keyTopics: ["Time Series Analysis", "Linear Algebra", "Probability & Statistics", "Stochastic Calculus (for Derivatives)"],
    resources: ["Khan Academy: Linear Algebra", "Book: Options, Futures, and Other Derivatives (Hull)"],
    status: 'locked'
  },
  {
    id: 3,
    title: "Market Microstructure",
    description: "Understanding how the exchange actually works underneath the HTTP/WebSocket APIs.",
    javaContext: "Forget REST. Think strictly formatted byte buffers, TCP streams, and Order Books. It's like implementing a custom database engine where read/write speed is money.",
    keyTopics: ["Limit Order Books (LOB)", "Matching Engines", "Bid-Ask Spread", "Market Impact", "FIX Protocol"],
    resources: ["Exchange Specifications (Binance/CME)", "QuickFIX/J"],
    status: 'locked'
  },
  {
    id: 4,
    title: "Strategy & Backtesting",
    description: "Simulating your logic against historical data to verify alpha.",
    javaContext: "This is 'Integration Testing' on steroids. Overfitting is your bug. Look-ahead bias is your race condition.",
    keyTopics: ["Mean Reversion", "Trend Following", "Statistical Arbitrage", "Event-Driven Backtesting"],
    resources: ["Library: Ta4j (Technical Analysis for Java)", "Platform: QuantConnect (supports Java)"],
    status: 'locked'
  },
  {
    id: 5,
    title: "Execution Systems",
    description: "Going live. Latency, reliability, and risk management.",
    javaContext: "Your home turf. Use Netty, Agrona, Disruptor. Optimize GC pauses. Low latency > High throughput.",
    keyTopics: ["Smart Order Routing", "Algo Execution (TWAP/VWAP)", "Risk Management layer", "Co-location"],
    resources: ["LMAX Disruptor", "Real-logic Aeron", "OpenHFT Chronicle Queue"],
    status: 'locked'
  }
];