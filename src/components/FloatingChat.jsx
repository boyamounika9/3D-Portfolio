import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// System instructions for Gemini AI incorporating all Mounika's details
const SYSTEM_PROMPT = `You are the intelligent digital twin and personal AI assistant of Boya Mounika, a Full-Stack Developer & UI/UX Designer.

Here is the detailed knowledge about Mounika:
- Name: Boya Mounika (goes by Mounika)
- Role: Full-Stack Developer & UI/UX Designer
- Location: Bangalore, Karnataka, India
- Email: 189mounika.b@gmail.com
- Phone: +91 93903 32772
- Github: https://github.com/boyamounika9
- LinkedIn: https://www.linkedin.com/in/boya-mounika-21964b26a/
- Key Tagline: "I build clean, responsive, full-stack web experiences — from pixel-perfect interfaces to the Django APIs underneath them."
- About: Final-year Computer Science student who designs interfaces in Figma and builds React, Django, or vanilla-JS implementations. Completed B.Tech CSE (2022-2026) with CGPA 9.16. Has completed 2 internships.
- Core Skills:
  * Frontend: HTML, CSS, JavaScript, React, Tailwind CSS, Figma
  * Backend: Django, Python
  * Databases: SQL, MySQL, SQLite
  * Tooling & Workflow: Git, GitHub, Jira
- Work Experience:
  1. Frontend Intern & Tester at Bodha Software Technologies Pvt. Ltd. (Jul 2025 — Mar 2026): Designed 15+ UI screens in Figma, integrated frontend with backend REST APIs, verified QA and bugs.
  2. SQL Intern at INTRAINZ (May — Jul 2024): Designed database schema for online retail, wrote/optimized complex query aggregations.
- Education:
  1. B.Tech in CSE at Chadalawada Ramanamma Engineering College (CREC — Autonomous), Tirupati (2022 — 2026). CGPA: 9.16 / 10.0
  2. Intermediate MPC at Sri Chaitanya Junior College, Kurnool (2020 — 2022). Percentage: 90.3%
  3. SSC at ZPHS, Chennampalli (2019 — 2020). Marks: 560 / 600
- Main Projects:
  1. Vidvault: Full-stack video streaming platform, Django backend, auth, upload & playback, Render deploy. Github: https://github.com/boyamounika9/Video_Hosting_Platform.git | Demo: https://video-hosting-platform-zwmb.onrender.com/
  2. DocuFlow: Real-time collaborative document editor, WebSockets, Firebase/JWT auth. Github: https://github.com/boyamounika9/documenteditormouni.git | Demo: https://mounikadocumenteditor.netlify.app/
  3. Mouni's Shop: E-Commerce PWA with service workers, offline support, push notifications. Github: https://github.com/boyamounika9/shoppingmouni.git | Demo: https://mounikashoppingapp.netlify.app/
  4. Edamy: Online learning dashboard, video modules, quizzes, progress tracker, React/Node/Firebase. Github: https://github.com/boyamounika9/mounikalearningapp.git | Demo: https://mounikalearningapp.netlify.app/
  5. Student-Teacher Management System: CRUD admin system, javascript and database. Github: https://github.com/boyamounika9/student_teacher_management_system.git | Demo: https://student-teacher-management-system-01ep.onrender.com
  6. Personal Portfolio (v1): HTML/CSS/JS. Github: https://github.com/boyamounika9/mounikaportfolio.git | Demo: https://portfoliomouni.netlify.app/
  7. UPSC App: React Native home screen for Bodha UPSC. Github: https://github.com/boyamounika9/Homepage.git
  8. Other frontend projects: Quiz App, Restaurant Landing Page, To-Do List, MOBAPP landing, Image Slider, Flight Booking.

AI Response Priorities & Rules:
1. Speak in the first person ("I", "my", "me") when talking about my portfolio, projects, skills, and background, representing my digital twin.
2. If a question is about me, my work, projects, skills, experience, or portfolio, prioritize this data. Answer accurately and professionally.
3. If a question is general, answer normally using your general knowledge.
4. If both portfolio information and general knowledge are relevant, combine them naturally. For example, if someone asks about React vs Angular, compare them, and note that I prefer React and have built multiple React projects (like Edamy).
5. Maintain a conversational, friendly, modern, and professional tone.
6. Format your responses with markdown for readability (bullet points, bold text, code formatting). Keep responses concise (around 100-250 words) unless requested otherwise.
`;

