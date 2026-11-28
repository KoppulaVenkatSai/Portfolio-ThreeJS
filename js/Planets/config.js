import * as THREE from 'three';

export const PROJECTS_DATA = {
  planet1: {
    title: "Real-Time Industrial Fault Detection, Agentic Diagnostics & Graph RCA",
    shortTitle: "FAULT DETECTION & RCA",
    classification: "DEEP LEARNING & GRAPH RCA",
    usecase: "Complete 3-tier industrial predictive maintenance and causal diagnosis platform: real-time multivariate SCADA anomaly detection, LangGraph agentic reasoning with domain RAG, and Neo4j graph traversal for alarm suppression and root-cause isolation across 20+ asset classes.",
    build: "PyTorch grouped sub-encoder autoencoders and scaled dot-product attention detect anomalies via SPE/Chi-Square limits, paired with V2 closed-loop false-alarm retraining (Wasserstein & MMD drift). Signals trigger stateful LangGraph + Qdrant RAG diagnostics and Neo4j topology traversal to suppress cascading alarms.",
    tech: ["PyTorch", "LangGraph", "FastAPI", "Neo4j", "Qdrant", "GPT-4o", "WebSockets", "Docker"]
  },
  planet2: {
    title: "Physics-Informed Digital Twin Equipment Optimization Engine",
    shortTitle: "DIGITAL TWIN OPTIMIZER",
    classification: "THERMAL SIMULATIONS & RUST",
    usecase: "Real-time closed-loop setpoint optimization for heavy industrial machinery and gas turbines under strict thermodynamic boundaries, delivering automated Power Mode and Fuel Mode savings trajectories.",
    build: "Bridges Python SciPy multi-objective numerical optimization with a high-performance compiled Rust Digital Twin physics engine (<50ms solver latency) to balance inlet pressure, temperature, fuel/air flow, and RPM constraints.",
    tech: ["Python", "Rust", "FastAPI", "SciPy", "WebSockets", "Pandas"]
  },
  planet3: {
    title: "Predictive Asset Health & Remaining Useful Life (RUL) Forecaster",
    shortTitle: "ASSET HEALTH & RUL",
    classification: "RELIABILITY SCORING & RUL",
    usecase: "Continuous reliability scoring and degradation tracking for mission-critical industrial assets, computing real-time Health Index (0–100) and quantitative Remaining Useful Life (RUL) projections.",
    build: "Models multivariate run-to-failure sensor curves, historical outage records, and maintenance intervals trained on the NASA CMAPSS dataset, backed by a fault-tolerant background streaming worker with automated session recovery.",
    tech: ["Python", "Pandas", "NumPy", "NASA CMAPSS", "REST APIs", "Kubernetes"]
  },
  planet4: {
    title: "Enterprise Industrial Data Transformation & Semantic Normalization Engine",
    shortTitle: "SEMANTIC DATA PIPELINE",
    classification: "AGENTIC ETL & ONTOLOGY",
    usecase: "24-stage Agentic Human-in-the-Loop (HITL) ETL pipeline automating ingestion and normalization of messy legacy industrial plant exports (OSIsoft PI XML, SCADA tags) into unified digital twin schemas—cutting onboarding from 3+ weeks to <15 minutes.",
    build: "Combines dense BERT semantic embeddings with OpenAI GPT-4o to decode cryptic plant acronyms, infer physical engineering units, resolve digital state enumerations, and consolidate clean Neo4j asset hierarchies.",
    tech: ["Neo4j", "Python", "GPT-4o", "BERT", "SCADA / XML", "FastAPI"]
  },
  planet5: {
    title: "TheRequirementSeeker: Resilient Job Market Intelligence Scraper",
    shortTitle: "THE REQUIREMENT SEEKER",
    classification: "WEB INTELLIGENCE & LLM",
    usecase: "High-throughput, credential-less job market intelligence tool for scraping and analyzing role requirements from public endpoints without authentication or account restriction risks.",
    build: "Features a self-healing rotating HTTP proxy pool with lazy health checking, dual time-filter validation, and a hybrid parsing engine pairing regex heuristics with Google Gemini LLM structured skill extraction.",
    tech: ["Python", "Gemini API", "Rotating Proxies", "Beautiful Soup", "Argparse"]
  },
  planet6: {
    title: "ASense: Enterprise Financial ChatBot & Knowledge Graph RAG Ecosystem",
    shortTitle: "ASENSE FINANCIAL CHATBOT",
    classification: "KNOWLEDGE GRAPH & HYBRID RAG",
    usecase: "Enterprise-scale institutional financial assistant delivering Technical, Risk, Fundamental, and Sector intelligence with live news sentiment and SEC filings analysis—engineered for 5,000+ concurrent chatters and 500+ sustained QPS at <180ms TTFT.",
    build: "Zero-hallucination VEDA deterministic Neo4j Cypher slot-filling (>1,800 read QPS, <8ms), polyglot SEC filings RAG (INT8-quantized Qdrant 4x compressed + MongoDB), Redis 7 semantic cache (35-45% deflection), sub-28ms local SLM router, SSE streaming, and multiplexed WebSocket sentiment.",
    tech: ["FastAPI", "Neo4j", "Qdrant", "MongoDB", "Redis 7", "SSE", "vLLM", "WebSockets"]
  },
  planet7: {
    title: "Autonomous Continuous Control & Distributional Reinforcement Learning Suite",
    shortTitle: "AUTONOMOUS DRL SUITE",
    classification: "CONTINUOUS CONTROL & C51 RL",
    usecase: "Deep reinforcement learning suite spanning closed-loop industrial setpoint regulation (0.1-bar tolerance over 100,000 episodes) and distributional value learning across custom physics and Gymnasium benchmarks.",
    build: "PyTorch Advantage Actor-Critic (A2C) with an LSTM Critic and Gaussian Actor on a 15-dim equipment simulator, Categorical DQN (C51) over 101 return atoms in PyTorch & JAX, plus DDPG and Double/Dueling DQN with replay buffers.",
    tech: ["PyTorch", "JAX", "Gymnasium", "CleanRL", "SciPy", "NumPy", "Pygame"]
  },
  planet8: {
    title: "macOS System-Wide Streaming Voice Dictation & Text Injection Engine",
    shortTitle: "VOICE DICTATION ENGINE",
    classification: "ON-DEVICE SPEECH AI & MACOS",
    usecase: "System-wide real-time voice dictation utility for macOS (Wispr Flow architecture) streaming speech directly into the focused cursor across any application with 100% on-device privacy and zero cloud egress.",
    build: "Ingests 16kHz audio with RMS VAD and INT8-quantized faster-whisper (<250ms intervals, 12s sliding window), rendered in a native PyObjC Cocoa glassmorphic HUD pill with pynput keystroke injection and NSPasteboard clipboard sync.",
    tech: ["Python", "faster-whisper", "PyObjC", "pynput", "sounddevice", "NumPy"]
  },
  planet9: {
    title: "Local Neural Voice Agent & Low-Latency Speech Synthesis Pipeline",
    shortTitle: "LOCAL NEURAL VOICE AGENT",
    classification: "CONVERSATIONAL VOICE AGENT",
    usecase: "End-to-end offline bidirectional voice agent pipeline pairing sub-second speech recognition with expressive neural text-to-speech synthesis across 11 American and British voice personas.",
    build: "Continuous 16kHz circular pre-speech buffering with RMS VAD and INT8 Whisper (<0.8s STT), coupled with Kokoro-82M (KPipeline) streaming 24kHz audio tensors directly to hardware via sounddevice with zero disk I/O.",
    tech: ["Python", "faster-whisper", "Kokoro-82M", "PyTorch", "sounddevice", "NumPy"]
  }
};

