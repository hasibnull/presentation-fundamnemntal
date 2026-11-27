import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

interface Slide04Props {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

// ----------------------------------------------------
// TYPES & DATA DEFINITIONS
// ----------------------------------------------------
type ViewMode = 'all' | 'supervised' | 'unsupervised' | 'reinforcement';

interface WorkflowStage {
  id: string;
  number: number;
  title: string;
  shortDesc: string;
  detail: string;
  formulaOrEngine: string;
  exampleContext: string;
}

interface CustomerPoint {
  id: number;
  initialX: number;
  initialY: number;
  clusteredX: number;
  clusteredY: number;
  cluster: 0 | 1 | 2; // 0: Group A, 1: Group B, 2: Group C
  annualSpend: number;
  orderFrequency: number;
}

interface TestEmail {
  id: string;
  tag: string;
  subject: string;
  sender: string;
  isSpam: boolean;
  spamProbability: number;
  keyFeatures: string[];
}

// ----------------------------------------------------
// LANE 1: SUPERVISED WORKFLOW STAGES (7 STAGES)
// ----------------------------------------------------
const SUPERVISED_STAGES: WorkflowStage[] = [
  {
    id: 's1',
    number: 1,
    title: 'Input Data',
    shortDesc: 'Historical email documents collected for training',
    detail: 'Raw email documents containing sender headers, subject strings, body text, and embedded metadata are gathered for preprocessing.',
    formulaOrEngine: 'Corpus D = { (x_1, y_1), (x_2, y_2), ... (x_N, y_N) }',
    exampleContext: 'Thousands of corporate and personal incoming emails collected across email servers.',
  },
  {
    id: 's2',
    number: 2,
    title: 'Labeled Training Examples',
    shortDesc: 'Emails paired with ground-truth [Spam] or [Not Spam] tags',
    detail: 'Each historical email is explicitly tagged by human supervisors with a ground-truth label: [SPAM] or [NOT SPAM / INBOX].',
    formulaOrEngine: 'Target Label y_i ∈ { 0: Ham, 1: Spam }',
    exampleContext: '"Win $10,000 cash now!" → [SPAM], "Quarterly board meeting at 2 PM" → [NOT SPAM].',
  },
  {
    id: 's3',
    number: 3,
    title: 'Training Algorithm',
    shortDesc: 'Extracts n-grams, word frequencies & calculates loss',
    detail: 'Tokenizes email text into n-grams, computes TF-IDF word frequencies, and evaluates prediction error using a loss function.',
    formulaOrEngine: 'Binary Cross-Entropy Loss: L(θ) = -Σ [y log(p) + (1-y) log(1-p)]',
    exampleContext: 'Detects high weights for trigger words like "URGENT WIRE", "CONGRATULATIONS", "CLAIM".',
  },
  {
    id: 's4',
    number: 4,
    title: 'Learn Input-Output Relationship',
    shortDesc: 'Gradient descent updates weights to map inputs to answers',
    detail: 'Iteratively updates neural weights and decision thresholds using gradient descent so the model maps input features to target answers.',
    formulaOrEngine: 'Parameter Optimization: θ ← θ - α ∇L(θ)',
    exampleContext: 'The algorithm learns which feature combinations distinguish legitimate newsletters from malicious phishing.',
  },
  {
    id: 's5',
    number: 5,
    title: 'Trained Model',
    shortDesc: 'Mathematical decision boundary locked & validated',
    detail: 'The mathematical decision boundary is solidified. The classifier can now accurately predict labels without human intervention.',
    formulaOrEngine: 'Trained Hypothesis Function: f_θ(x) = σ(W^T x + b)',
    exampleContext: 'Classifier validated against test holdout set with 99.4% classification precision.',
  },
  {
    id: 's6',
    number: 6,
    title: 'NEW UNSEEN DATA',
    shortDesc: 'Live incoming email arrives with ZERO answer tags',
    detail: 'A live, previously unencountered email reaches the mail server. It has never been seen before and contains NO answer tag.',
    formulaOrEngine: 'Unlabeled Feature Vector: x_new ∉ TrainingSet',
    exampleContext: 'Subject: "Invoice #9482 attached for payment confirmation" from an unknown vendor.',
  },
  {
    id: 's7',
    number: 7,
    title: 'PREDICTION',
    shortDesc: 'Model applies learned weights → classifies SPAM or NOT SPAM',
    detail: 'The trained model applies its learned weights to the unseen features and outputs a confident classification.',
    formulaOrEngine: 'Predicted Class: ŷ = 1 if P(Spam|x) ≥ 0.5 else 0',
    exampleContext: 'Result: Classified as NOT SPAM (99.2% confidence). Delivered safely to user inbox.',
  },
];

// ----------------------------------------------------
// LANE 2: UNSUPERVISED WORKFLOW STAGES (7 STAGES)
// ----------------------------------------------------
const UNSUPERVISED_STAGES: WorkflowStage[] = [
  {
    id: 'u1',
    number: 1,
    title: 'Raw Data',
    shortDesc: 'Unstructured customer telemetry gathered from store logs',
    detail: 'E-commerce activity logs, transactional records, and browsing histories gathered from thousands of active customer accounts.',
    formulaOrEngine: 'Unlabeled Matrix: X = [ x_1, x_2, ... x_N ] ∈ R^(N × d)',
    exampleContext: 'Annual spending totals, order counts, cart abandonments, and session durations.',
  },
  {
    id: 'u2',
    number: 2,
    title: 'Unlabeled Data Points',
    shortDesc: 'Multi-dimensional features with NO target labels or teacher',
    detail: 'Customer data points mapped into multi-dimensional feature space. Critically, there are NO predefined categories or labels provided.',
    formulaOrEngine: 'Feature Dimensions: x = [ Spend, Frequency, Recency ]',
    exampleContext: 'Customers are represented purely as numerical coordinates in feature space without any group tags.',
  },
  {
    id: 'u3',
    number: 3,
    title: 'Pattern Detection Algorithm',
    shortDesc: 'Measures spatial distances & density gradients in feature space',
    detail: 'The algorithm analyzes geometric distances between all customer feature points to detect natural spatial affinities and densities.',
    formulaOrEngine: 'Euclidean Metric: d(x_i, x_j) = || x_i - x_j ||_2',
    exampleContext: 'Identifies which shoppers share similar spending habits and purchase intervals.',
  },
  {
    id: 'u4',
    number: 4,
    title: 'Similarity Analysis',
    shortDesc: 'Identifies natural structural cohesion across points',
    detail: 'Evaluates spatial variance and mutual information. Compares inter-cluster variance against intra-cluster dispersion.',
    formulaOrEngine: 'Objective: Min Σ || x_i - μ_k ||^2 for k ∈ {1, 2, 3}',
    exampleContext: 'Discovers that customers naturally split into distinct behavior profiles without human guidance.',
  },
  {
    id: 'u5',
    number: 5,
    title: 'Clustering Process',
    shortDesc: 'Centroids converge iteratively to group similar customers',
    detail: 'Cluster centroids iteratively migrate toward local density centers, grouping nearby data points into cohesive mathematical clusters.',
    formulaOrEngine: 'Centroid Update: μ_k = (1 / |C_k|) Σ_(x ∈ C_k) x',
    exampleContext: 'Three distinct customer groupings coalesce in feature space.',
  },
  {
    id: 'u6',
    number: 6,
    title: 'DISCOVERED GROUPS',
    shortDesc: 'Three natural cohorts emerge: VIPs, Value & Casual',
    detail: 'The system reveals three natural segments: High-Value VIPs, Frequent Bargain Seekers, and Occasional Seasonal Shoppers.',
    formulaOrEngine: 'Partitions: C = { Group A (VIP), Group B (Value), Group C (Casual) }',
    exampleContext: 'Marketing can now personalize campaigns for each discovered cohort with zero manual tagging.',
  },
  {
    id: 'u7',
    number: 7,
    title: 'Pattern Utilization',
    shortDesc: 'Segments deployed for targeted automated actions',
    detail: 'Discovered clusters are continuously updated as new customer data streams in, maintaining high segmentation accuracy.',
    formulaOrEngine: 'Silhouette Score: s(i) = (b(i) - a(i)) / max(a(i), b(i))',
    exampleContext: 'Automatic VIP rewards unlocked for Group A; flash sales targeted to Group B.',
  },
];

// ----------------------------------------------------
// LANE 3: REINFORCEMENT WORKFLOW STAGES (7 STAGES)
// ----------------------------------------------------
const REINFORCEMENT_STAGES: WorkflowStage[] = [
  {
    id: 'r1',
    number: 1,
    title: 'Environment',
    shortDesc: 'Cyber-grid containing agent, goals, and hazard traps',
    detail: 'The external cyber-grid or game world defining the state space, accessible positions, energy objectives, and obstacles.',
    formulaOrEngine: 'Markov Decision Process (MDP): ⟨ S, A, P, R, γ ⟩',
    exampleContext: 'Grid arena with collectible energy cells (+10) and hazard spikes (-5).',
  },
  {
    id: 'r2',
    number: 2,
    title: 'Agent Observes',
    shortDesc: 'Sensory observation vector S_t scanned from surroundings',
    detail: 'The autonomous AI agent reads sensory inputs from its environment: its current coordinates, distance to goal, and obstacle sensors.',
    formulaOrEngine: 'State Observation: s_t ∈ S',
    exampleContext: 'Agent detects it is at cell (1, 2) with the energy cell 2 steps East.',
  },
  {
    id: 'r3',
    number: 3,
    title: 'Takes an Action',
    shortDesc: 'Policy π selects action A_t to maximize cumulative reward',
    detail: 'The agent selects an action from available maneuvers using its internal policy to balance exploration and reward exploitation.',
    formulaOrEngine: 'Policy Sampling: a_t ~ π(a | s_t)',
    exampleContext: 'Agent decides to execute ACTION: MOVE_EAST toward the energy crystal.',
  },
  {
    id: 'r4',
    number: 4,
    title: 'Environment Responds',
    shortDesc: 'World shifts state S_(t+1) based on physics transition rules',
    detail: 'The environment processes the chosen action through physics rules and transitions the agent into the subsequent world state.',
    formulaOrEngine: 'Transition Probability: P(s_(t+1) | s_t, a_t)',
    exampleContext: 'Agent physically advances to grid cell (2, 2) inside the simulation.',
  },
  {
    id: 'r5',
    number: 5,
    title: 'Reward / Penalty',
    shortDesc: 'Scalar feedback: +10 pts for goal or -5 pts for hazard',
    detail: 'The environment provides an immediate numerical reward signal: positive points for reaching objectives, or negative penalties for hazards.',
    formulaOrEngine: 'Scalar Reinforcement: r_t = +10 (Goal) or -5 (Hazard)',
    exampleContext: 'Crystal collected! Environmental signal registers: +10 REWARD.',
  },
  {
    id: 'r6',
    number: 6,
    title: 'Learning & Improvement',
    shortDesc: 'Bellman equation updates Q-value matrix and policy weights',
    detail: 'The agent adjusts its state-action value table to remember that this action was beneficial, increasing the probability of choosing it in the future.',
    formulaOrEngine: 'Q-Learning Update: Q(s,a) ← Q(s,a) + α [r + γ max_a\' Q(s\',a\') - Q(s,a)]',
    exampleContext: 'Agent policy weight for MOVE_EAST at cell (1,2) increases by +0.35.',
  },
  {
    id: 'r7',
    number: 7,
    title: 'REPEAT (Feedback Loop)',
    shortDesc: 'Continuous feedback cycle reinforces optimal behavior',
    detail: 'The closed feedback loop continuously repeats. Over thousands of trial-and-error cycles, the agent masters optimal navigation.',
    formulaOrEngine: 'Closed Feedback Loop: (s_t, a_t, r_t, s_(t+1)) → π*(s) = argmax_a Q*(s,a)',
    exampleContext: 'Cycle loops back to Environment: Agent win rate rises from 40% to 98% optimal.',
  },
];

// Pre-seeded customer telemetry points for Lane 2 (40 data points)
const INITIAL_POINTS: CustomerPoint[] = [
  // Cluster 0: High-Value VIPs (Top-Right / Violet)
  { id: 1, initialX: 42, initialY: 65, clusteredX: 74, clusteredY: 26, cluster: 0, annualSpend: 2450, orderFrequency: 38 },
  { id: 2, initialX: 68, initialY: 78, clusteredX: 80, clusteredY: 22, cluster: 0, annualSpend: 3100, orderFrequency: 42 },
  { id: 3, initialX: 25, initialY: 48, clusteredX: 70, clusteredY: 34, cluster: 0, annualSpend: 2180, orderFrequency: 32 },
  { id: 4, initialX: 88, initialY: 60, clusteredX: 78, clusteredY: 30, cluster: 0, annualSpend: 2850, orderFrequency: 36 },
  { id: 5, initialX: 18, initialY: 82, clusteredX: 85, clusteredY: 25, cluster: 0, annualSpend: 3400, orderFrequency: 45 },
  { id: 6, initialX: 55, initialY: 52, clusteredX: 72, clusteredY: 20, cluster: 0, annualSpend: 1950, orderFrequency: 29 },
  { id: 7, initialX: 72, initialY: 40, clusteredX: 82, clusteredY: 35, cluster: 0, annualSpend: 2650, orderFrequency: 34 },
  { id: 8, initialX: 34, initialY: 30, clusteredX: 68, clusteredY: 28, cluster: 0, annualSpend: 2050, orderFrequency: 30 },
  { id: 9, initialX: 82, initialY: 85, clusteredX: 76, clusteredY: 18, cluster: 0, annualSpend: 3300, orderFrequency: 41 },
  { id: 10, initialX: 49, initialY: 74, clusteredX: 86, clusteredY: 31, cluster: 0, annualSpend: 2900, orderFrequency: 39 },
  { id: 11, initialX: 62, initialY: 68, clusteredX: 75, clusteredY: 24, cluster: 0, annualSpend: 2700, orderFrequency: 37 },
  { id: 12, initialX: 79, initialY: 54, clusteredX: 83, clusteredY: 28, cluster: 0, annualSpend: 3250, orderFrequency: 44 },
  { id: 13, initialX: 32, initialY: 45, clusteredX: 69, clusteredY: 32, cluster: 0, annualSpend: 2300, orderFrequency: 33 },

  // Cluster 1: Bargain Seekers (Bottom-Left / Indigo)
  { id: 14, initialX: 76, initialY: 22, clusteredX: 26, clusteredY: 72, cluster: 1, annualSpend: 420, orderFrequency: 24 },
  { id: 15, initialX: 60, initialY: 35, clusteredX: 32, clusteredY: 78, cluster: 1, annualSpend: 540, orderFrequency: 28 },
  { id: 16, initialX: 84, initialY: 48, clusteredX: 22, clusteredY: 68, cluster: 1, annualSpend: 380, orderFrequency: 22 },
  { id: 17, initialX: 30, initialY: 70, clusteredX: 28, clusteredY: 82, cluster: 1, annualSpend: 610, orderFrequency: 31 },
  { id: 18, initialX: 52, initialY: 18, clusteredX: 35, clusteredY: 70, cluster: 1, annualSpend: 490, orderFrequency: 25 },
  { id: 19, initialX: 20, initialY: 32, clusteredX: 20, clusteredY: 75, cluster: 1, annualSpend: 350, orderFrequency: 20 },
  { id: 20, initialX: 65, initialY: 62, clusteredX: 38, clusteredY: 76, cluster: 1, annualSpend: 580, orderFrequency: 29 },
  { id: 21, initialX: 44, initialY: 24, clusteredX: 24, clusteredY: 80, cluster: 1, annualSpend: 410, orderFrequency: 23 },
  { id: 22, initialX: 90, initialY: 38, clusteredX: 30, clusteredY: 66, cluster: 1, annualSpend: 460, orderFrequency: 26 },
  { id: 23, initialX: 15, initialY: 55, clusteredX: 27, clusteredY: 85, cluster: 1, annualSpend: 520, orderFrequency: 27 },
  { id: 24, initialX: 38, initialY: 72, clusteredX: 34, clusteredY: 84, cluster: 1, annualSpend: 590, orderFrequency: 30 },
  { id: 25, initialX: 58, initialY: 44, clusteredX: 23, clusteredY: 74, cluster: 1, annualSpend: 390, orderFrequency: 21 },
  { id: 26, initialX: 70, initialY: 15, clusteredX: 36, clusteredY: 68, cluster: 1, annualSpend: 470, orderFrequency: 24 },

  // Cluster 2: Occasional Shoppers (Top-Left / Fuchsia)
  { id: 27, initialX: 80, initialY: 72, clusteredX: 28, clusteredY: 26, cluster: 2, annualSpend: 180, orderFrequency: 4 },
  { id: 28, initialX: 38, initialY: 85, clusteredX: 34, clusteredY: 32, cluster: 2, annualSpend: 240, orderFrequency: 6 },
  { id: 29, initialX: 62, initialY: 28, clusteredX: 22, clusteredY: 22, cluster: 2, annualSpend: 150, orderFrequency: 3 },
  { id: 30, initialX: 28, initialY: 15, clusteredX: 38, clusteredY: 28, cluster: 2, annualSpend: 290, orderFrequency: 7 },
  { id: 31, initialX: 74, initialY: 55, clusteredX: 25, clusteredY: 34, cluster: 2, annualSpend: 210, orderFrequency: 5 },
  { id: 32, initialX: 45, initialY: 42, clusteredX: 32, clusteredY: 20, cluster: 2, annualSpend: 170, orderFrequency: 3 },
  { id: 33, initialX: 86, initialY: 20, clusteredX: 40, clusteredY: 35, cluster: 2, annualSpend: 310, orderFrequency: 8 },
  { id: 34, initialX: 12, initialY: 40, clusteredX: 20, clusteredY: 28, cluster: 2, annualSpend: 130, orderFrequency: 2 },
  { id: 35, initialX: 58, initialY: 88, clusteredX: 36, clusteredY: 22, cluster: 2, annualSpend: 260, orderFrequency: 6 },
  { id: 36, initialX: 35, initialY: 62, clusteredX: 29, clusteredY: 36, cluster: 2, annualSpend: 220, orderFrequency: 5 },
  { id: 37, initialX: 48, initialY: 12, clusteredX: 33, clusteredY: 25, cluster: 2, annualSpend: 190, orderFrequency: 4 },
  { id: 38, initialX: 66, initialY: 50, clusteredX: 26, clusteredY: 30, cluster: 2, annualSpend: 230, orderFrequency: 5 },
  { id: 39, initialX: 22, initialY: 78, clusteredX: 37, clusteredY: 31, cluster: 2, annualSpend: 280, orderFrequency: 7 },
  { id: 40, initialX: 82, initialY: 34, clusteredX: 24, clusteredY: 24, cluster: 2, annualSpend: 160, orderFrequency: 3 },
];

// Available Test Emails for Lane 1 Interactive Inference
const TEST_EMAILS: TestEmail[] = [
  {
    id: 'test-1',
    tag: 'Phishing Scam',
    subject: 'Urgent Wire Transfer: $1,450,000 Payout Approval',
    sender: 'finance-wire@secure-claims-intl.biz',
    isSpam: true,
    spamProbability: 99.4,
    keyFeatures: ['"URGENT WIRE"', '"$1.45M PAYOUT"', 'Unverified DKIM', 'Bank Request'],
  },
  {
    id: 'test-2',
    tag: 'Team Calendar',
    subject: 'Sprint Review & ML Architecture Sync (Tuesday 2 PM)',
    sender: 'alex.chen@engineering-team.internal',
    isSpam: false,
    spamProbability: 0.6,
    keyFeatures: ['Valid Corporate Header', 'Calendar Invite Token', 'Whitelisted Domain'],
  },
  {
    id: 'test-3',
    tag: 'Promo Deals',
    subject: 'Congratulations! Claim Your Free $500 Gift Voucher',
    sender: 'rewards-now@vip-coupon-deals.net',
    isSpam: true,
    spamProbability: 98.8,
    keyFeatures: ['"FREE $500 VOUCHER"', '"CONGRATULATIONS"', 'Exclamation Burst'],
  },
];

export const Slide04HowEachTypeLearns: React.FC<Slide04Props> = ({
  reducedMotion = false,
}) => {
  // ----------------------------------------------------
  // MASTER INTERACTIVE STATE
  // ----------------------------------------------------
  const [mounted, setMounted] = useState(reducedMotion);
  const [activeStage, setActiveStage] = useState<number>(0); // 0 to 6 (7 total stages)
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [inspectedStage, setInspectedStage] = useState<{
    laneTitle: string;
    stage: WorkflowStage;
    accentColor: string;
  } | null>(null);

  // LANE 1 (Supervised) Specific State
  const [selectedTestEmail, setSelectedTestEmail] = useState<TestEmail>(TEST_EMAILS[0]);
  const [supervisedInferenceDone, setSupervisedInferenceDone] = useState<boolean>(false);

  // LANE 2 (Unsupervised) Specific State
  const [customerPoints, setCustomerPoints] = useState<CustomerPoint[]>(INITIAL_POINTS);
  const [hoveredPoint, setHoveredPoint] = useState<CustomerPoint | null>(null);

  // LANE 3 (Reinforcement) Specific State
  const [agentPos, setAgentPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [agentRewardScore, setAgentRewardScore] = useState<number>(20);
  const [episodeCounter, setEpisodeCounter] = useState<number>(3);

  // Entrance mount effect
  useEffect(() => {
    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  // ----------------------------------------------------
  // AUTOMATIC TIMELINE ANIMATION ENGINE
  // ----------------------------------------------------
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const advanceStage = useCallback(() => {
    setActiveStage((prev) => (prev + 1) % 7);
  }, []);

  const prevStage = useCallback(() => {
    setActiveStage((prev) => (prev === 0 ? 6 : prev - 1));
  }, []);

  const resetAll = useCallback(() => {
    setActiveStage(0);
    setSupervisedInferenceDone(false);
    setAgentPos({ x: 0, y: 0 });
    setAgentRewardScore(0);
    setEpisodeCounter(1);
  }, []);

  // Interval-driven playback
  useEffect(() => {
    if (!isPlaying || reducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const intervalDuration = Math.round(3600 / playbackSpeed);
    timerRef.current = setInterval(() => {
      advanceStage();
    }, intervalDuration);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playbackSpeed, advanceStage, reducedMotion]);

  // Synchronize dynamic visual state with active stage changes
  useEffect(() => {
    // Lane 1: Inference flag
    if (activeStage >= 5) {
      setSupervisedInferenceDone(true);
    } else {
      setSupervisedInferenceDone(false);
    }

    // Lane 3: Reinforcement Agent Position & Feedback
    if (activeStage === 0 || activeStage === 1) {
      setAgentPos({ x: 0, y: 0 });
    } else if (activeStage === 2) {
      // Takes action: Moves to (1, 0)
      setAgentPos({ x: 1, y: 0 });
    } else if (activeStage === 3) {
      // Moves towards crystal: (2, 1)
      setAgentPos({ x: 2, y: 1 });
    } else if (activeStage === 4) {
      // Reaches energy crystal: (3, 2)
      setAgentPos({ x: 3, y: 2 });
      setAgentRewardScore((prev) => prev + 10);
    } else if (activeStage === 5) {
      // Q-value update & learning
      setAgentPos({ x: 3, y: 2 });
    } else if (activeStage === 6) {
      // Episode loop increment
      setEpisodeCounter((prev) => prev + 1);
    }
  }, [activeStage]);

  // Function to randomize / reshuffle customer points for Lane 2
  const handleReshuffleCustomers = useCallback(() => {
    setCustomerPoints((prev) =>
      prev.map((pt) => ({
        ...pt,
        initialX: Math.round(14 + Math.random() * 72),
        initialY: Math.round(14 + Math.random() * 72),
      }))
    );
  }, []);

  // Manual step move for RL Agent
  const handleManualStepAgent = useCallback(() => {
    setAgentPos((prev) => {
      const nextX = (prev.x + 1) % 4;
      const nextY = nextX === 0 ? (prev.y + 1) % 4 : prev.y;
      if (nextX === 3 && nextY === 2) {
        setAgentRewardScore((s) => s + 10);
      }
      return { x: nextX, y: nextY };
    });
  }, []);

  return (
    <div className="relative pointer-events-auto w-full h-full overflow-hidden select-none flex flex-col justify-between">
      {/* ========================================================
          BACKGROUND AMBIENT LIGHT MESH (CYAN / VIOLET / TEAL)
          ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div
          className="absolute -top-[12%] left-[6%] w-[40vw] h-[45vh] rounded-full blur-[120px] opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-[18%] left-[42%] w-[38vw] h-[45vh] rounded-full blur-[140px] opacity-22"
          style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-[12%] right-[6%] w-[44vw] h-[48vh] rounded-full blur-[130px] opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(52, 211, 153, 0.38) 0%, transparent 70%)' }}
        />
      </div>

      {/* ========================================================
          MAIN INNER CONTENT WRAPPER
          ======================================================== */}
      <div className="relative z-10 w-full max-w-[1780px] mx-auto px-[clamp(16px,min(3.8vw,5vh),80px)] py-[clamp(6px,1.2vh,16px)] flex-1 min-h-0 flex flex-col justify-between">
        
        {/* ========================================================
            SLIDE HEADER & MASTER INTERACTIVE CONTROLLER
            ======================================================== */}
        <div
          className="shrink-0 mb-[clamp(6px,1.2vh,14px)] transition-all duration-700 ease-out"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(-12px)',
          }}
        >
          {/* Header Row: Pills + Presenter Tag + Master Controller */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-[clamp(4px,0.7vh,8px)]">
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-mono tracking-wider text-cyan-300 whitespace-nowrap"
                style={{
                  background: 'rgba(12, 28, 54, 0.65)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(56, 189, 248, 0.38)',
                  boxShadow: '0 0 16px rgba(56, 189, 248, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
                }}
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#38bdf8]" />
                <span>SLIDE 4 — PAGE 4</span>
              </div>

              <div
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-mono tracking-wide text-zinc-300 whitespace-nowrap"
                style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                }}
              >
                <span className="text-zinc-500">PRESENTER:</span>
                <span className="text-white font-medium">Shajedul Islam</span>
                <span className="text-zinc-500">(263-15-252)</span>
              </div>

              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-mono uppercase tracking-wider text-emerald-300"
                style={{
                  background: 'rgba(6, 44, 34, 0.55)',
                  border: '1px solid rgba(52, 211, 153, 0.35)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Code-Powered Simulation</span>
              </div>
            </div>

            {/* STREAMLINED COMPACT CONTROLS (NO OUTER ROUNDED GLASS CARD) */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Play / Pause Toggle Button */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`p-1.5 rounded-lg transition-all duration-200 cursor-pointer active:scale-95 ${
                  isPlaying
                    ? 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 shadow-[0_0_8px_rgba(239,68,68,0.25)]'
                    : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 shadow-[0_0_8px_rgba(34,197,94,0.25)]'
                }`}
                title={isPlaying ? 'Pause' : 'Play All'}
                aria-label={isPlaying ? 'Pause' : 'Play All'}
              >
                {isPlaying ? (
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                )}
              </button>

              {/* Prev / Next Stage Compact Step */}
              <div className="flex items-center rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 px-1 py-0.5 transition-colors">
                <button
                  onClick={prevStage}
                  className="p-1 rounded hover:bg-white/15 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Previous Stage"
                  aria-label="Previous Stage"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>

                <span className="px-1.5 text-[11px] font-mono text-cyan-300 font-semibold tabular-nums select-none">
                  {activeStage + 1}/7
                </span>

                <button
                  onClick={advanceStage}
                  className="p-1 rounded hover:bg-white/15 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Next Stage"
                  aria-label="Next Stage"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>

              {/* Replay Icon Button */}
              <button
                onClick={resetAll}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 transition-colors cursor-pointer active:scale-95"
                title="Restart simulation from Stage 1"
                aria-label="Replay"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>

              {/* Speed Toggle Button (Click to toggle between 1x and 1.5x) */}
              <button
                onClick={() => setPlaybackSpeed((s) => (s === 1 ? 1.5 : 1))}
                className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[10.5px] font-mono font-bold text-cyan-300 border border-white/10 transition-colors cursor-pointer active:scale-95"
                title="Toggle Speed (1x / 1.5x)"
                aria-label="Toggle Speed"
              >
                {playbackSpeed}x
              </button>
            </div>
          </div>

          {/* Title & Concise Educational Lead */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <h1
                className="font-extrabold tracking-tight leading-[1.08] text-white"
                style={{ fontSize: 'clamp(22px, min(3vw, 4.2vh), 46px)' }}
              >
                <span>How the Three Types of </span>
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
                  Machine Learning Work
                </span>
              </h1>
              <p
                className="text-slate-300/90 mt-[clamp(2px,0.4vh,5px)] font-normal leading-relaxed"
                style={{ fontSize: 'clamp(11px, min(0.9vw, 1.45vh), 14.5px)' }}
              >
                Interactive operational workflows: Supervised trains from answered examples, Unsupervised clusters latent structures, and Reinforcement optimizes through feedback loops.
              </p>
            </div>

            {/* View Mode Tabs (All 3 / Focus on Lane) */}
            <div
              className="flex items-center gap-1 p-1 rounded-xl shrink-0"
              style={{
                background: 'rgba(10, 18, 38, 0.55)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              {[
                { id: 'all', label: 'All 3 Lanes' },
                { id: 'supervised', label: 'Supervised' },
                { id: 'unsupervised', label: 'Unsupervised' },
                { id: 'reinforcement', label: 'Reinforcement' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setViewMode(tab.id as ViewMode)}
                  className={`px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-lg transition-all duration-200 cursor-pointer ${
                    viewMode === tab.id
                      ? 'bg-white/15 text-white font-semibold shadow-sm border border-white/20'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================
            THE THREE INTERACTIVE WORKFLOW LANES (MAIN SECTION)
            ======================================================== */}
        <div
          className={`grid gap-[clamp(10px,1.3vw,18px)] flex-1 min-h-0 items-stretch transition-all duration-700 delay-100 ${
            viewMode === 'all'
              ? 'grid-cols-1 lg:grid-cols-3'
              : 'grid-cols-1'
          }`}
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(16px)',
          }}
        >
          {/* ======================================================
              LANE 01 — SUPERVISED LEARNING (ELECTRIC BLUE / CYAN)
              ====================================================== */}
          {(viewMode === 'all' || viewMode === 'supervised') && (
            <div
              className="relative rounded-3xl p-[1.25px] transition-all duration-300 flex flex-col flex-1 min-h-0 overflow-hidden"
              style={{
                background:
                  activeStage <= 4
                    ? 'linear-gradient(145deg, rgba(56, 189, 248, 0.75) 0%, rgba(37, 99, 235, 0.35) 45%, rgba(15, 23, 42, 0.6) 100%)'
                    : 'linear-gradient(145deg, rgba(56, 189, 248, 0.95) 0%, rgba(6, 182, 212, 0.5) 45%, rgba(37, 99, 235, 0.4) 100%)',
                boxShadow:
                  '0 20px 48px -12px rgba(2, 6, 23, 0.75), 0 0 32px -8px rgba(56, 189, 248, 0.28)',
              }}
            >
              {/* Inner Frosted Glass Card Body */}
              <div
                className="relative rounded-[22.75px] overflow-hidden p-[clamp(10px,1.3vw,16px)] flex-1 min-h-0 flex flex-col justify-between"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(14, 28, 56, 0.88) 0%, rgba(8, 16, 36, 0.85) 60%, rgba(4, 9, 24, 0.92) 100%)',
                  backdropFilter: 'blur(28px) saturate(160%)',
                }}
              >
                {/* Luminous cyan left specular sheen */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse 40% 60% at 0% 0%, rgba(56, 189, 248, 0.22) 0%, transparent 75%)',
                  }}
                  aria-hidden="true"
                />

                {/* Lane Top Header */}
                <div className="relative z-10 shrink-0 mb-1.5">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 rounded-lg text-xs font-mono font-bold text-cyan-300 bg-cyan-950/70 border border-cyan-400/40">
                        01
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        Supervised Learning
                      </h2>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold text-cyan-300 bg-cyan-950/80 border border-cyan-400/30">
                      Answered Examples
                    </span>
                  </div>

                  {/* Subtitle / Real World Example */}
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span className="font-mono text-cyan-200/90 flex items-center gap-1.5 text-[11.5px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#38bdf8]" />
                      Example: Email Spam Detection
                    </span>
                    <span className="text-[10.5px] font-mono text-slate-400">
                      Phase: {activeStage <= 4 ? 'Training Mode' : 'Inference Mode'}
                    </span>
                  </div>
                </div>

                {/* ANIMATED INTERACTIVE WORKFLOW CANVAS (LANE 1) */}
                <div
                  className="relative z-10 flex-1 min-h-[145px] max-h-[225px] rounded-2xl overflow-hidden p-2.5 flex flex-col justify-between my-1"
                  style={{
                    background: 'rgba(6, 14, 30, 0.65)',
                    border: '1px solid rgba(56, 189, 248, 0.22)',
                    boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.08)',
                  }}
                >
                  {/* Top Bar: Data Stream Header + Unseen Email Quick Switcher */}
                  <div className="flex items-center justify-between gap-1.5 text-[10.5px] font-mono">
                    <span className="text-slate-400 flex items-center gap-1">
                      <svg className="w-3 h-3 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {activeStage <= 4 ? 'TRAINING DATASET' : 'NEW UNSEEN EMAIL'}
                    </span>

                    {/* Interactive Selector for Test Emails */}
                    <div className="flex items-center gap-1">
                      {TEST_EMAILS.map((em) => (
                        <button
                          key={em.id}
                          onClick={() => setSelectedTestEmail(em)}
                          className={`px-1.5 py-0.5 rounded text-[9.5px] transition-colors cursor-pointer ${
                            selectedTestEmail.id === em.id
                              ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/40 font-bold'
                              : 'text-slate-400 hover:text-white bg-white/5'
                          }`}
                          title={`Test Email: ${em.subject}`}
                        >
                          {em.tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Center Visual Arena: Flowing Data Packet into Algorithm Node */}
                  <div className="relative flex items-center justify-between py-1 px-1">
                    {/* Left: Input Packet (Labeled Training vs Unlabeled Unseen) */}
                    <div
                      className={`relative z-10 p-2 rounded-xl transition-all duration-500 max-w-[48%] ${
                        activeStage >= 5
                          ? 'border border-cyan-400 bg-cyan-950/85 shadow-[0_0_18px_rgba(56,189,248,0.45)]'
                          : 'border border-blue-400/40 bg-blue-950/65'
                      }`}
                    >
                      <div className="text-[9.5px] font-mono text-cyan-300 flex items-center justify-between gap-1.5">
                        <span className="font-bold">{activeStage >= 5 ? 'UNSEEN EMAIL' : 'TRAINING SAMPLE'}</span>
                        {activeStage < 5 ? (
                          <span className="text-[8.5px] px-1 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-500/30 font-bold">
                            TAG: SPAM
                          </span>
                        ) : (
                          <span className="text-[8.5px] px-1 py-0.2 rounded bg-amber-950 text-amber-300 border border-amber-500/30 font-bold animate-pulse">
                            NO LABEL
                          </span>
                        )}
                      </div>
                      <p className="text-[10.5px] text-white truncate font-medium mt-0.5 leading-tight">
                        {activeStage >= 5 ? selectedTestEmail.subject : 'Win $10,000 cash prize instantly!'}
                      </p>
                    </div>

                    {/* Animated SVG Dataflow Arrow Connector */}
                    <div className="flex-1 flex items-center justify-center px-1">
                      <svg className="w-full h-8" viewBox="0 0 100 24" fill="none">
                        <line x1="5" y1="12" x2="85" y2="12" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="2" strokeDasharray="3 3" />
                        <circle cx={15 + ((activeStage * 12) % 70)} cy="12" r="3.5" fill="#38BDF8">
                          <animate attributeName="opacity" values="0.4;1;0.4" dur="1.2s" repeatCount="indefinite" />
                        </circle>
                        <polygon points="85 8 95 12 85 16" fill="#38BDF8" />
                      </svg>
                    </div>

                    {/* Right: Neural Classifier / Training Algorithm Node */}
                    <div
                      className={`px-3 py-2 rounded-xl text-center border transition-all duration-500 ${
                        activeStage >= 4
                          ? 'border-cyan-400/80 bg-cyan-900/40 shadow-[0_0_22px_rgba(56,189,248,0.35)]'
                          : 'border-white/15 bg-white/5'
                      }`}
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 mx-auto mb-1 animate-pulse shadow-[0_0_8px_#38bdf8]" />
                      <div className="text-[11px] font-bold text-white leading-tight">
                        {activeStage < 4 ? 'Training Algorithm' : 'Trained Model'}
                      </div>
                      <div className="text-[9.5px] font-mono text-cyan-300/80">
                        {activeStage < 4 ? 'Loss Minimization' : 'Weights Ready'}
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Prediction Output Display */}
                  <div
                    className="rounded-xl px-2.5 py-1.5 flex items-center justify-between text-xs transition-all duration-500"
                    style={{
                      background: supervisedInferenceDone
                        ? selectedTestEmail.isSpam
                          ? 'rgba(127, 29, 29, 0.45)'
                          : 'rgba(6, 78, 59, 0.45)'
                        : 'rgba(15, 23, 42, 0.5)',
                      border: supervisedInferenceDone
                        ? selectedTestEmail.isSpam
                          ? '1px solid rgba(244, 63, 94, 0.5)'
                          : '1px solid rgba(52, 211, 153, 0.5)'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-[10px] text-slate-400">PREDICTION:</span>
                      {supervisedInferenceDone ? (
                        <span
                          className={`font-bold uppercase tracking-wider text-[11px] ${
                            selectedTestEmail.isSpam ? 'text-rose-300' : 'text-emerald-300'
                          }`}
                        >
                          {selectedTestEmail.isSpam ? '⛔ SPAM DETECTED' : '✓ NOT SPAM (INBOX)'}
                        </span>
                      ) : (
                        <span className="text-slate-400 italic text-[10.5px]">Awaiting unseen email...</span>
                      )}
                    </div>

                    {supervisedInferenceDone && (
                      <span className="font-mono text-[10.5px] text-cyan-300 font-semibold">
                        {selectedTestEmail.spamProbability}% Probability
                      </span>
                    )}
                  </div>
                </div>

                {/* INTERACTIVE SEQUENTIAL STAGE PIPELINE (CLICKABLE NODES) */}
                <div className="relative z-10 shrink-0 mt-1">
                  <div className="text-[10px] font-mono text-slate-400 mb-1 flex items-center justify-between">
                    <span>WORKFLOW PIPELINE (CLICK TO INSPECT)</span>
                    <span className="text-cyan-400">Step {activeStage + 1} of 7</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {SUPERVISED_STAGES.map((stg, idx) => {
                      const isActive = activeStage === idx;
                      const isCompleted = activeStage > idx;
                      return (
                        <button
                          key={stg.id}
                          onClick={() =>
                            setInspectedStage({
                              laneTitle: 'Supervised Learning',
                              stage: stg,
                              accentColor: '#38BDF8',
                            })
                          }
                          className={`group relative py-1 px-1 rounded-lg text-center transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'bg-cyan-500/25 border border-cyan-400 text-white shadow-[0_0_12px_rgba(56,189,248,0.4)] scale-105 z-10'
                              : isCompleted
                              ? 'bg-cyan-950/40 border border-cyan-500/20 text-cyan-200'
                              : 'bg-white/5 border border-white/10 text-slate-400 hover:border-white/20'
                          }`}
                          title={`${stg.title}: Click for detailed explanation`}
                        >
                          <div className="text-[10px] font-mono font-bold leading-none mb-0.5">
                            {isCompleted ? '✓' : idx + 1}
                          </div>
                          <div className="text-[8.5px] font-medium leading-tight truncate">
                            {stg.title.split(' ')[0]}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Stage Current Detail Card */}
                <div className="relative z-10 shrink-0 mt-1.5 p-2 rounded-xl bg-cyan-950/30 border border-cyan-400/20">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-cyan-300 mb-0.5">
                    <span>
                      Stage {activeStage + 1}: {SUPERVISED_STAGES[activeStage]?.title}
                    </span>
                    <span className="text-[9.5px] text-slate-400 font-mono">Overview</span>
                  </div>
                  <p className="text-[10.5px] text-slate-300 leading-snug">
                    {SUPERVISED_STAGES[activeStage]?.shortDesc}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================
              LANE 02 — UNSUPERVISED LEARNING (PURPLE / VIOLET)
              ====================================================== */}
          {(viewMode === 'all' || viewMode === 'unsupervised') && (
            <div
              className="relative rounded-3xl p-[1.25px] transition-all duration-300 flex flex-col flex-1 min-h-0 overflow-hidden"
              style={{
                background:
                  activeStage >= 3
                    ? 'linear-gradient(145deg, rgba(168, 85, 247, 0.95) 0%, rgba(139, 92, 246, 0.45) 45%, rgba(192, 132, 252, 0.35) 100%)'
                    : 'linear-gradient(145deg, rgba(168, 85, 247, 0.7) 0%, rgba(99, 102, 241, 0.35) 45%, rgba(15, 23, 42, 0.6) 100%)',
                boxShadow:
                  '0 20px 48px -12px rgba(2, 6, 23, 0.75), 0 0 32px -8px rgba(168, 85, 247, 0.28)',
              }}
            >
              {/* Inner Frosted Glass Card Body */}
              <div
                className="relative rounded-[22.75px] overflow-hidden p-[clamp(10px,1.3vw,16px)] flex-1 min-h-0 flex flex-col justify-between"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(24, 16, 48, 0.88) 0%, rgba(16, 11, 36, 0.85) 60%, rgba(9, 5, 24, 0.92) 100%)',
                  backdropFilter: 'blur(28px) saturate(160%)',
                }}
              >
                {/* Luminous purple left specular sheen */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse 40% 60% at 0% 0%, rgba(168, 85, 247, 0.22) 0%, transparent 75%)',
                  }}
                  aria-hidden="true"
                />

                {/* Lane Top Header */}
                <div className="relative z-10 shrink-0 mb-1.5">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 rounded-lg text-xs font-mono font-bold text-purple-300 bg-purple-950/70 border border-purple-400/40">
                        02
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        Unsupervised Learning
                      </h2>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold text-purple-300 bg-purple-950/80 border border-purple-400/30">
                      Discovers Patterns
                    </span>
                  </div>

                  {/* Subtitle / Real World Example */}
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span className="font-mono text-purple-200/90 flex items-center gap-1.5 text-[11.5px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_6px_#c084fc]" />
                      Example: Customer Segmentation
                    </span>
                    <button
                      onClick={handleReshuffleCustomers}
                      className="text-[10px] font-mono text-purple-300 hover:text-white underline decoration-dotted cursor-pointer"
                    >
                      Reshuffle Data
                    </button>
                  </div>
                </div>

                {/* ANIMATED DYNAMIC 2D CLUSTERING SCATTERPLOT CANVAS */}
                <div
                  className="relative z-10 flex-1 min-h-[145px] max-h-[225px] rounded-2xl overflow-hidden p-2 flex flex-col justify-between my-1"
                  style={{
                    background: 'rgba(14, 8, 28, 0.65)',
                    border: '1px solid rgba(168, 85, 247, 0.22)',
                    boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.08)',
                  }}
                >
                  {/* Scatterplot Coordinate Space Area */}
                  <div className="relative w-full flex-1 min-h-[105px] overflow-hidden">
                    {/* SVG Coordinate Grid Lines & Hulls */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <line x1="8" y1="92" x2="92" y2="92" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                      <line x1="8" y1="8" x2="8" y2="92" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                      <line x1="50" y1="8" x2="50" y2="92" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 2" strokeWidth="0.5" />
                      <line x1="8" y1="50" x2="92" y2="50" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 2" strokeWidth="0.5" />

                      {/* Cluster Convex Boundary Hulls (appear at stages 5 and 6) */}
                      {activeStage >= 4 && (
                        <g className="transition-opacity duration-700">
                          {/* Group A Hull (VIP) */}
                          <ellipse cx="77" cy="27" rx="15" ry="12" fill="rgba(192, 132, 252, 0.14)" stroke="rgba(192, 132, 252, 0.5)" strokeWidth="0.8" />
                          {/* Group B Hull (Value) */}
                          <ellipse cx="28" cy="76" rx="14" ry="12" fill="rgba(129, 140, 248, 0.14)" stroke="rgba(129, 140, 248, 0.5)" strokeWidth="0.8" />
                          {/* Group C Hull (Casual) */}
                          <ellipse cx="30" cy="28" rx="14" ry="11" fill="rgba(232, 121, 249, 0.14)" stroke="rgba(232, 121, 249, 0.5)" strokeWidth="0.8" />
                        </g>
                      )}
                    </svg>

                    {/* Customer Data Points (Smooth CSS Transitions) */}
                    {customerPoints.map((pt) => {
                      const isClustered = activeStage >= 4;
                      const posX = isClustered ? pt.clusteredX : pt.initialX;
                      const posY = isClustered ? pt.clusteredY : pt.initialY;

                      let dotColor = '#94A3B8';
                      let dotGlow = 'none';

                      if (isClustered) {
                        if (pt.cluster === 0) {
                          dotColor = '#C084FC'; // Group A (VIP)
                          dotGlow = '0 0 6px #c084fc';
                        } else if (pt.cluster === 1) {
                          dotColor = '#818CF8'; // Group B (Value)
                          dotGlow = '0 0 6px #818cf8';
                        } else {
                          dotColor = '#E879F9'; // Group C (Casual)
                          dotGlow = '0 0 6px #e879f9';
                        }
                      }

                      return (
                        <div
                          key={pt.id}
                          onMouseEnter={() => setHoveredPoint(pt)}
                          onMouseLeave={() => setHoveredPoint(null)}
                          className="absolute rounded-full transition-all duration-700 ease-out cursor-pointer hover:scale-150 z-10"
                          style={{
                            left: `${posX}%`,
                            top: `${posY}%`,
                            width: hoveredPoint?.id === pt.id ? '8px' : '5px',
                            height: hoveredPoint?.id === pt.id ? '8px' : '5px',
                            backgroundColor: dotColor,
                            boxShadow: dotGlow,
                            transform: 'translate(-50%, -50%)',
                          }}
                        />
                      );
                    })}

                    {/* Hover Tooltip Telemetry */}
                    {hoveredPoint && (
                      <div className="absolute top-1 left-2 z-30 px-2 py-1 rounded bg-black/85 border border-purple-400 text-[9.5px] font-mono text-purple-200">
                        Spend: ${hoveredPoint.annualSpend} • Orders: {hoveredPoint.orderFrequency}/yr
                      </div>
                    )}
                  </div>

                  {/* Discovered Cluster Labels & Legend */}
                  <div className="flex items-center justify-between gap-1 pt-1 border-t border-white/10 text-[9.5px] font-mono">
                    <span className="flex items-center gap-1 text-[#C084FC]">
                      <span className="w-2 h-2 rounded-full bg-[#C084FC]" />
                      Group A: VIPs
                    </span>
                    <span className="flex items-center gap-1 text-[#818CF8]">
                      <span className="w-2 h-2 rounded-full bg-[#818CF8]" />
                      Group B: Bargain
                    </span>
                    <span className="flex items-center gap-1 text-[#E879F9]">
                      <span className="w-2 h-2 rounded-full bg-[#E879F9]" />
                      Group C: Casual
                    </span>
                  </div>
                </div>

                {/* INTERACTIVE SEQUENTIAL STAGE PIPELINE (CLICKABLE NODES) */}
                <div className="relative z-10 shrink-0 mt-1">
                  <div className="text-[10px] font-mono text-slate-400 mb-1 flex items-center justify-between">
                    <span>WORKFLOW PIPELINE (CLICK TO INSPECT)</span>
                    <span className="text-purple-400">Step {activeStage + 1} of 7</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {UNSUPERVISED_STAGES.map((stg, idx) => {
                      const isActive = activeStage === idx;
                      const isCompleted = activeStage > idx;
                      return (
                        <button
                          key={stg.id}
                          onClick={() =>
                            setInspectedStage({
                              laneTitle: 'Unsupervised Learning',
                              stage: stg,
                              accentColor: '#A855F7',
                            })
                          }
                          className={`group relative py-1 px-1 rounded-lg text-center transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'bg-purple-500/25 border border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.4)] scale-105 z-10'
                              : isCompleted
                              ? 'bg-purple-950/40 border border-purple-500/20 text-purple-200'
                              : 'bg-white/5 border border-white/10 text-slate-400 hover:border-white/20'
                          }`}
                          title={`${stg.title}: Click for detailed explanation`}
                        >
                          <div className="text-[10px] font-mono font-bold leading-none mb-0.5">
                            {isCompleted ? '✓' : idx + 1}
                          </div>
                          <div className="text-[8.5px] font-medium leading-tight truncate">
                            {stg.title.split(' ')[0]}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Stage Current Detail Card */}
                <div className="relative z-10 shrink-0 mt-1.5 p-2 rounded-xl bg-purple-950/30 border border-purple-400/20">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-purple-300 mb-0.5">
                    <span>
                      Stage {activeStage + 1}: {UNSUPERVISED_STAGES[activeStage]?.title}
                    </span>
                    <span className="text-[9.5px] text-slate-400 font-mono">Overview</span>
                  </div>
                  <p className="text-[10.5px] text-slate-300 leading-snug">
                    {UNSUPERVISED_STAGES[activeStage]?.shortDesc}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================
              LANE 03 — REINFORCEMENT LEARNING (EMERALD / TEAL)
              ====================================================== */}
          {(viewMode === 'all' || viewMode === 'reinforcement') && (
            <div
              className="relative rounded-3xl p-[1.25px] transition-all duration-300 flex flex-col flex-1 min-h-0 overflow-hidden"
              style={{
                background:
                  activeStage >= 4
                    ? 'linear-gradient(145deg, rgba(52, 211, 153, 0.95) 0%, rgba(20, 184, 166, 0.45) 45%, rgba(16, 185, 129, 0.35) 100%)'
                    : 'linear-gradient(145deg, rgba(52, 211, 153, 0.7) 0%, rgba(13, 148, 136, 0.35) 45%, rgba(15, 23, 42, 0.6) 100%)',
                boxShadow:
                  '0 20px 48px -12px rgba(2, 6, 23, 0.75), 0 0 32px -8px rgba(52, 211, 153, 0.28)',
              }}
            >
              {/* Inner Frosted Glass Card Body */}
              <div
                className="relative rounded-[22.75px] overflow-hidden p-[clamp(10px,1.3vw,16px)] flex-1 min-h-0 flex flex-col justify-between"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(10, 32, 28, 0.88) 0%, rgba(6, 22, 20, 0.85) 60%, rgba(3, 14, 12, 0.92) 100%)',
                  backdropFilter: 'blur(28px) saturate(160%)',
                }}
              >
                {/* Luminous emerald left specular sheen */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse 40% 60% at 0% 0%, rgba(52, 211, 153, 0.22) 0%, transparent 75%)',
                  }}
                  aria-hidden="true"
                />

                {/* Lane Top Header */}
                <div className="relative z-10 shrink-0 mb-1.5">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 rounded-lg text-xs font-mono font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-400/40">
                        03
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        Reinforcement Learning
                      </h2>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-400/30">
                      Actions & Feedback
                    </span>
                  </div>

                  {/* Subtitle / Real World Example */}
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span className="font-mono text-emerald-200/90 flex items-center gap-1.5 text-[11.5px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                      Example: Game-Playing AI
                    </span>
                    <button
                      onClick={handleManualStepAgent}
                      className="text-[10px] font-mono text-emerald-300 hover:text-white underline decoration-dotted cursor-pointer"
                    >
                      Step Move
                    </button>
                  </div>
                </div>

                {/* ANIMATED INTERACTIVE CYBER-GRID GAME ARENA */}
                <div
                  className="relative z-10 flex-1 min-h-[145px] max-h-[225px] rounded-2xl overflow-hidden p-2 flex flex-col justify-between my-1"
                  style={{
                    background: 'rgba(5, 20, 18, 0.65)',
                    border: '1px solid rgba(52, 211, 153, 0.22)',
                    boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.08)',
                  }}
                >
                  {/* Cyber Grid (4x4 matrix) */}
                  <div className="relative flex-1 flex items-center justify-center">
                    <div className="grid grid-cols-4 gap-1.5 w-full max-w-[190px] aspect-square">
                      {Array.from({ length: 16 }).map((_, cellIdx) => {
                        const cellX = cellIdx % 4;
                        const cellY = Math.floor(cellIdx / 4);

                        const isAgentHere = agentPos.x === cellX && agentPos.y === cellY;
                        const isGoalCell = cellX === 3 && cellY === 2;
                        const isHazardCell = cellX === 1 && cellY === 1;

                        return (
                          <div
                            key={cellIdx}
                            className={`relative rounded-lg flex items-center justify-center text-[10px] transition-all duration-300 ${
                              isHazardCell
                                ? 'bg-rose-950/50 border border-rose-500/40 text-rose-300'
                                : isGoalCell
                                ? 'bg-emerald-900/60 border border-emerald-400/60 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.3)]'
                                : 'bg-white/5 border border-white/10 text-slate-500'
                            }`}
                          >
                            {/* Hazard Indicator */}
                            {isHazardCell && <span className="text-[9.5px] font-mono">⚠ -5</span>}

                            {/* Goal Energy Crystal */}
                            {isGoalCell && (
                              <div className="flex flex-col items-center">
                                <span className="text-[11px] animate-pulse">💎</span>
                                <span className="text-[8px] font-mono font-bold leading-none text-emerald-300">+10</span>
                              </div>
                            )}

                            {/* Autonomous Agent Token */}
                            {isAgentHere && (
                              <div
                                className="absolute inset-1 rounded-md bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white font-bold text-[9.5px] shadow-[0_0_12px_#34d399] animate-bounce z-20"
                                title="Autonomous AI Agent"
                              >
                                AI
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* SVG Closed Feedback Loop Animated Indicator */}
                    <div className="absolute right-1 top-1 bottom-1 w-6 pointer-events-none flex flex-col items-center justify-between text-emerald-400/80">
                      <svg className="h-full w-6" viewBox="0 0 24 100" fill="none">
                        <path
                          d="M 12 90 C 22 70, 22 30, 12 10"
                          stroke="rgba(52, 211, 153, 0.5)"
                          strokeWidth="2"
                          strokeDasharray="3 3"
                        />
                        <polygon points="8 15 12 5 16 15" fill="#34D399" />
                      </svg>
                    </div>
                  </div>

                  {/* Reinforcement Metrics / Reward Banner */}
                  <div className="flex items-center justify-between text-xs px-2 py-1 rounded-xl bg-emerald-950/50 border border-emerald-500/25">
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-[9.5px] text-slate-400">REWARD SCORE:</span>
                      <span className="font-bold text-emerald-300">+{agentRewardScore} pts</span>
                    </div>

                    <div className="text-[10px] font-mono text-teal-300">
                      Policy Win Rate: {Math.min(98, 65 + episodeCounter * 7)}%
                    </div>
                  </div>
                </div>

                {/* INTERACTIVE SEQUENTIAL STAGE PIPELINE (CLICKABLE NODES) */}
                <div className="relative z-10 shrink-0 mt-1">
                  <div className="text-[10px] font-mono text-slate-400 mb-1 flex items-center justify-between">
                    <span>WORKFLOW PIPELINE (CLICK TO INSPECT)</span>
                    <span className="text-emerald-400">Step {activeStage + 1} of 7</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {REINFORCEMENT_STAGES.map((stg, idx) => {
                      const isActive = activeStage === idx;
                      const isCompleted = activeStage > idx;
                      return (
                        <button
                          key={stg.id}
                          onClick={() =>
                            setInspectedStage({
                              laneTitle: 'Reinforcement Learning',
                              stage: stg,
                              accentColor: '#34D399',
                            })
                          }
                          className={`group relative py-1 px-1 rounded-lg text-center transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'bg-emerald-500/25 border border-emerald-400 text-white shadow-[0_0_12px_rgba(52,211,153,0.4)] scale-105 z-10'
                              : isCompleted
                              ? 'bg-emerald-950/40 border border-emerald-500/20 text-emerald-200'
                              : 'bg-white/5 border border-white/10 text-slate-400 hover:border-white/20'
                          }`}
                          title={`${stg.title}: Click for detailed explanation`}
                        >
                          <div className="text-[10px] font-mono font-bold leading-none mb-0.5">
                            {isCompleted ? '✓' : idx === 6 ? '↺' : idx + 1}
                          </div>
                          <div className="text-[8.5px] font-medium leading-tight truncate">
                            {stg.title.split(' ')[0]}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Stage Current Detail Card */}
                <div className="relative z-10 shrink-0 mt-1.5 p-2 rounded-xl bg-emerald-950/30 border border-emerald-400/20">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-300 mb-0.5">
                    <span>
                      Stage {activeStage + 1}: {REINFORCEMENT_STAGES[activeStage]?.title}
                    </span>
                    <span className="text-[9.5px] text-slate-400 font-mono">Overview</span>
                  </div>
                  <p className="text-[10.5px] text-slate-300 leading-snug">
                    {REINFORCEMENT_STAGES[activeStage]?.shortDesc}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================
            CORE MANDATORY EDUCATIONAL TAKEAWAYS BANNER (BOTTOM)
            SUPERVISED = LEARNS FROM ANSWERED EXAMPLES.
            UNSUPERVISED = DISCOVERS HIDDEN PATTERNS.
            REINFORCEMENT = LEARNS THROUGH ACTIONS AND FEEDBACK.
            ======================================================== */}
        <div
          className="shrink-0 mt-[clamp(6px,1.2vh,14px)] rounded-2xl p-[1px] transition-all duration-500"
          style={{
            background:
              'linear-gradient(90deg, rgba(56, 189, 248, 0.45) 0%, rgba(168, 85, 247, 0.45) 50%, rgba(52, 211, 153, 0.45) 100%)',
            boxShadow: '0 12px 30px -10px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div
            className="rounded-[15px] px-[clamp(12px,1.8vw,24px)] py-[clamp(6px,1.1vh,12px)] flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left"
            style={{
              background: 'rgba(8, 14, 30, 0.92)',
              backdropFilter: 'blur(24px)',
            }}
          >
            {/* Statement 1: SUPERVISED */}
            <div className="flex-1 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0 shadow-[0_0_8px_#38bdf8]" />
              <div>
                <span className="text-cyan-300 font-bold font-mono text-xs sm:text-[12.5px] tracking-wide block">
                  SUPERVISED LEARNING
                </span>
                <span className="text-white font-semibold text-xs sm:text-[13px]">
                  Learns from Answered Examples.
                </span>
              </div>
            </div>

            <div className="hidden md:block w-[1px] h-7 bg-white/15" />

            {/* Statement 2: UNSUPERVISED */}
            <div className="flex-1 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 shrink-0 shadow-[0_0_8px_#c084fc]" />
              <div>
                <span className="text-purple-300 font-bold font-mono text-xs sm:text-[12.5px] tracking-wide block">
                  UNSUPERVISED LEARNING
                </span>
                <span className="text-white font-semibold text-xs sm:text-[13px]">
                  Discovers Hidden Patterns.
                </span>
              </div>
            </div>

            <div className="hidden md:block w-[1px] h-7 bg-white/15" />

            {/* Statement 3: REINFORCEMENT */}
            <div className="flex-1 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_#34d399]" />
              <div>
                <span className="text-emerald-300 font-bold font-mono text-xs sm:text-[12.5px] tracking-wide block">
                  REINFORCEMENT LEARNING
                </span>
                <span className="text-white font-semibold text-xs sm:text-[13px]">
                  Learns Through Actions & Feedback.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          INTERACTIVE STAGE INSPECTION MODAL (DEEP DIVE DRAWER)
          ======================================================== */}
      {inspectedStage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md transition-opacity"
          onClick={() => setInspectedStage(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl p-6 overflow-hidden border border-white/20 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(6, 12, 28, 0.98) 100%)',
              backdropFilter: 'blur(32px)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase mb-1.5"
                  style={{
                    color: inspectedStage.accentColor,
                    backgroundColor: `${inspectedStage.accentColor}18`,
                    border: `1px solid ${inspectedStage.accentColor}40`,
                  }}
                >
                  {inspectedStage.laneTitle} • Stage {inspectedStage.stage.number}
                </span>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {inspectedStage.stage.title}
                </h3>
              </div>

              <button
                onClick={() => setInspectedStage(null)}
                className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Close modal (Esc)"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-3.5 text-sm text-slate-200">
              <div>
                <span className="text-xs font-mono uppercase text-slate-400 block mb-1">
                  How This Stage Works
                </span>
                <p className="leading-relaxed text-sm text-slate-100">{inspectedStage.stage.detail}</p>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 font-mono text-xs text-cyan-200">
                <span className="text-[10px] uppercase text-slate-400 block mb-1">
                  Algorithmic Engine & Formula
                </span>
                <code className="text-cyan-300 font-bold">{inspectedStage.stage.formulaOrEngine}</code>
              </div>

              <div>
                <span className="text-xs font-mono uppercase text-slate-400 block mb-1">
                  Real-World Example Context
                </span>
                <p className="text-slate-300 leading-relaxed text-xs">
                  {inspectedStage.stage.exampleContext}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-5 pt-3.5 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setInspectedStage(null)}
                className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-white/10 hover:bg-white/20 transition-colors cursor-pointer border border-white/15"
              >
                Close Deep-Dive
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