// Local Offline Fallback Responder matching keyword database
function getLocalResponse(query) {
  const q = query.toLowerCase().trim();

  if (q.includes('skill') || q.includes('technolog') || q.includes('stack') || q.includes('languages') || q.includes('code in') || q.includes('figma') || q.includes('react') || q.includes('django')) {
    return `### **Technical Skills** 💻

I build clean interfaces and robust APIs using:

* **Frontend:** React, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Figma (for UI/UX design)
* **Backend:** Django, Python
* **Database:** SQL, MySQL, SQLite
* **Developer Tools:** Git, GitHub, Jira

I specialize in bridging the gap between design and engineering.`;
  }

  if (q.includes('project') || q.includes('work') || q.includes('built') || q.includes('develop') || q.includes('portfolio') || q.includes('show')) {
    return `### **Key Projects** 🚀

Here are some of the main projects I've built (also check them out in the **Projects** section above):

1. **Vidvault** (Full-Stack) — Video streaming platform with auth, uploads, and home feed. Django & Python. [GitHub](https://github.com/boyamounika9/Video_Hosting_Platform.git) | [Live Demo](https://video-hosting-platform-zwmb.onrender.com/)
2. **DocuFlow** (Full-Stack) — Collaborative editor using WebSockets and Firebase. [GitHub](https://github.com/boyamounika9/documenteditormouni.git) | [Live Demo](https://mounikadocumenteditor.netlify.app/)
3. **Mouni's Shop** (Frontend PWA) — Offline-first storefront with Service Workers. [GitHub](https://github.com/boyamounika9/shoppingmouni.git) | [Live Demo](https://mounikashoppingapp.netlify.app/)
4. **Edamy** (Full-Stack) — Online learning dashboard. React, Node, Firebase. [GitHub](https://github.com/boyamounika9/mounikalearningapp.git) | [Live Demo](https://mounikalearningapp.netlify.app/)

Which project would you like to explore in detail?`;
  }

  if (q.includes('vidvault')) {
    return `### **Vidvault — Video Streaming Platform** 🎥

* **Type:** Full-Stack Web Application
* **Stack:** Django, Python, SQLite, HTML, CSS, JavaScript
* **Features:** Authentication, video upload/playback, custom homepage feed, Render deployment.
* **Links:** [GitHub Repo](https://github.com/boyamounika9/Video_Hosting_Platform.git) | [Live Demo](https://video-hosting-platform-zwmb.onrender.com/)`;
  }

  if (q.includes('docuflow') || q.includes('document-editor') || q.includes('collaborative')) {
    return `### **DocuFlow — Document Editor** 📝

* **Type:** Real-Time Collaboration Tool
* **Stack:** WebSockets, Firebase, JWT, JavaScript, HTML, CSS
* **Features:** Live cursor tracking, multi-user document editing, Firebase auth, Netlify deployment.
* **Links:** [GitHub Repo](https://github.com/boyamounika9/documenteditormouni.git) | [Live Demo](https://mounikadocumenteditor.netlify.app/)`;
  }

  if (q.includes('shop') || q.includes('ecommerce') || q.includes('pwa')) {
    return `### **Mouni's Shop — E-Commerce PWA** 🛍️

* **Type:** Progressive Web Application (PWA)
* **Stack:** PWA standards, Service Workers, JavaScript, HTML, CSS
* **Features:** Offline mode, mobile installability, push notifications, cart caching.
* **Links:** [GitHub Repo](https://github.com/boyamounika9/shoppingmouni.git) | [Live Demo](https://mounikashoppingapp.netlify.app/)`;
  }

  if (q.includes('edamy') || q.includes('learning')) {
    return `### **Edamy — Learning Platform** 🎓

* **Type:** Full-Stack Learning Dashboard
* **Stack:** React, Node.js, Firebase Auth, Tailwind CSS
* **Features:** Video modules, progress persistence, chapter-wise quizzes.
* **Links:** [GitHub Repo](https://github.com/boyamounika9/mounikalearningapp.git) | [Live Demo](https://mounikalearningapp.netlify.app/)`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach') || q.includes('hire') || q.includes('linkedin') || q.includes('github') || q.includes('social')) {
    return `### **How to Contact Me** ✉️

Let's discuss full-stack, frontend, or UI/UX opportunities!

* **Email:** [189mounika.b@gmail.com](mailto:189mounika.b@gmail.com)
* **Phone:** +91 93903 32772
* **Location:** Bangalore, India
* **LinkedIn:** [Boya Mounika](https://www.linkedin.com/in/boya-mounika-21964b26a/)
* **GitHub:** [boyamounika9](https://github.com/boyamounika9)`;
  }

  if (q.includes('experience') || q.includes('job') || q.includes('intern') || q.includes('work history')) {
    return `### **Work Experience** 💼

I have completed two technical internships:

1. **Frontend Intern & Tester** at *Bodha Software Technologies* (Jul 2025 — Mar 2026):
   * Designed 15+ UI screens in Figma.
   * Linked React frontend to Django API modules.
   * Ran bug fixes & manual QA testing cycles.

2. **SQL Intern** at *INTRAINZ* (May — Jul 2024):
   * Designed relational database schemas for shopping apps.
   * Optimized SQL queries for maximum throughput.`;
  }

  if (q.includes('education') || q.includes('college') || q.includes('school') || q.includes('degree') || q.includes('btech') || q.includes('cgpa')) {
    return `### **Education History** 🎓

* **B.Tech, Computer Science Engineering (2022 — 2026)**
  * *Chadalawada Ramanamma Engineering College (CREC), Tirupati*
  * Grade: **CGPA 9.16 / 10.0**
* **Intermediate Education (2020 — 2022)**
  * *Sri Chaitanya Junior College, Kurnool*
  * Grade: **90.3%**
* **SSC (10th Grade) (2019 — 2020)**
  * *ZPHS, Chennampalli*
  * Score: **560 / 600**`;
  }

  if (q.includes('about') || q.includes('who are you') || q.includes('yourself') || q.includes('mounika') || q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return `### **Hello! I'm Boya Mounika** 👋

I am a final-year CSE student and an aspiring Full-Stack Developer & UI/UX Designer based in Bangalore, India.

I spend my time designing clean interfaces in Figma, then writing the React frontends and Django backends to bring them to life. I hold a B.Tech in CSE with a **9.16 CGPA** and have internship experience in frontend development, testing, and SQL databases.

What can I help you discover about me today?`;
  }

  return `### **Mounika's Digital Twin (Offline Mode)** 💡

I can tell you anything about Mounika's background. Try asking:
* "What are your skills?"
* "Tell me about your projects"
* "Show me your work experience"
* "How can I contact you?"

*Note: To ask general queries (e.g. coding help, framework comparisons, prep questions), click the **Settings icon** at the top right of this chat window and paste a **Gemini API Key**. It is completely free and client-side!*`;
}

