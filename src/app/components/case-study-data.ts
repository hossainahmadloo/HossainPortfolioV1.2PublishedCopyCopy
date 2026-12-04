// Import Figma case study images
import imgHero from "../../imports/Frame1/63ca099727262ee8cc68b062f3f6815e32ea341a.png";
import imgChallenges from "../../imports/Frame1/03b53322b9979ebd475525fa8da275cdbb503436.png";
import imgSolutions from "../../imports/Frame1/fb5ddaf90c12da76f72ac4337db0db7a833e4ec3.png";
import imgProcess from "../../imports/Frame1/9b3238636e6ad6917f909ad132a979e592173b37.png";
import imgResearch from "../../imports/Frame1/20cd389cd1ae54d4b819a1872ab48010ecd9a98b.png";
import imgInsights from "../../imports/Frame1/1968255662becca85def411d88d720a4a5a98d56.png";
import imgStrategy from "../../imports/Frame1/2c485907fb3367e5f89f27580f9dcc083c23c281.png";

// Type definitions
export interface SubCaseStudy {
  id: number;
  title: string;
  description: string;
  metric: string;
  tags: string[];
}

export interface CaseStudyDetail {
  id: number;
  projectName: string;
  productType: string;
  tagline: string;
  thumbnailImage?: string;
  heroImage: string;
  metric: string;
  summary?: string;
  timeline: string;
  role: string;
  team: string;
  tools: string[];
  tags: string[];
  overview: string;
  challenge: {
    title: string;
    description: string;
    painPoints: string[];
  };
  research: {
    methods: Array<{
      name: string;
      detail: string;
    }>;
    insights: string[];
  };
  process: {
    steps: Array<{
      title: string;
      description: string;
    }>;
  };
  solution: {
    description: string;
    features: Array<{
      title: string;
      description: string;
    }>;
  };
  results: {
    metrics: Array<{
      value: string;
      label: string;
    }>;
    quote: {
      text: string;
      author: string;
      role: string;
    };
  };
  learnings: string[];
  myRole?: {
    description: string;
    responsibilities: string[];
  };
  myProcess?: {
    description: string;
    steps: string[];
  };
  myDeliverables?: string[];
  gallery?: {
    title: string;
    images: string[];
  };
  parentId?: number;
  subCaseStudies?: SubCaseStudy[];
}

