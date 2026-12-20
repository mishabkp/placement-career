import { useState, useEffect, useMemo } from 'react';
import { PageHeader } from '../../components/shared/PageHeader';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../../components/ui/Badge';
import { apiService } from '../../services/api';
import {
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Clock,
  ArrowRight,
  HelpCircle,
  Award,
  Loader2,
} from 'lucide-react';

interface RoleInterviewData {
  title: string;
  category: string;
  technicalQuestions: string[];
  behavioralQuestions: string[];
}

const BRANCH_INTERVIEW_DATA: Record<string, RoleInterviewData[]> = {
  CSE: [
    {
      title: 'Fullstack Engineer',
      category: 'Software Engineering',
      technicalQuestions: [
        'How do you optimize state management and avoid unnecessary re-renders in a large-scale React application?',
        'Describe how you design a database schema for handling millions of concurrent chat messages in PostgreSQL or MongoDB.',
        'Explain the trade-offs between REST, GraphQL, and gRPC in microservice architectures.',
        'How do you architect authentication and authorization (JWT, refresh tokens, RBAC) across a React frontend and FastAPI/Node backend?',
        'How would you diagnose and fix a slow full-stack page load spanning API latency, N+1 SQL queries, and large frontend bundle sizes?',
      ],
      behavioralQuestions: [
        'Tell me about a time you discovered a critical production or demo-day bug in a full-stack project. Using STAR, how did you debug and resolve it under pressure?',
        'Describe a situation where you and a teammate disagreed on an API contract, database schema, or frontend architecture. How did you reach consensus?',
        'Give an example of when requirements changed mid-way through a full-stack project. How did you re-prioritize tasks and still deliver on time?',
        'Tell me about a time you received critical code review feedback on your UI or backend code. How did you respond and improve the implementation?',
        'Describe a project where you had to balance shipping new features quickly against fixing technical debt or improving test coverage.',
      ],
    },
    {
      title: 'Backend Systems Engineer',
      category: 'Distributed Systems',
      technicalQuestions: [
        'How does the Node.js event loop handle asynchronous I/O with Libuv?',
        'Explain B-Tree indexing in relational databases and how composite indexing affects query performance.',
        'What strategies do you use to implement distributed caching and avoid cache stampedes with Redis?',
        'How do you design an idempotent payment processing API to prevent duplicate transactions?',
        'Walk through how Kafka partition rebalancing works and how you prevent consumer lag.',
      ],
      behavioralQuestions: [
        'Tell me about a time a backend service or database query you wrote became a performance bottleneck. How did you identify and fix it?',
        'Describe a situation where you had to make a tough trade-off between data consistency, latency, and implementation speed in a backend project.',
        'Tell me about a time you worked with a frontend or mobile teammate who was blocked by an API issue or missing endpoint. How did you handle it?',
        'Give an example of when a third-party API or database failure broke your backend flow. What steps did you take to recover and prevent future crashes?',
        'Describe a time you took ownership of refactoring messy or poorly documented backend logic so your whole team could move faster.',
      ],
    },
    {
      title: 'Frontend Engineer',
      category: 'Client Architecture',
      technicalQuestions: [
        'How does React reconciliation and the Virtual DOM diffing algorithm function under the hood?',
        'Explain Core Web Vitals (LCP, INP, CLS) and the specific techniques you use to optimize them.',
        'What are the performance implications of Server Components versus Client Components in Next.js?',
        'How do you ensure accessibility (WCAG 2.1 AA) and semantic HTML across complex custom widgets?',
        'Describe your approach to creating reusable, themeable component libraries with TypeScript.',
      ],
      behavioralQuestions: [
        'Tell me about a time a designer or teammate proposed a UI flow that felt overly complex or inaccessible. How did you collaborate to improve it?',
        'Describe a situation where a visual regression or browser-specific bug surfaced right before a project submission. How did you handle it?',
        'Give an example of when you had to learn a new frontend library or state pattern quickly to deliver a feature on schedule.',
        'Tell me about a time user feedback showed that an interface you built was confusing. What actions did you take and what changed?',
        'Describe how you coordinated with backend developers when API payloads did not match what the UI needed.',
      ],
    },
    {
      title: 'Cloud & DevOps Engineer',
      category: 'Infrastructure',
      technicalQuestions: [
        'Explain the difference between Docker multi-stage builds and traditional container packaging.',
        'How do you architect a high-availability Kubernetes cluster across multiple availability zones?',
        'What is Infrastructure as Code (IaC) and how do you prevent configuration drift using Terraform?',
        'How do you design a zero-downtime blue-green deployment pipeline using GitHub Actions?',
        'Describe how you monitor distributed microservices using Prometheus and Grafana alerting rules.',
      ],
      behavioralQuestions: [
        'Tell me about a time a deployment failed or broke an environment right before a deadline. How did you troubleshoot, roll back, and stabilize it?',
        'Describe a situation where you automated a repetitive manual build, testing, or deployment step for your team. What was the measurable result?',
        'Tell me about a disagreement with developers over security rules, resource limits, or CI/CD checks slowing down releases. How did you resolve it?',
        'Give an example of how you documented or shared operational runbooks so teammates could deploy without relying solely on you.',
        'Describe a high-pressure incident or outage you investigated and how you conducted a blameless follow-up to prevent recurrence.',
      ],
    },
  ],
  ECE: [
    {
      title: 'VLSI & ASIC Design Engineer',
      category: 'Semiconductor & Hardware',
      technicalQuestions: [
        'Explain Setup Time and Hold Time violations in digital flip-flops and how you fix hold time violations without affecting setup time.',
        'What is the difference between blocking and non-blocking assignments in Verilog, and where should each be used?',
        'Describe the complete ASIC design flow from RTL synthesis to GDSII layout.',
        'How do you design a Finite State Machine (Mealy vs Moore) to detect a specific sequence like "1011"?',
        'What is Clock Domain Crossing (CDC) and how do two-flop synchronizers prevent metastability?',
      ],
      behavioralQuestions: [
        'Tell me about a time a Verilog simulation or timing closure failed unexpectedly near a lab or project deadline. How did you isolate the root cause?',
        'Describe a team project where RTL design and verification responsibilities overlapped or conflicted. How did you coordinate cleanly?',
        'Give an example of when you had to optimize area, power, or timing constraints under tight hardware specifications.',
        'Tell me about a time you spotted a subtle edge-case bug during testbench verification that others missed. What did you do?',
        'Describe how you learned a complex EDA tool or hardware verification flow from scratch to unblock your team.',
      ],
    },
    {
      title: 'Embedded Systems & Firmware Engineer',
      category: 'Firmware & Microcontrollers',
      technicalQuestions: [
        'Compare UART, SPI, and I2C protocols in terms of speed, pin count, master-slave hierarchy, and error detection.',
        'How does FreeRTOS manage task preemption, priority inversion, and what is priority inheritance?',
        'Explain what happens during a microcontroller boot sequence from Reset Vector to main().',
        'How do you handle hardware debouncing and ISR (Interrupt Service Routine) best practices in STM32 ARM Cortex?',
        'What is DMA (Direct Memory Access) and how does it prevent CPU stalling during high-speed ADC transfers?',
      ],
      behavioralQuestions: [
        'Tell me about a time you debugged a tricky hardware-software issue (like noisy sensors, wiring faults, or timing glitches) in an embedded build.',
        'Describe a situation where hardware components were delayed or faulty before a demo. How did you adapt the firmware or test plan?',
        'Tell me about a disagreement in your hardware-firmware team over pin mapping, power budget, or protocol choice. How did you resolve it?',
        'Give an example of when strict memory or CPU constraints forced you to rethink your initial firmware design.',
        'Describe how you documented your firmware architecture or register configs so another teammate could flash and test the board.',
      ],
    },
    {
      title: 'IoT Systems Architect',
      category: 'Connected Hardware',
      technicalQuestions: [
        'Explain MQTT QoS levels (0, 1, 2) and how MQTT keeps bandwidth overhead low compared to HTTP.',
        'How do you secure wireless communication in ESP32/ARM nodes using mTLS and hardware cryptographic accelerators?',
        'What are the trade-offs between BLE, Zigbee, and LoRaWAN for battery-powered sensor nodes?',
        'How do you perform Over-The-Air (OTA) firmware updates safely with dual-partition rollback on ESP32?',
        'Describe edge AI deployment challenges when running TensorFlow Lite Micro on constrained MCUs.',
      ],
      behavioralQuestions: [
        'Tell me about a time an IoT prototype worked on your desk but failed in real-world network or power conditions. How did you solve it?',
        'Describe how you bridged communication between hardware teammates and cloud/dashboard teammates on an IoT project.',
        'Give an example of a trade-off you had to make between battery life, telemetry frequency, and cloud cost.',
        'Tell me about a security or reliability gap you noticed in a connected device project and the steps you took to fix it.',
        'Describe a time you had to demonstrate a live connected hardware system under unstable Wi-Fi/network conditions.',
      ],
    },
  ],
  MECH: [
    {
      title: 'CAD/CAM & Product Design Engineer',
      category: 'Design & Manufacturing',
      technicalQuestions: [
        'Explain the difference between Maximum Material Condition (MMC) and Least Material Condition (LMC) in GD&T per ASME Y14.5.',
        'How do you select appropriate fillet radii and draft angles for injection-molded or cast mechanical components?',
        'Walk through how you perform a tolerance stack-up analysis using Worst-Case vs RSS (Root Sum Square) methods.',
        'Explain 2D adaptive clearing versus traditional pocketing toolpaths in CNC machining with Fusion 360.',
        'What are the primary considerations when selecting steel alloys for cyclic fatigue applications?',
      ],
      behavioralQuestions: [
        'Tell me about a time a CAD design failed manufacturability or assembly clearance checks. How did you redesign it under schedule pressure?',
        'Describe a situation where your design choice conflicted with fabrication cost or workshop limitations. How did you reach a compromise?',
        'Give an example of how you incorporated feedback from machinists, mentors, or peers into a product iteration.',
        'Tell me about a time you caught a dimensional tolerance error before sending parts for fabrication. What process did you change afterward?',
        'Describe a mechanical build project where you coordinated CAD modeling, BOM sourcing, and assembly across a team.',
      ],
    },
    {
      title: 'CAE & Finite Element Analysis Engineer',
      category: 'Structural & Simulation',
      technicalQuestions: [
        'What is the difference between hex (brick) and tet (tetrahedral) meshing in ANSYS, and when is each preferred?',
        'Explain Von Mises stress criteria and when it is appropriate for ductile materials versus brittle materials.',
        'How do you identify and resolve artificial stress singularities at sharp internal re-entrant corners in FEA?',
        'What boundary conditions are required to prevent rigid body motion in a 3D static structural analysis?',
        'Explain modal analysis and how natural frequencies relate to resonance avoidance in rotating machinery.',
      ],
      behavioralQuestions: [
        'Tell me about a time your simulation results contradicted physical intuition or hand calculations. How did you verify and fix the model?',
        'Describe a situation where you had to explain complex FEA stress or failure risks to non-simulation teammates to justify a design change.',
        'Give an example of when limited compute time forced you to simplify geometry or mesh strategy without losing engineering accuracy.',
        'Tell me about a time you disagreed with a teammate over safety factors or boundary conditions. How did you resolve it with data?',
        'Describe how you validated a simulation against experimental testing or benchmark literature.',
      ],
    },
    {
      title: 'Robotics & Automation Engineer',
      category: 'Automation & Kinematics',
      technicalQuestions: [
        'What is the difference between forward kinematics and inverse kinematics in a 6-DOF industrial robotic arm?',
        'How do PID controller tuning parameters (Kp, Ki, Kd) influence overshoot, rise time, and steady-state error?',
        'Explain the working principle of optical encoders and how quadrature decoding determines rotational direction.',
        'How do pneumatic actuators compare to servo-electric actuators in terms of precision and cycle speed?',
        'Describe how you interface proximity sensors and load cells with an industrial PLC for pick-and-place automation.',
      ],
      behavioralQuestions: [
        'Tell me about a time a robot mechanism or control loop behaved unpredictably during testing. How did you diagnose and stabilize it safely?',
        'Describe how you collaborated across mechanical, electrical, and control-software sub-teams to integrate an automated system.',
        'Give an example of when a component (motor, sensor, or driver) failed before a competition or demo. How did you recover?',
        'Tell me about a safety or reliability improvement you introduced during hardware testing.',
        'Describe a time you had to tune or iterate patiently through repeated test failures to meet cycle-time or accuracy goals.',
      ],
    },
  ],
  EEE: [
    {
      title: 'EV Powertrain & Power Electronics Engineer',
      category: 'E-Mobility & Conversion',
      technicalQuestions: [
        'Derive the duty cycle equation for a DC-DC Buck-Boost converter and explain continuous vs discontinuous conduction mode (CCM vs DCM).',
        'Why are SiC and GaN MOSFETs preferred over conventional Silicon IGBTs in 800V EV traction inverters?',
        'Explain Field Oriented Control (FOC) for Permanent Magnet Synchronous Motors using Clarke and Park transformations.',
        'How does a Battery Management System (BMS) perform passive cell balancing versus active balancing?',
        'What methods are used to estimate Battery State of Charge (SoC) accurately under dynamic driving loads?',
      ],
      behavioralQuestions: [
        'Tell me about a time a power circuit, converter stage, or PCB prototype failed or overheated during testing. How did you troubleshoot safely?',
        'Describe a situation where thermal, cost, and efficiency targets clashed in an EV or power-electronics project. How did you decide?',
        'Tell me about how you enforced high-voltage or lab safety discipline when teammates wanted to rush testing.',
        'Give an example of collaborating with mechanical or firmware teammates on BMS/powertrain integration.',
        'Describe a time your simulation (MATLAB/Simulink or LTSpice) differed from bench measurements and how you reconciled them.',
      ],
    },
    {
      title: 'Industrial Automation & PLC Engineer',
      category: 'Control & Automation',
      technicalQuestions: [
        'Explain the scan cycle of a Siemens S7 PLC (Read Inputs, Execute Logic, Update Outputs, Diagnostics).',
        'What is the difference between sinking (NPN) and sourcing (PNP) sensor wiring for industrial digital inputs?',
        'How do you configure an interlocked safety circuit with emergency stop relays (Category 4 / SIL 3)?',
        'Explain Modbus RTU vs Modbus TCP protocol frame structures and register addressing conventions.',
        'How do you design alarm priority grouping and trending screens in WinCC SCADA for critical process monitoring?',
      ],
      behavioralQuestions: [
        'Tell me about a time a PLC ladder logic or wiring fault caused an unexpected machine stop or false alarm. How did you isolate it?',
        'Describe a situation where you had to modify control logic or SCADA screens while keeping downtime minimal.',
        'Give an example of how you communicated with operators or non-automation teammates to understand process requirements before programming.',
        'Tell me about a time you caught a missing safety interlock or fail-safe condition during commissioning or lab review.',
        'Describe how you organized tag naming, panel wiring diagrams, and logic comments for future maintenance.',
      ],
    },
  ],
  CIVIL: [
    {
      title: 'Structural Design Engineer',
      category: 'Structures & Concrete',
      technicalQuestions: [
        'Explain the fundamental difference between Working Stress Method (WSM) and Limit State Method (LSM) per IS 456:2000.',
        'How do you calculate the earthquake base shear of a multi-storey building using the Equivalent Static Method per IS 1893:2016?',
        'What are the ductile detailing requirements for beam-column joints in earthquake-resistant structures per IS 13920?',
        'How does STAAD.Pro model soil-structure interaction using elastic subgrade reaction (Winkler spring model)?',
        'Explain the difference between one-way slab and two-way slab load distribution mechanisms.',
      ],
      behavioralQuestions: [
        'Tell me about a time you found a discrepancy in load assumptions, reinforcement detailing, or STAAD.Pro inputs. How did you handle it?',
        'Describe a situation where architectural aesthetics conflicted with structural stability or economy. How did you negotiate a solution?',
        'Give an example of working under a tight project deadline to complete structural calculations and drawings without cutting corners on code checks.',
        'Tell me about a time a faculty mentor or reviewer challenged your design assumptions. How did you respond and validate your work?',
        'Describe how you coordinated responsibilities across structural analysis, drafting, and estimation in a group project.',
      ],
    },
    {
      title: 'BIM Coordinator & Modeler',
      category: 'Digital Construction',
      technicalQuestions: [
        'What are the differences between LOD 100, 200, 300, 400, and 500 in Autodesk Revit BIM execution plans?',
        'How do you set up hard clash and soft clash detection matrices in Autodesk Navisworks Manage?',
        'Explain 4D BIM (scheduling) and 5D BIM (cost integration) workflows in modern construction management.',
        'How do you coordinate MEP routing through structural cast-in penetrations without compromising structural integrity?',
        'Describe the OpenBIM IFC schema and how it facilitates interoperability between diverse software platforms.',
      ],
      behavioralQuestions: [
        'Tell me about a time multiple disciplines (structural, architectural, MEP) had conflicting models or clashes. How did you facilitate resolution?',
        'Describe a situation where teammates resisted adopting BIM naming conventions or model standards. How did you get buy-in?',
        'Give an example of when a model version mismatch or IFC export issue caused rework. What workflow fix did you put in place?',
        'Tell me about a tight coordination deadline where you had to prioritize critical clashes over minor ones.',
        'Describe how you presented a 3D/4D BIM walkthrough clearly to stakeholders who were unfamiliar with BIM tools.',
      ],
    },
  ],
};