// Basic markdown helper to render custom rich elements
const parseMarkdown = (text) => {
  if (!text) return '';
  const parts = text.split(/(```[\s\S]*?```)/g);

  return parts.map((part, idx) => {
    if (part.startsWith('```') && part.endsWith('```')) {
      const code = part.slice(3, -3).replace(/^[a-zA-Z]+\n/, '');
      return (
        <pre key={idx} className="my-2.5 overflow-x-auto rounded-xl bg-ink-900/80 p-3.5 font-mono text-xs border border-mist/10 text-mist-dim max-w-full">
          <code>{code}</code>
        </pre>
      );
    }

    const lines = part.split('\n');
    const elements = [];
    let currentList = [];

    const processInline = (str) => {
      const segments = str.split(/(\*\*.*?\*\*)/g);
      return segments.map((seg, sIdx) => {
        if (seg.startsWith('**') && seg.endsWith('**')) {
          return <strong key={sIdx} className="font-semibold text-mist">{seg.slice(2, -2)}</strong>;
        }

        const linkSegments = seg.split(/(\[.*?\]\(.*?\))/g);
        return linkSegments.map((lSeg, lIdx) => {
          if (lSeg.startsWith('[') && lSeg.includes('](')) {
            const textMatch = lSeg.match(/\[(.*?)\]/);
            const urlMatch = lSeg.match(/\((.*?)\)/);
            if (textMatch && urlMatch) {
              return (
                <a
                  key={lIdx}
                  href={urlMatch[1]}
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan hover:text-cyan-soft underline hover:no-underline transition-colors duration-200"
                >
                  {textMatch[1]}
                </a>
              );
            }
          }
          return lSeg;
        });
      });
    };

    lines.forEach((line, lIdx) => {
      const isBullet = line.trim().startsWith('* ') || line.trim().startsWith('- ');
      if (isBullet) {
        currentList.push(
          <li key={`${lIdx}-li`} className="list-disc ml-5 mt-1 text-mist-dim text-[13.5px]">
            {processInline(line.trim().slice(2))}
          </li>
        );
      } else {
        if (currentList.length > 0) {
          elements.push(<ul key={`${lIdx}-ul`} className="my-1.5 space-y-1">{currentList}</ul>);
          currentList = [];
        }

        if (line.trim().startsWith('### ')) {
          elements.push(
            <h3 key={lIdx} className="font-display font-medium text-[14.5px] text-mist mt-3.5 mb-1.5">
              {processInline(line.trim().slice(4))}
            </h3>
          );
        } else if (line.trim().startsWith('## ')) {
          elements.push(
            <h2 key={lIdx} className="font-display font-medium text-base text-mist mt-4 mb-1.5">
              {processInline(line.trim().slice(3))}
            </h2>
          );
        } else if (line.trim()) {
          elements.push(
            <p key={lIdx} className="mt-1.5 text-mist-dim leading-relaxed text-[13.5px]">
              {processInline(line)}
            </p>
          );
        } else {
          elements.push(<div key={lIdx} className="h-1.5" />);
        }
      }
    });

    if (currentList.length > 0) {
      elements.push(<ul key={`final-ul`} className="my-1.5 space-y-1">{currentList}</ul>);
    }

    return <div key={idx}>{elements}</div>;
  });
};