export const caseStudyDetails: CaseStudyDetail[] = [
  {
    id: 1,
    projectName: "Drivee.ai AI-Powered Dashboard Redesign",
    productType: "Autonomous Driving AI Platform",
    tagline:
      "Redesigned the autonomous vehicle monitoring and control dashboard with focus on real-time data visualization and AI-powered interfaces.",
    thumbnailImage:
      "https://images.unsplash.com/photo-1617886322168-72b886573c35?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1617886322168-72b886573c35?w=1080&q=80",
    metric: "65% improvement in anomaly detection time",
    summary:
      "Complete redesign of Drivee.ai's autonomous vehicle monitoring and control dashboard, focusing on real-time sensor data visualization, AI-powered interfaces, and improved control center operator experience.",
    timeline: "8 months",
    role: "Senior AI Product Designer",
    team: "",
    tools: ["Figma", "FigJam", "Framer", "Python", "D3.js", "WebGL"],
    tags: ["AI/ML", "Real-time Visualization", "Complex Systems", "Dashboard UX"],
    overview:
      "Drivee.ai is an autonomous driving platform that manages fleets of self-driving vehicles. The previous dashboard was designed for control center operators to monitor fleet status in real-time but faced serious limitations in data visualization, delay in anomaly detection, and complex user interface. As the number of vehicles and sensor data increased, a complete interface redesign became necessary to manage the volume of information.",
    challenge: {
      title: "Managing Real-Time Data Complexity",
      description:
        "The main challenge was designing a dashboard that could present massive volumes of real-time data from hundreds of sensors in an understandable way, quickly identify anomalies, and enable operators to make rapid decisions in critical situations.",
      painPoints: [
        "Operators took an average of 8 minutes to detect system anomalies",
        "The previous interface displayed over 50 different metrics simultaneously without clear prioritization",
        "Map visualization and vehicle positioning was slow and unusable",
        "Alert system had a high false positive rate, reducing operator trust",
        "Lack of integration of AI data and model performance in the dashboard",
      ],
    },
    research: {
      methods: [
        {
          name: "Control Center Field Observation",
          detail:
            "Spent 2 weeks at Drivee.ai's control center observing 12 operators across different shifts to understand workflow, pain points, and decision-making patterns.",
        },
        {
          name: "Operator and Engineer Interviews",
          detail:
            "Conducted 20 in-depth interviews with operators, system engineers, and data scientists to identify each role's needs and existing technical challenges.",
        },
        {
          name: "System Log Analysis",
          detail:
            "Analyzed 4 months of operational logs to identify anomaly patterns, operator response times, and critical points in the problem detection process.",
        },
        {
          name: "Competitive Audit",
          detail:
            "Reviewed similar systems in industrial monitoring, air traffic control, and fleet management dashboards to identify best practices.",
        },
      ],
      insights: [
        "Operators spent 75% of their time monitoring normal status and only 25% managing anomalies — need to design for both modes",
        "Average anomaly detection time was 8 minutes, which is too long in critical situations",
        "68% of alerts were false positives, leading to alert fatigue and ignoring real notifications",
        "Operators needed quick access to anomaly history and context, not just real-time data",
      ],
    },
    process: {
      steps: [
        {
          title: "Information Architecture and Data Hierarchy",
          description:
            "Designed a three-layer information architecture including: Fleet Overview, Live Monitoring of active vehicles, and Deep Dive into sensor data. Prioritized data based on operational importance and decision-making timeline.",
        },
        {
          title: "Real-Time Visualization and Maps",
          description:
            "Complete redesign of the map system using WebGL to display hundreds of vehicles simultaneously. Designed color-coding system and visual symbols to show different statuses (active, charging, needs attention, out of service).",
        },
        {
          title: "AI-Powered Alert System",
          description:
            "Collaborated with AI team to design an intelligent alert system that uses ML algorithms to distinguish real anomalies from normal fluctuations. Reduced false positives from 68% to 15% by designing context-aware rules.",
        },
        {
          title: "Analytics Dashboard and Reporting",
          description:
            "Created analytics dashboards for reviewing AI model performance, analyzing data trends, and identifying operational patterns. Designed powerful filter and query system for quick historical searches.",
        },
      ],
    },
    solution: {
      description:
        "The new Drivee.ai dashboard is a multi-layer monitoring system offering a combination of real-time maps, analytics dashboards, and intelligent alert system. Design is based on the principle of 'information at the right time' — critical data in the first layer, details in depth.",
      features: [
        {
          title: "Live Fleet Map",
          description:
            "Real-time display of all vehicles on the map using WebGL. Smart color-coding based on status (green: active, orange: needs attention, red: critical, gray: offline). Filter by status, region, and time.",
        },
        {
          title: "AI-Powered Analytics Panels",
          description:
            "Dedicated dashboards for displaying AI model performance, prediction accuracy, and data trend analysis. Visualization of confidence score distribution and edge case display for detailed review.",
        },
        {
          title: "Multi-Level Alert System",
          description:
            "Three-level alert system including: Critical (requires immediate action), Warning (review ASAP), Info (notification only). ML integration to reduce false positives and intelligent prioritization based on context.",
        },
        {
          title: "Event Timeline and History",
          description:
            "Complete event timeline display for each vehicle with playback capability. Compare sensor data across different time periods and identify recurring patterns.",
        },
      ],
    },
    results: {
      metrics: [
        { value: "65%", label: "Improvement in anomaly detection time" },
        { value: "8min → 2.8min", label: "Average problem detection time" },
        { value: "78%", label: "Reduction in alert false positives" },
        { value: "42%", label: "Increase in operator productivity" },
        { value: "91%", label: "Operator satisfaction with new interface" },
        { value: "23%", label: "Reduction in vehicle downtime" },
      ],
      quote: {
        text: "The new dashboard is night and day. I used to spend half my time finding data, now everything is clear and accessible. I can make decisions faster and identify issues before they become critical.",
        author: "Sarah Miller",
        role: "Senior Control Center Operator, Drivee.ai",
      },
    },
    learnings: [
      "Real-time visualization requires extreme performance optimization — using WebGL instead of SVG was the key difference",
      "Reducing false positives in the alert system was more important than adding new features — operator trust is the top priority",
      "Designing for normal mode and crisis mode simultaneously was a major challenge — need balance between simplicity and depth",
      "Close collaboration with the AI team to understand model limitations prevented creating unrealistic expectations in the interface",
    ],
    myRole: {
      description:
        "As Senior AI Product Designer, I had complete responsibility for the Drivee.ai dashboard redesign from initial research to final implementation.",
      responsibilities: [
        "Led field research at the control center and interviewed 32 operators and engineers",
        "Complete design of information architecture and system interaction patterns",
        "Close collaboration with AI team to design model data display and intelligent alert system",
        "Created dedicated design system with components optimized for real-time data",
        "Continuous collaboration with engineering team for performance optimization and proper implementation",
        "Conducted usability tests with operators and iterated design based on feedback",
      ],
    },
    myProcess: {
      description:
        "Followed a structured design process emphasizing deep research in the real environment, close collaboration with technical teams, and continuous validation with end users.",
      steps: [
        "Discovery & Research: 2-week field presence at control center, 20 interviews, and 4 months of operational log analysis",
        "Information Architecture: Design of three-layer data hierarchy and definition of interaction patterns for normal and critical modes",
        "Design System: Creation of dedicated components focusing on high performance and real-time data visualization",
        "Prototyping: Built interactive prototypes in Figma and Framer for concept validation with operators",
        "Implementation & Optimization: Continuous collaboration with engineering for WebGL optimization and real-world performance testing",
      ],
    },
    myDeliverables: [
      "Complete documentation of information architecture and user flows",
      "Figma design system with over 75 dedicated components",
      "Interactive prototypes for all key scenarios",
      "Data visualization guidelines and color-coding system",
      "Usability testing reports and improvement recommendations",
      "Design handoff documentation for engineering team",
    ],
    gallery: {
      title: "Project Images",
      images: [
        "https://images.unsplash.com/photo-1617886322168-72b886573c35?w=1200&q=80",
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=80",
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80",
        "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=1200&q=80",
        "https://images.unsplash.com/photo-1483058712412-4245e9b90334?w=1200&q=80",
        "https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=1200&q=80",
      ],
    },
  },
  {
    id: 2,
    projectName: "Sharif University of Technology Laboratory Information System",
    productType: "University LIMS",
    tagline:
      "Design of a comprehensive laboratory management system for Sharif University of Technology that improves laboratory processes, sample management, and reporting.",
    thumbnailImage: imgHero,
    heroImage: imgHero,
    metric: "40% reduction in sample registration time",
    summary:
      "Design of a comprehensive laboratory management system for Sharif University of Technology that improves laboratory processes, sample management, and reporting.",
    timeline: "6 months (2023-2024)",
    role: "UX/UI Designer",
    team: "Product Designer, Developers, Product Manager",
    tools: ["Figma", "FigJam", "Maze", "Google Analytics"],
    tags: ["LIMS", "User Research", "Process Design", "Advanced UX"],
    overview:
      "Design of a comprehensive laboratory management system for Sharif University of Technology that improves laboratory processes, sample management, and reporting. This project aimed to simplify complex processes, increase transparency in sample status, and create an efficient reporting system.",
    challenge: {
      title: "Design Challenges",
      description:
        "The main challenge was designing a system that could manage the complexities of laboratory processes, provide necessary transparency, and remain usable for users with varying levels of technical knowledge.",
      painPoints: [
        "Complex sample registration process: Multiple time-consuming steps to register one sample, need to enter repetitive information, lack of proper guidance during registration",
        "Lack of transparency in sample status: Difficulty tracking sample status, no timely notifications, no overview of the process",
        "Reporting issues: Difficulty extracting required reports, no report customization capability, time-consuming report preparation",
        "Access limitations: Lack of proper role-based system, difficulty in managing permissions, security issues",
        "Technical challenges: Lack of integration with existing systems, infrastructure limitations, need for data synchronization",
        "User challenges: Different user skill levels, resistance to change, need for training",
      ],
    },
    research: {
      methods: [
        {
          name: "Initial Interviews with Lab Operators (130 participants)",
          detail:
            "Initial interviews with 130 laboratory operators to broadly understand needs, daily challenges, and pain points in using the current system.",
        },
        {
          name: "In-Depth Interviews with Key Stakeholders (20 participants)",
          detail:
            "In-depth interviews with 20 key stakeholders including lab managers, supervisors, senior researchers, and key decision-makers to identify strategic needs.",
        },
        {
          name: "Usability Testing with Operators (20 participants)",
          detail:
            "Conducted 20 usability tests with laboratory operators to identify user interface issues, review workflows, and optimize processes.",
        },
        {
          name: "Competitive Analysis",
          detail:
            "Review of 5 similar systems at other universities and companies, identifying strengths and weaknesses, and extracting best practices.",
        },
        {
          name: "Field Observation (20 hours)",
          detail:
            "Observation of daily work process in the laboratory, identifying pain points and reviewing user interactions with the existing system.",
        },
      ],
      insights: [
        "73% of users find the current process complex - average sample registration time: 15 minutes - 45% report errors in data entry",
        "85% of users need easier tracking - lack of timely notifications - difficulty finding samples",
        "Average report preparation time: 45 minutes - 60% dissatisfaction with current system - need for report customization",
        "Skill level diversity: 40% beginner users, 35% intermediate, 25% advanced",
        "68% request mobile access - need to check status anytime - ability to quickly register from lab location",
        "High concern about security - need for precise access control - importance of privacy protection",
      ],
    },
    process: {
      steps: [
        {
          title: "Current Process (Before Design)",
          description:
            "1. Manual sample receipt 2. Recording information on paper forms 3. Manual data entry into system 4. Conducting tests 5. Manual results recording 6. Preparing reports with Word/Excel 7. Physical or email delivery of reports. Issues: Time-consuming, many human errors, no tracking capability, data duplication.",
        },
        {
          title: "Designed Process (After Design)",
          description:
            "1. Sample barcode scanning 2. Automatic entry of basic information 3. Digital form completion 4. Automatic system recording 5. Testing and online results recording 6. Automatic report generation 7. Digital sharing and archiving. Improvements: 60% process time reduction, 80% reduction in registration errors, real-time tracking capability, elimination of data duplication.",
        },
        {
          title: "User-Centered Approach",
          description:
            "Design based on real user needs, continuous testing with users, and iterative improvement based on feedback. Feature prioritization: process registration simplification (first priority), transparency and tracking (second priority), reporting (third priority).",
        },
        {
          title: "Gradual Design",
          description:
            "Phased feature release, simultaneous user training, and reducing resistance to change to ensure successful adoption of the new system.",
        },
      ],
    },
    solution: {
      description:
        "The new system is a unified platform managing the entire sample lifecycle from initial registration to final results delivery. Design based on principles of simplicity, transparency, efficiency, and security.",
      features: [
        {
          title: "Simplified Sample Registration Process",
          description:
            "Multi-step form with progress bar, automatic filling of repetitive information, text and visual guidance at each step, and automatic draft saving to reduce errors and registration time.",
        },
        {
          title: "Comprehensive Dashboard and Notifications",
          description:
            "Overview of sample status, smart and timely notifications, analytical charts for better management, and advanced filters for quick search.",
        },
        {
          title: "Advanced Reporting System",
          description:
            "Pre-defined templates for common reports, full customization capability, automatic report generation at specified times, and easy sharing with the team.",
        },
        {
          title: "Role-Based Access Management",
          description:
            "Definition of different roles for users, precise access control to sensitive information, activity logs for enhanced security, and multi-layer security for data protection.",
        },
        {
          title: "Optimized User Interface",
          description:
            "Responsive design for use on different devices, mobile and tablet access for work at lab location, dark/light mode for user comfort, and multilingual support.",
        },
      ],
    },
    results: {
      metrics: [
        { value: "40%", label: "Reduction in sample registration time" },
        { value: "35%", label: "Increase in user satisfaction" },
        { value: "50%", label: "Reduction in data entry errors" },
        { value: "60%", label: "Overall process time reduction" },
        { value: "80%", label: "Reduction in registration errors" },
        { value: "15min → 9min", label: "Average sample registration time" },
      ],
      quote: {
        text: "The new system has truly transformed things. Previously, registering each sample was a hassle, now it's done with a few clicks. The best part is I can see my samples' status anytime without needing to call.",
        author: "Dr. Reza Mohammadi",
        role: "Assistant Professor of Chemistry, Sharif University",
      },
    },
    learnings: [
      "Simplicity: Simple and intuitive user interface, elimination of unnecessary complexities, and focus on core tasks had a huge impact on adoption",
      "Transparency: Clear status display, timely notifications, and immediate user feedback were among the most important needs",
      "Efficiency: Reducing the number of steps, automating repetitive tasks, and practical shortcuts drastically reduced work time",
      "Flexibility: User interface customization, support for different work methods, and role-based adjustability were essential",
      "Accessibility: Support for accessibility standards and responsive design enabled use on different devices",
      "Security: Protection of sensitive data, precise access control, and information encryption gained user trust",
      "Scalability: Designing for future growth and flexible architecture enabled adding new features",
    ],
    myRole: {
      description:
        "As UX/UI Designer, I had complete responsibility for the system UX/UI design from user research to final delivery.",
      responsibilities: [
        "Led user research including initial interviews with 130 lab operators, 20 in-depth interviews with key stakeholders, and 20 hours of field observation",
        "Complete mapping of current processes and design of optimized processes",
        "Complete UI design, information architecture, and interaction patterns",
        "Created unified design system with adherence to accessibility and security principles",
        "Close collaboration with product team and developers throughout 6 months of implementation",
        "Conducted 20 usability tests with laboratory operators and continuous improvement based on feedback",
      ],
    },
    myProcess: {
      description:
        "User-centered design process focusing on deep understanding of real user needs, continuous testing, and iterative improvement based on feedback.",
      steps: [
        "Research & Discovery: Initial interviews with 130 lab operators, 20 in-depth interviews with key stakeholders, 20 hours of field observation, and analyzed 5 competitors to identify needs and pain points",
        "Analysis & Strategy: Feature prioritization based on research findings - registration simplification, transparency, and reporting",
        "Information Architecture: User flow design for different roles and system information structure definition",
        "Design & Prototyping: Wireframe creation, interactive prototyping, and complete visual design in Figma with adherence to design principles",
        "Testing & Improvement: 20 usability tests with laboratory operators, feedback collection, and iterative design improvement",
        "Delivery & Collaboration: Close work with development team to ensure proper implementation and adherence to design principles",
      ],
    },
    myDeliverables: [
      "Complete user research documentation with 130 operator interviews, 20 in-depth stakeholder interviews, and key findings",
      "User flow map for main processes and different roles",
      "Figma design system with unified and reusable components",
      "Interactive prototypes for all key scenarios and main flows",
      "7 pages of complete design documentation including challenges, solutions, process, research, insights, and strategy",
      "20 usability testing reports with laboratory operators and improvement recommendations",
      "Design handoff documentation for developers",
    ],
    gallery: {
      title: "Case Study Design Documentation",
      images: [
        imgHero,       // Section 01: Overview and project introduction
        imgChallenges, // Section 02: Design challenges
        imgSolutions,  // Section 03: Solutions and features
        imgProcess,    // Section 04: Current vs future process
        imgResearch,   // Section 05: Research and discovery
        imgInsights,   // Section 06: Key insights
        imgStrategy,   // Section 07: Design strategy and principles
      ],
    },
  },
  {
    id: 3,
    projectName: "Qazvin Bus Transportation System Design",
    productType: "Public Transportation Management System",
    tagline:
      "Comprehensive bus fleet management system design including passenger app, management dashboard, and real-time tracking system.",
    thumbnailImage:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1080&q=80",
    metric: "45% increase in passenger satisfaction",
    summary:
      "Complete design of Qazvin city smart transportation system including passenger mobile app, city management panel, and real-time bus tracking system.",
    timeline: "10 months",
    role: "Senior AI Product Designer",
    team: "",
    tools: ["Figma", "Framer", "Miro", "Optimal Workshop", "Hotjar"],
    tags: ["Public Transport", "Urban Systems", "Mobile App", "Multi-channel UX"],
    overview:
      "Qazvin Bus Organization sought to digitalize the city's public transportation system. Before this project, passengers had no way to know the exact bus arrival time, city managers had no complete view of fleet performance, and valuable data about travel patterns was not collected. The goal was to design a comprehensive system that would improve passenger experience while giving city management the tools needed to optimize routes.",
    challenge: {
      title: "Bridging Passenger and Management",
      description:
        "The main challenge was designing two separate but connected systems: one for passengers focusing on simplicity and quick access to information, and another for managers focusing on data analysis and operational optimization.",
      painPoints: [
        "Passengers had no way to predict bus arrival time and had to wait at the station",
        "Lack of transparency in routes, stations, and fares",
        "City managers had no real-time access to fleet status and travel patterns",
        "No reporting system for passenger issues and suggestions",
        "Inability to plan trips for passengers",
      ],
    },
    research: {
      methods: [
        {
          name: "Field Research and Observation",
          detail:
            "Presence at stations and on buses at different times of day to observe passenger behavior, pain points, and usage patterns. Recorded complete bus travel experience.",
        },
        {
          name: "Stakeholder Interviews",
          detail:
            "Conducted 45 interviews with regular passengers, drivers, bus organization managers, city staff, and urban transportation experts.",
        },
        {
          name: "Extensive Survey",
          detail:
            "Conducted online and in-person survey of 320 passengers to understand travel patterns, needs, and expectations from a digital system.",
        },
        {
          name: "Similar Systems Analysis",
          detail:
            "Reviewed transportation systems of major Iranian cities and successful international examples like London, Seoul, and Singapore.",
        },
      ],
      insights: [
        "87% of passengers were willing to use a mobile app if the information was accurate",
        "Passengers' most important need: knowing the exact bus arrival time (not just fixed schedule)",
        "Managers needed analytical data to optimize routes and reduce costs",
        "Many passengers were unaware of possible routes and missed bus travel opportunities",
      ],
    },
    process: {
      steps: [
        {
          title: "Product Strategy and Feature Definition",
          description:
            "Defined two main products: 1) Passenger mobile app focusing on bus tracking, trip planning, and notifications 2) Management dashboard focusing on real-time monitoring, data analysis, and reporting.",
        },
        {
          title: "Passenger App UX Design",
          description:
            "Designed simple and visual interface for mobile app with interactive map, route search, real-time bus tracking, and smart notifications. Focus on speed of access to key information.",
        },
        {
          title: "Management and Analytics Dashboard",
          description:
            "Created comprehensive dashboard for managers displaying real-time status of entire fleet, travel pattern analysis, identification of high and low traffic routes, optimization planning, and fleet management.",
        },
        {
          title: "Unified Design System",
          description:
            "Created unified design system used in mobile app, website, and management dashboard. Defined shared components, colors, typography, and interaction patterns.",
        },
      ],
    },
    solution: {
      description:
        "A complete digital ecosystem including mobile app for passengers, management dashboard for the organization, and backend system for tracking and analysis. Design based on principles of simplicity, accessibility, and data-driven approach.",
      features: [
        {
          title: "Passenger Mobile App",
          description:
            "Interactive map with real-time bus display, origin-destination route search, arrival time calculation, smart notifications, and trip planner. Simple interface focusing on speed and ease of use.",
        },
        {
          title: "Real-Time Tracking",
          description:
            "GPS system displaying exact position of all buses in real-time. Arrival time calculation based on actual traffic and road conditions. Display of bus occupancy.",
        },
        {
          title: "Management Dashboard",
          description:
            "Comprehensive control panel for managers displaying key KPIs, travel pattern analysis, identification of high and low traffic routes, fleet management, and optimal planning.",
        },
        {
          title: "Analysis and Reporting System",
          description:
            "Advanced analytical tools for trend review, pattern identification, demand forecasting, and route optimization. Automatic and customizable reports.",
        },
      ],
    },
    results: {
      metrics: [
        { value: "45%", label: "Increase in passenger satisfaction" },
        { value: "230,000", label: "App downloads in first 6 months" },
        { value: "65%", label: "Reduction in passenger complaints" },
        { value: "18%", label: "Increase in number of passengers" },
        { value: "32%", label: "Improvement in fleet efficiency" },
        { value: "4.3 of 5", label: "App rating in stores" },
      ],
      quote: {
        text: "This app has really made life easier. Before I had to guess when the bus would come, now I know exactly when to leave home. I can even see how crowded the bus is.",
        author: "Maryam Karimi",
        role: "Regular Passenger, Qazvin",
      },
    },
    learnings: [
      "Data accuracy and reliability is more important than number of features — passengers prefer one accurate feature to ten approximate ones",
      "Designing for limited internet scenarios was essential — offline capability and low data volume were key",
      "Training users through interactive onboarding increased adoption rate by 40%",
      "Close collaboration with drivers and bus staff in design reduced resistance to technology",
    ],
    myRole: {
      description:
        "As Senior AI Product Designer, I was responsible for complete UX/UI design for mobile app, management dashboard, and design system.",
      responsibilities: [
        "Led extensive user research including field observation, 45 interviews, and survey of 320 people",
        "Complete information architecture and user flow design for app and dashboard",
        "Created unified design system for all platforms",
        "Mobile app UI design (iOS and Android)",
        "Web management dashboard design",
        "Continuous collaboration with development team, testing, and improvement based on user feedback",
      ],
    },
    myProcess: {
      description:
        "Comprehensive design process focusing on deep understanding of two different user groups' needs (passengers and managers) and creating unified experience for both.",
      steps: [
        "User Research: Field observation, in-depth interviews, extensive survey, and similar systems analysis",
        "Product Strategy: Feature definition, prioritization, and development roadmap",
        "Information Architecture: Information structure design, user flows, and user journey maps",
        "Interface Design: Wireframe, prototype, and complete visual design for mobile and web",
        "Testing & Optimization: Usability testing with 35 users, beta testing, and continuous improvement",
      ],
    },
    myDeliverables: [
      "Complete user research documentation and created personas",
      "Information architecture and user flow map for all platforms",
      "Comprehensive design system with over 100 components",
      "Complete mobile app design (45+ screens)",
      "Management dashboard design (25+ screens)",
      "Interactive prototypes for testing and presentation",
      "Handoff documentation and implementation guide for developers",
    ],
    gallery: {
      title: "Project Images",
      images: [
        "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1200&q=80",
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&q=80",
        "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80",
        "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&q=80",
        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80",
        "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200&q=80",
      ],
    },
  },
];