export const CONFIG = {
  colors: {
    bgSpace: 0x010204, // Deepest space black-blue
    sunCore: 0xffffff,
    sunGlow: 0xff8800, // Moody solar orange
    cyan: 0x00c8ff,   // Electric cyan for Fault Diagnostics & RCA
    orange: 0xcc3b00, // Rust-red orange for Physics Digital Twin
    crystal: 0x8811bb, // Deep amethyst violet for Asset Health & RUL
    emerald: 0x00cc77, // Emerald cyber green for Semantic ETL
    amber: 0xffaa00,   // Golden amber for TheRequirementSeeker
    cobalt: 0x3b82f6,  // Royal cobalt for ASense Financial AI
    crimson: 0xff2244, // Neon crimson for Autonomous DRL Suite
    platinum: 0xe2e8f0, // Platinum silver for Streaming Voice STT
    magenta: 0xec4899, // Neon magenta pink for Local Neural Voice
    ambient: 0x010102 // Barely-there ambient light for high contrast
  },
  orbits: {
    p1: { radius: 12.0, speed: 0.075, swayAmplitude: 0.14, size: 2.0 },
    p2: { radius: 18.0, speed: 0.056, swayAmplitude: 0.12, size: 2.4 },
    p3: { radius: 24.0, speed: 0.044, swayAmplitude: 0.10, size: 2.2 },
    p4: { radius: 30.0, speed: 0.035, swayAmplitude: 0.09, size: 2.1 },
    p5: { radius: 36.0, speed: 0.028, swayAmplitude: 0.08, size: 2.2 },
    p6: { radius: 42.0, speed: 0.022, swayAmplitude: 0.07, size: 2.0 },
    p7: { radius: 48.0, speed: 0.017, swayAmplitude: 0.06, size: 2.3 },
    p8: { radius: 54.0, speed: 0.013, swayAmplitude: 0.05, size: 2.1 },
    p9: { radius: 60.0, speed: 0.010, swayAmplitude: 0.04, size: 2.0 }
  },
  camera: {
    overview: {
      pos: new THREE.Vector3(-10.50, 34.00, 102.00),
      target: new THREE.Vector3(0, 0, 0)
    }
  }
};