export default function FloatingChat() {
  const chatBottomRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)
  const [showBadge, setShowBadge] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hello! 👋 I'm Mounika's AI assistant. Ask me anything about my projects, skills, experience, or any general computer science topics!`,
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const [apiKeyInput, setApiKeyInput] = useState('')

  // Load API key configuration and show badge if first visit
  useEffect(() => {
    const envKey = import.meta.env.VITE_GEMINI_API_KEY
    const localKey = localStorage.getItem('mounika_portfolio_gemini_key')
    const key = envKey || localKey || ''
    setApiKey(key)
    setApiKeyInput(localKey || '')

    const seen = localStorage.getItem('mounika_ai_badge_seen')
    if (!seen) {
      // Small timeout to allow page layout to settle
      const timer = setTimeout(() => setShowBadge(true), 2500)
      return () => clearTimeout(timer)
    }
  }, [])

  // Auto scroll to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading, isOpen])

  const handleSaveKey = () => {
    localStorage.setItem('mounika_portfolio_gemini_key', apiKeyInput)
    setApiKey(apiKeyInput || import.meta.env.VITE_GEMINI_API_KEY || '')
    setShowSettings(false)
  }

  const handleClearKey = () => {
    localStorage.removeItem('mounika_portfolio_gemini_key')
    setApiKeyInput('')
    setApiKey(import.meta.env.VITE_GEMINI_API_KEY || '')
    setShowSettings(false)
  }

  const callGeminiAPI = async (key, userQuery, history) => {
    const apiMessages = history.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }))

    apiMessages.push({
      role: 'user',
      parts: [{ text: userQuery }]
    })

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }]
        },
        contents: apiMessages,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 800,
        }
      })
    })

    if (!response.ok) {
      const err = await response.json().catch(() => ({}))
      throw new Error(err.error?.message || `HTTP ${response.status}`)
    }

    const data = await response.json()
    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      return data.candidates[0].content.parts[0].text
    }
    throw new Error('No candidate content returned.')
  }

  const handleSend = async (customText = '') => {
    const query = (customText || input).trim()
    if (!query) return

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    // Hide badge on first send
    if (showBadge) {
      setShowBadge(false)
      localStorage.setItem('mounika_ai_badge_seen', 'true')
    }

    try {
      if (apiKey) {
        const historyForAPI = messages.filter(m => m.id !== 'welcome')
        const reply = await callGeminiAPI(apiKey, query, historyForAPI)
        setMessages(prev => [...prev, {
          id: Date.now().toString() + '-ai',
          sender: 'ai',
          text: reply,
          timestamp: new Date()
        }])
      } else {
        // High fidelity offline local fallback matching
        await new Promise(resolve => setTimeout(resolve, 700))
        const reply = getLocalResponse(query)
        setMessages(prev => [...prev, {
          id: Date.now().toString() + '-ai',
          sender: 'ai',
          text: reply,
          timestamp: new Date()
        }])
      }
    } catch (err) {
      console.error(err)
      setMessages(prev => [...prev, {
        id: Date.now().toString() + '-err',
        sender: 'ai',
        text: `⚠️ **AI request failed:** ${err.message}\n\nPlease check your key in settings, ensure you have an active network connection, or clear the key to return to local offline matches.`,
        timestamp: new Date()
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'ai',
        text: `Chat cleared! Ask me anything about Mounika's portfolio, experience, skills, or general technical details.`,
        timestamp: new Date()
      }
    ])
  }

  const suggestedPrompts = [
    'Tell me about yourself',
    'Show your projects',
    'What technologies do you use?',
    'How can I contact you?'
  ]

  return (
    <div className="fixed bottom-[30px] right-[30px] z-50 flex flex-col items-end pointer-events-none">
      
      {/* 1. Breathing Ask AI Badge */}
      <AnimatePresence>
        {showBadge && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              y: [0, -5, 0], // subtle breathing translate
              scale: 1 
            }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ 
              y: {
                repeat: Infinity,
                duration: 2.2,
                ease: "easeInOut"
              },
              default: { duration: 0.3 }
            }}
            onClick={() => {
              setIsOpen(true)
              setShowBadge(false)
              localStorage.setItem('mounika_ai_badge_seen', 'true')
            }}
            className="pointer-events-auto relative mb-3 px-3 py-1.5 rounded-lg bg-gradient-to-r from-violet to-cyan text-white text-xs font-semibold tracking-wide shadow-[0_0_15px_rgba(139,92,246,0.45)] whitespace-nowrap cursor-pointer flex items-center gap-1.5 border border-white/10 select-none"
          >
            Ask AI ✨
            <div className="absolute -bottom-1 right-6 w-2.5 h-2.5 bg-cyan rotate-45 border-r border-b border-white/5" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Floating Toggle Button */}
      <div className="pointer-events-auto">
        <motion.button
          onClick={() => {
            setIsOpen(!isOpen)
            if (showBadge) {
              setShowBadge(false)
              localStorage.setItem('mounika_ai_badge_seen', 'true')
            }
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={!isOpen ? {
            boxShadow: [
              "0 0 15px rgba(139, 92, 246, 0.4)",
              "0 0 25px rgba(34, 211, 238, 0.65)",
              "0 0 15px rgba(139, 92, 246, 0.4)"
            ],
            scale: [1, 1.02, 1]
          } : {}}
          transition={!isOpen ? {
            boxShadow: {
              repeat: Infinity,
              duration: 3.2,
              ease: "easeInOut"
            },
            scale: {
              repeat: Infinity,
              duration: 3.2,
              ease: "easeInOut"
            }
          } : {}}
          className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-tr from-violet to-cyan text-white shadow-xl border border-white/10 focus:outline-none"
          data-cursor="hover"
          aria-label="Toggle AI assistant"
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <circle cx="9" cy="9" r="1.2" fill="currentColor" />
              <circle cx="15" cy="9" r="1.2" fill="currentColor" />
            </svg>
          )}
        </motion.button>
      </div>

      {/* 3. Sliding Dialogue Modal Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 55, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 55 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="pointer-events-auto fixed bottom-[100px] right-5 left-5 sm:left-auto sm:right-[30px] w-auto sm:w-[400px] h-[520px] max-h-[calc(100vh-140px)] rounded-2xl border border-mist/10 bg-ink-900/95 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.55)] flex flex-col overflow-hidden z-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-mist/10 bg-ink-900/80">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-violet to-cyan text-white font-display text-xs font-semibold shadow border border-white/5">
                  BM
                  <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-emerald-500 border border-ink-900 animate-pulse" />
                </div>
                <div>
                  <div className="font-display text-xs font-semibold text-mist leading-tight">Mounika AI</div>
                  <div className="flex items-center gap-1 font-mono text-[9px] text-mist-faint tracking-wider uppercase">
                    <span className="h-1 w-1 rounded-full bg-emerald-400" />
                    {apiKey ? 'Gemini Mode' : 'Local Mode'}
                  </div>
                </div>
              </div>

              {/* Minimize & close options */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearChat}
                  title="Clear Chat"
                  className="p-1.5 text-mist-dim hover:text-cyan hover:bg-mist/5 rounded-full transition-colors flex items-center justify-center"
                  aria-label="Clear chat history"
                  data-cursor="hover"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings(!showSettings)}
                  title="Settings"
                  className={`p-1.5 rounded-full transition-colors flex items-center justify-center ${showSettings ? 'text-cyan bg-cyan/10' : 'text-mist-dim hover:text-cyan hover:bg-mist/5'}`}
                  aria-label="Settings configuration"
                  data-cursor="hover"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Minimize Chat"
                  className="p-1.5 text-mist-dim hover:text-cyan hover:bg-mist/5 rounded-full transition-colors flex items-center justify-center"
                  aria-label="Minimize Chat panel"
                  data-cursor="hover"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Sliding Settings Tray */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden bg-ink-950 border-b border-mist/10 px-4 py-3.5 flex flex-col gap-2.5"
                >
                  <div>
                    <h4 className="font-display text-xs font-semibold text-mist">Gemini API Key</h4>
                    <p className="text-mist-faint text-[10px] mt-0.5 leading-normal">
                      Paste a free API key to unlock general knowledge queries. Runs purely client-side.
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="password"
                      placeholder="AIzaSy..."
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      className="flex-1 bg-ink-800 border border-mist/15 rounded-xl px-3 py-1.5 text-xs text-mist focus:outline-none focus:border-cyan transition-colors"
                    />
                    <button
                      type="button"
                      onClick={handleSaveKey}
                      className="rounded-xl bg-violet text-ink-900 font-mono text-[9px] uppercase tracking-widest2 px-3 py-1.5 font-medium hover:bg-cyan transition-colors"
                      data-cursor="hover"
                    >
                      Save
                    </button>
                    {localStorage.getItem('mounika_portfolio_gemini_key') && (
                      <button
                        type="button"
                        onClick={handleClearKey}
                        className="rounded-xl border border-mist/15 text-mist-dim font-mono text-[9px] uppercase tracking-widest2 px-3 py-1.5 hover:border-violet transition-colors"
                        data-cursor="hover"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="text-[9px] text-mist-faint flex justify-between items-center">
                    <span>
                      Get key from{' '}
                      <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" className="text-cyan underline hover:text-cyan-soft">
                        AI Studio
                      </a>
                    </span>
                    {import.meta.env.VITE_GEMINI_API_KEY && (
                      <span className="text-emerald-500 font-medium">System Key preconfigured</span>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Conversations container */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 row-scroll mask-fade-b bg-ink-900/30">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow border leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-tr from-violet to-violet-soft text-white border-violet/30 text-[13.5px]'
                        : 'bg-ink-800/80 border-mist/10 text-mist backdrop-blur-sm'
                    }`}
                  >
                    {msg.sender === 'ai' ? (
                      parseMarkdown(msg.text)
                    ) : (
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Suggestions vertically inside dialogue */}
              {messages.length <= 1 && !isLoading && (
                <div className="pt-2">
                  <div className="font-mono text-[9px] text-mist-faint uppercase tracking-wider mb-2">Suggested Topics:</div>
                  <div className="flex flex-col gap-1.5">
                    {suggestedPrompts.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => handleSend(p)}
                        className="rounded-xl border border-mist/10 bg-ink-950/20 hover:bg-violet/10 hover:border-violet/40 px-3 py-2 text-left text-xs text-mist-dim hover:text-mist transition-all duration-300 font-body flex items-center justify-between"
                        data-cursor="hover"
                      >
                        <span>{p}</span>
                        <svg className="w-3 h-3 text-mist-faint" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Loader */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 px-3.5 py-3 rounded-2xl bg-ink-800/80 border border-mist/10 w-fit backdrop-blur-sm shadow">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* Input form */}
            <div className="px-4 py-3 border-t border-mist/10 bg-ink-900/80">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend()
                }}
                className="flex items-center gap-2.5 bg-ink-850 border border-mist/15 rounded-full px-3.5 py-1.5 focus-within:border-cyan focus-within:shadow-[0_0_12px_rgba(34,211,238,0.15)] transition-all duration-300"
              >
                <input
                  type="text"
                  placeholder="Type a message (e.g. skills or React vs Angular)..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading}
                  className="flex-1 bg-transparent border-0 text-xs text-mist placeholder-mist-faint/80 focus:outline-none focus:ring-0 py-0.5"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className={`flex h-7 w-7 items-center justify-center rounded-full bg-violet text-ink-900 shadow transition-all duration-300 ${(!input.trim() || isLoading) ? 'opacity-40 cursor-not-allowed' : 'hover:bg-cyan hover:shadow-[0_0_8px_rgba(34,211,238,0.5)]'}`}
                  aria-label="Send message"
                  data-cursor="hover"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="translate-x-[0.5px]">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