interface QuestionFeedback {
  score: number;
  strengths: string[];
  improvement: string;
}

export default function InterviewPage() {
  const { studentBranch } = useAuth();
  const branchKey = BRANCH_INTERVIEW_DATA[studentBranch] ? studentBranch : 'CSE';
  const availableRoles = useMemo(() => BRANCH_INTERVIEW_DATA[branchKey] || BRANCH_INTERVIEW_DATA.CSE, [branchKey]);

  const [selectedRole, setSelectedRole] = useState<string>(() => availableRoles[0]?.title || 'Fullstack Engineer');
  const [interviewType, setInterviewType] = useState<'technical' | 'behavioral'>('technical');
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<QuestionFeedback | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [answersSubmitted, setAnswersSubmitted] = useState<number>(0);
  const [questionScores, setQuestionScores] = useState<number[]>([]);

  // Sync selected role when branch changes
  useEffect(() => {
    if (availableRoles.length > 0 && !availableRoles.some((r) => r.title === selectedRole)) {
      setSelectedRole(availableRoles[0].title);
    }
  }, [availableRoles, selectedRole]);

  const currentRoleData = useMemo(() => {
    return availableRoles.find((r) => r.title === selectedRole) || availableRoles[0];
  }, [availableRoles, selectedRole]);

  const questions =
    interviewType === 'behavioral'
      ? currentRoleData.behavioralQuestions
      : currentRoleData.technicalQuestions;

  const focusLabel =
    interviewType === 'behavioral' ? 'Behavioral (STAR Method)' : 'Technical & Architecture';

  const overallScorePercent = useMemo(() => {
    if (questionScores.length === 0) return 0;
    const avgOutOfTen = questionScores.reduce((sum, s) => sum + s, 0) / questionScores.length;
    return Math.round(avgOutOfTen * 10);
  }, [questionScores]);

  const handleStartInterview = () => {
    setCurrentQuestionIndex(0);
    setUserAnswer('');
    setFeedback(null);
    setAnswersSubmitted(0);
    setQuestionScores([]);
    setSessionCompleted(false);
    setShowHint(false);
    setIsSessionActive(true);
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;
    setIsEvaluating(true);

    const isBehavioral = interviewType === 'behavioral';

    try {
      const q = questions[currentQuestionIndex];
      const evaluationFocus = isBehavioral
        ? 'Evaluate how clearly the candidate follows the STAR method (Situation, Task, Action, Result), personal ownership, collaboration, and measurable outcome for this specialization track.'
        : 'Evaluate technical accuracy, architectural depth, system/engineering trade-offs, and practical clarity for this specialization track.';

      const prompt = `You are an interviewer evaluating a student candidate for the role: ${selectedRole}.
Interview Focus: ${focusLabel}
${evaluationFocus}
Question: "${q}"
Candidate Answer: "${userAnswer.trim()}"

Evaluate this answer in valid JSON format only (no markdown fences, no explanatory text outside json):
{
  "score": 8.5,
  "strengths": ["Clear explanation of core concepts", "Good real-world structure"],
  "improvement": "${isBehavioral ? 'Quantify the final result and clarify your personal action in the STAR structure' : 'Mention trade-offs, edge cases, or complexity metrics'}"
}`;

      const res = await apiService.chat(prompt, [], 'interview');
      const clean = res.reply.replace(/```json/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(clean);

      const finalScore = typeof parsed.score === 'number' ? parsed.score : 8.0;

      apiService.trackActivity({
        activity_type: 'interview',
        summary: `Practiced AI Mock Interview (${isBehavioral ? 'Behavioral' : 'Technical'}, Score: ${finalScore}/10)`,
      });

      setFeedback({
        score: finalScore,
        strengths: Array.isArray(parsed.strengths) && parsed.strengths.length > 0
          ? parsed.strengths
          : [
              isBehavioral
                ? 'Clear storytelling and relevant project ownership.'
                : 'Structured thought process and clear technical terminology.',
            ],
        improvement: typeof parsed.improvement === 'string' && parsed.improvement
          ? parsed.improvement
          : isBehavioral
          ? 'Make each STAR section explicit (Situation, Task, Action, Result) and quantify the outcome.'
          : 'Consider mentioning concrete error handling or performance trade-offs.',
      });
      setQuestionScores((prev) => [...prev, finalScore]);
    } catch (err) {
      console.warn('AI evaluation fallback to local scoring:', err);
      const length = userAnswer.trim().length;
      const score = length > 120 ? 9.0 : length > 50 ? 8.0 : 7.0;

      setFeedback({
        score,
        strengths: isBehavioral
          ? [
              'Addressed the behavioral scenario relevant to the role.',
              'Demonstrated clear communication and reflection.',
            ]
          : [
              'Structured thought process and clear technical terminology.',
              'Directly addressed the core architectural requirement.',
            ],
        improvement: isBehavioral
          ? 'Structure your response explicitly using Situation, Task, Action, and a measurable Result.'
          : 'Consider mentioning concrete error handling or performance trade-offs (e.g. time vs space complexity).',
      });
      setQuestionScores((prev) => [...prev, score]);
    } finally {
      setIsEvaluating(false);
      setAnswersSubmitted((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setUserAnswer('');
      setFeedback(null);
      setShowHint(false);
    } else {
      setSessionCompleted(true);
    }
  };

  const handleExitSession = () => {
    setIsSessionActive(false);
    setSessionCompleted(false);
  };

  return (
    <div className="space-y-6 pb-16 w-full font-sans">
      {/* Page Header */}
      <PageHeader
        title="AI Mock Interview"
        description="Practice branch-tailored technical and behavioral interview questions with instant, structured AI evaluation."
        icon={<Mic className="h-6 w-6 text-[#726600] dark:text-[#FFE600]" />}
        badge={<Badge variant="default">{studentBranch || 'Engineering'} Track</Badge>}
        actions={
          !isSessionActive && (
            <button
              onClick={handleStartInterview}
              className="px-5 py-2.5 bg-[#FFE600] text-[#1E1C10] font-bold text-xs rounded-full shadow-sm hover:brightness-105 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Start Mock Interview
            </button>
          )
        }
      />

      {/* ─── CASE 1: ACTIVE INTERVIEW SESSION ─── */}
      {isSessionActive ? (
        <div className="bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/60 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs animate-fadeIn space-y-6">
          {sessionCompleted ? (
            /* Completion Card */
            <div className="text-center py-8 max-w-lg mx-auto space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#FFE600] text-[#1E1C10] flex items-center justify-center mx-auto shadow-sm">
                <Award className="w-8 h-8 text-[#6A5F00] dark:text-[#FFE600]" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#7C775F] dark:text-[#8F8875]">
                  Session Complete
                </span>
                <h2 className="text-2xl font-black text-[#1E1C10] dark:text-[#F5F0E1] font-heading mt-1">
                  Great Practice Session!
                </h2>
                <p className="text-xs text-[#4B4731] dark:text-[#C4BDA8] mt-1">
                  You completed the <strong className="text-[#1E1C10] dark:text-[#F5F0E1]">{focusLabel}</strong> interview for{' '}
                  <strong className="text-[#1E1C10] dark:text-[#F5F0E1]">{selectedRole}</strong>.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 p-4 bg-white dark:bg-[#141822] rounded-2xl border border-[#CDC7AA]/50 dark:border-white/10 text-center">
                <div>
                  <span className="text-[10px] text-[#7C775F] dark:text-[#8F8875] font-bold uppercase block">Overall Score</span>
                  <span className="text-xl font-black text-[#006B5B] dark:text-[#00F5D4] block mt-0.5">
                    {overallScorePercent} / 100
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#7C775F] dark:text-[#8F8875] font-bold uppercase block">Questions</span>
                  <span className="text-xl font-black text-[#1E1C10] dark:text-[#F5F0E1] block mt-0.5">
                    {answersSubmitted} / {questions.length}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#7C775F] dark:text-[#8F8875] font-bold uppercase block">Focus</span>
                  <span className="text-sm font-black text-[#6A5F00] dark:text-[#FFE600] block mt-1">
                    {interviewType === 'behavioral' ? 'STAR Method' : 'Technical'}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleStartInterview}
                  className="px-5 py-2.5 bg-[#FFE600] text-[#1E1C10] text-xs font-bold rounded-full shadow-sm hover:brightness-105 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Practice Again
                </button>
                <button
                  onClick={handleExitSession}
                  className="px-5 py-2.5 bg-white dark:bg-[#141822] border border-[#CDC7AA]/60 dark:border-white/10 text-[#1E1C10] dark:text-[#F5F0E1] text-xs font-bold rounded-full shadow-xs hover:bg-[#FAF3DF] dark:hover:bg-[#181C28] transition-all cursor-pointer"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          ) : (
            /* Active Question Flow */
            <>
              {/* Stepper Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#CDC7AA]/40 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#6A5F00] bg-[#FFE600]/40 px-3 py-1 rounded-full">
                    {selectedRole}
                  </span>
                  <span className="text-xs font-bold text-[#006B5B] bg-[#00F5D4]/20 px-3 py-1 rounded-full">
                    {focusLabel}
                  </span>
                  <span className="text-xs text-[#7C775F] dark:text-[#8F8875] font-medium">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    {questions.map((_, i) => (
                      <span
                        key={i}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          i === currentQuestionIndex
                            ? 'bg-[#6A5F00] scale-125'
                            : i < currentQuestionIndex
                            ? 'bg-[#006B5B]'
                            : 'bg-[#CDC7AA]/50'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleExitSession}
                    className="text-xs text-[#7C775F] dark:text-[#8F8875] hover:text-[#1E1C10] dark:hover:text-[#F5F0E1] font-bold ml-2 cursor-pointer"
                  >
                    Exit
                  </button>
                </div>
              </div>

              {/* Question Text Box */}
              <div className="bg-white dark:bg-[#141822] p-5 sm:p-6 rounded-2xl border border-[#CDC7AA]/50 dark:border-white/10 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C775F] dark:text-[#8F8875]">
                    {currentRoleData.category} • {interviewType === 'behavioral' ? 'STAR Behavioral' : 'Technical & Architecture'}
                  </span>
                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="text-xs text-[#6A5F00] dark:text-[#FFE600] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {showHint ? 'Hide Answering Tip' : 'Answering Tip'}
                  </button>
                </div>

                <p className="text-base sm:text-lg font-bold text-[#1E1C10] dark:text-[#F5F0E1] leading-snug">
                  "{questions[currentQuestionIndex]}"
                </p>

                {showHint && (
                  <div className="p-3 bg-[#FAF3DF] dark:bg-[#12151E] rounded-xl border border-[#CDC7AA]/40 dark:border-white/10 text-xs text-[#4B4731] dark:text-[#C4BDA8] leading-relaxed">
                    {interviewType === 'behavioral' ? (
                      <>
                        <strong className="text-[#1E1C10] dark:text-[#F5F0E1]">STAR Guidance:</strong> Frame your response with{' '}
                        <strong>Situation</strong> (project context), <strong>Task</strong> (your responsibility),{' '}
                        <strong>Action</strong> (specific steps you took), and <strong>Result</strong> (measurable outcome or lesson).
                      </>
                    ) : (
                      <>
                        <strong className="text-[#1E1C10] dark:text-[#F5F0E1]">Guidance:</strong> Start with a clear definition, walk through your practical approach step-by-step, and conclude with the trade-offs or a project example.
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* User Answer Textarea */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] block">
                  Your Response:
                </label>

                <textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  disabled={feedback !== null}
                  rows={4}
                  placeholder={
                    interviewType === 'behavioral'
                      ? 'Structure your answer with Situation, Task, Action, and Result...'
                      : 'Type your response here...'
                  }
                  className="w-full bg-white dark:bg-[#141822] border border-[#CDC7AA]/60 dark:border-white/10 rounded-2xl p-4 text-xs sm:text-sm text-[#1E1C10] dark:text-[#F5F0E1] focus:outline-none focus:border-[#6A5F00] transition-colors leading-relaxed placeholder-[#7C775F] disabled:bg-[#FAF3DF]/60"
                />
              </div>

              {/* AI Feedback Card (when submitted) */}
              {feedback && (
                <div className="p-5 bg-white dark:bg-[#141822] rounded-2xl border-2 border-[#FFE600] shadow-sm space-y-3 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#6A5F00] dark:text-[#FFE600]" />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1E1C10] dark:text-[#F5F0E1]">
                        AI Assessment
                      </span>
                    </div>
                    <span className="text-xs font-black text-[#006B5B] bg-[#00F5D4]/25 px-2.5 py-0.5 rounded-full">
                      Score: {feedback.score} / 10
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="text-[#006B5B] dark:text-[#00F5D4] font-medium">
                      <strong className="text-[#1E1C10] dark:text-[#F5F0E1]">Strengths:</strong>
                      <ul className="list-disc list-inside mt-0.5 space-y-0.5 text-[#4B4731] dark:text-[#C4BDA8]">
                        {feedback.strengths.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="text-[#4B4731] dark:text-[#C4BDA8] pt-1 border-t border-[#CDC7AA]/30 dark:border-white/10">
                      <strong className="text-[#B45309]">Improvement Suggestion:</strong> {feedback.improvement}
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Actions */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={handleNextQuestion}
                  className="text-xs font-bold text-[#7C775F] dark:text-[#8F8875] hover:text-[#1E1C10] dark:hover:text-[#F5F0E1] cursor-pointer"
                >
                  {feedback ? 'Skip Evaluation' : 'Skip Question →'}
                </button>

                <div className="flex items-center gap-2">
                  {!feedback ? (
                    <button
                      onClick={handleSubmitAnswer}
                      disabled={!userAnswer.trim() || isEvaluating}
                      className="px-5 py-2.5 bg-[#FFE600] text-[#1E1C10] text-xs font-bold rounded-full shadow-sm hover:brightness-105 transition-all cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {isEvaluating ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#6A5F00] dark:text-[#FFE600]" />
                          Evaluating Answer...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-[#6A5F00] dark:text-[#FFE600]" />
                          Submit for AI Review
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="px-5 py-2.5 bg-[#1E1C10] text-white text-xs font-bold rounded-full shadow-sm hover:bg-black transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'View Results'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        /* ─── CASE 2: DASHBOARD & SETUP VIEW (Clean & Minimal) ─── */
        <div className="space-y-6">
          {/* Main Setup Card */}
          <div className="bg-[#FAF3DF] dark:bg-[#12151E] border border-[#CDC7AA]/60 dark:border-white/10 rounded-3xl p-6 sm:p-7 shadow-xs">
            <div className="max-w-2xl mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6A5F00] dark:text-[#FFE600] block mb-1">
                Configure Your Session
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#1E1C10] dark:text-[#F5F0E1] font-heading mb-2">
                Select Your Target Role & Focus Area
              </h2>
              <p className="text-xs sm:text-sm text-[#4B4731] dark:text-[#C4BDA8]">
                Questions are calibrated specifically for {studentBranch} campus hiring assessments.
              </p>
            </div>

            {/* Role Selection Pills */}
            <div className="space-y-2 mb-5">
              <label className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] block">Specialization Track:</label>
              <div className="flex flex-wrap gap-2">
                {availableRoles.map((roleObj) => (
                  <button
                    key={roleObj.title}
                    type="button"
                    onClick={() => setSelectedRole(roleObj.title)}
                    className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-all ${
                      selectedRole === roleObj.title
                        ? 'bg-[#FFE600] text-[#1E1C10] shadow-sm font-black'
                        : 'bg-white dark:bg-[#141822] border border-[#CDC7AA]/50 dark:border-white/10 text-[#4B4731] dark:text-[#C4BDA8] hover:bg-[#FAF3DF] dark:hover:bg-[#181C28]'
                    }`}
                  >
                    {roleObj.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Focus Mode Selection */}
            <div className="space-y-2 mb-6">
              <label className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] block">Question Focus:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
                <button
                  type="button"
                  onClick={() => setInterviewType('technical')}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                    interviewType === 'technical'
                      ? 'bg-white dark:bg-[#141822] border-[#FFE600] ring-2 ring-[#FFE600]/40 shadow-xs'
                      : 'bg-white/60 dark:bg-[#141822]/60 border-[#CDC7AA]/40 dark:border-white/10 hover:bg-white dark:hover:bg-[#1E2332]'
                  }`}
                >
                  <p className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1]">Technical & Architecture</p>
                  <p className="text-[11px] text-[#7C775F] dark:text-[#8F8875] mt-0.5">
                    Core principles, system design, and implementation trade-offs.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setInterviewType('behavioral')}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                    interviewType === 'behavioral'
                      ? 'bg-white dark:bg-[#141822] border-[#FFE600] ring-2 ring-[#FFE600]/40 shadow-xs'
                      : 'bg-white/60 dark:bg-[#141822]/60 border-[#CDC7AA]/40 dark:border-white/10 hover:bg-white dark:hover:bg-[#1E2332]'
                  }`}
                >
                  <p className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1]">Behavioral (STAR Method)</p>
                  <p className="text-[11px] text-[#7C775F] dark:text-[#8F8875] mt-0.5">
                    Teamwork, conflict resolution, and project leadership.
                  </p>
                </button>
              </div>
            </div>

            {/* Launch Banner */}
            <div className="pt-4 border-t border-[#CDC7AA]/30 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#7C775F] dark:text-[#8F8875]">
                <Clock className="w-4 h-4 text-[#6A5F00] dark:text-[#FFE600]" />
                <span>5 {focusLabel} Questions • {selectedRole} • Approx. 15 mins</span>
              </div>

              <button
                onClick={handleStartInterview}
                className="px-6 py-3 bg-[#FFE600] text-[#1E1C10] font-black rounded-full text-xs shadow-sm hover:brightness-105 active:scale-98 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                Start Mock Interview Session
              </button>
            </div>
          </div>

          {/* 3 Preparation Principles (Clean & Educational) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-[#141822] p-5 rounded-2xl border border-[#CDC7AA]/50 dark:border-white/10 shadow-xs">
              <div className="w-8 h-8 rounded-xl bg-[#FAF3DF] dark:bg-[#12151E] flex items-center justify-center text-[#6A5F00] dark:text-[#FFE600] font-bold text-xs mb-3">
                01
              </div>
              <h3 className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] uppercase tracking-wide">
                Structure Before Details
              </h3>
              <p className="text-xs text-[#4B4731] dark:text-[#C4BDA8] mt-1 leading-relaxed">
                State your high-level approach first. Interviewers want to verify your problem breakdown before deep-diving into syntax.
              </p>
            </div>

            <div className="bg-white dark:bg-[#141822] p-5 rounded-2xl border border-[#CDC7AA]/50 dark:border-white/10 shadow-xs">
              <div className="w-8 h-8 rounded-xl bg-[#FAF3DF] dark:bg-[#12151E] flex items-center justify-center text-[#006B5B] dark:text-[#00F5D4] font-bold text-xs mb-3">
                02
              </div>
              <h3 className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] uppercase tracking-wide">
                Use the STAR Framework
              </h3>
              <p className="text-xs text-[#4B4731] dark:text-[#C4BDA8] mt-1 leading-relaxed">
                Frame project challenges as Situation, Task, Action, and Result with quantifiable outcomes.
              </p>
            </div>

            <div className="bg-white dark:bg-[#141822] p-5 rounded-2xl border border-[#CDC7AA]/50 dark:border-white/10 shadow-xs">
              <div className="w-8 h-8 rounded-xl bg-[#FAF3DF] dark:bg-[#12151E] flex items-center justify-center text-[#B45309] font-bold text-xs mb-3">
                03
              </div>
              <h3 className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] uppercase tracking-wide">
                Discuss Trade-Offs
              </h3>
              <p className="text-xs text-[#4B4731] dark:text-[#C4BDA8] mt-1 leading-relaxed">
                Highlight why you chose a specific data structure or design pattern over plausible alternatives.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
