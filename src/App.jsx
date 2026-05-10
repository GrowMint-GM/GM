import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bell,
  Calendar,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const schemes = [
  { id: 1, name: 'PM Mudra Loan', ministry: 'Ministry of Finance', category: 'Funding', eligibility: 'Startups and MSMEs', benefit: 'Loan support up to ₹10L', subsidy: '5-8%', status: 'Eligible' },
  { id: 2, name: 'Stand-Up India', ministry: 'SIDBI', category: 'Funding', eligibility: 'Women and SC/ST entrepreneurs', benefit: 'Loan from ₹10L to ₹1Cr', subsidy: '0%', status: 'Review' },
  { id: 3, name: 'PMEGP', ministry: 'KVIC', category: 'Subsidy', eligibility: 'Manufacturing and service units', benefit: 'Margin subsidy support', subsidy: '25-35%', status: 'Eligible' },
  { id: 4, name: 'PLI Scheme', ministry: 'Department of Industry', category: 'Incentive', eligibility: 'Manufacturing units', benefit: 'Production-linked incentive', subsidy: '4-6%', status: 'Documents' },
  { id: 5, name: 'Technology Upgradation', ministry: 'Ministry of MSME', category: 'Technology', eligibility: 'Registered MSMEs', benefit: 'Technology upgrade assistance', subsidy: '50%', status: 'Eligible' },
];

const experts = [
  { id: 1, name: 'Rajesh Kumar', role: 'Tax and Compliance', experience: '12 years', rating: 4.9, reviews: 245, price: 1500, location: 'Delhi', online: true },
  { id: 2, name: 'Meera Iyer', role: 'Tax and Compliance', experience: '9 years', rating: 4.8, reviews: 176, price: 1400, location: 'Chennai', online: true },
  { id: 3, name: 'Farhan Ali', role: 'Tax and Compliance', experience: '11 years', rating: 4.7, reviews: 208, price: 1600, location: 'Hyderabad', online: false },
  { id: 4, name: 'Priya Singh', role: 'Loan and Funding', experience: '8 years', rating: 4.8, reviews: 189, price: 1200, location: 'Bengaluru', online: true },
  { id: 5, name: 'Nikhil Verma', role: 'Loan and Funding', experience: '10 years', rating: 4.7, reviews: 154, price: 1300, location: 'Pune', online: true },
  { id: 6, name: 'Sana Khan', role: 'Loan and Funding', experience: '7 years', rating: 4.6, reviews: 121, price: 1100, location: 'Lucknow', online: false },
  { id: 7, name: 'Amit Patel', role: 'Business Strategy', experience: '15 years', rating: 4.7, reviews: 312, price: 2000, location: 'Mumbai', online: false },
  { id: 8, name: 'Kavya Menon', role: 'Business Strategy', experience: '13 years', rating: 4.8, reviews: 231, price: 2200, location: 'Kochi', online: true },
  { id: 9, name: 'Rohit Bansal', role: 'Business Strategy', experience: '10 years', rating: 4.6, reviews: 143, price: 1800, location: 'Jaipur', online: true },
  { id: 10, name: 'Neha Sharma', role: 'MSME Subsidy', experience: '10 years', rating: 4.9, reviews: 278, price: 1500, location: 'Chennai', online: true },
  { id: 11, name: 'Devika Rao', role: 'MSME Subsidy', experience: '8 years', rating: 4.8, reviews: 197, price: 1450, location: 'Bhopal', online: true },
  { id: 12, name: 'Harsh Gupta', role: 'MSME Subsidy', experience: '9 years', rating: 4.7, reviews: 166, price: 1350, location: 'Ahmedabad', online: false },
  { id: 13, name: 'Ananya Roy', role: 'Data Analyst', experience: '6 years', rating: 4.8, reviews: 132, price: 1700, location: 'Kolkata', online: true },
  { id: 14, name: 'Vikram Sethi', role: 'Data Analyst', experience: '8 years', rating: 4.7, reviews: 119, price: 1850, location: 'Gurugram', online: true },
  { id: 15, name: 'Ishita Nair', role: 'Data Analyst', experience: '5 years', rating: 4.6, reviews: 94, price: 1500, location: 'Bengaluru', online: false },
  { id: 16, name: 'Manav Desai', role: 'Logistics Manager', experience: '12 years', rating: 4.8, reviews: 201, price: 1900, location: 'Surat', online: true },
  { id: 17, name: 'Pooja Malhotra', role: 'Logistics Manager', experience: '9 years', rating: 4.7, reviews: 138, price: 1600, location: 'Delhi', online: true },
  { id: 18, name: 'Arvind Pillai', role: 'Logistics Manager', experience: '11 years', rating: 4.6, reviews: 126, price: 1750, location: 'Coimbatore', online: false },
  { id: 19, name: 'Suresh Reddy', role: 'Production Manager', experience: '14 years', rating: 4.9, reviews: 243, price: 2100, location: 'Hyderabad', online: true },
  { id: 20, name: 'Tanvi Shah', role: 'Production Manager', experience: '10 years', rating: 4.7, reviews: 148, price: 1800, location: 'Vadodara', online: true },
  { id: 21, name: 'Karan Mehta', role: 'Production Manager', experience: '13 years', rating: 4.8, reviews: 188, price: 2000, location: 'Nashik', online: false },
  { id: 22, name: 'Rhea Kapoor', role: 'Operations Expert', experience: '9 years', rating: 4.8, reviews: 167, price: 1750, location: 'Noida', online: true },
  { id: 23, name: 'Aditya Sen', role: 'Operations Expert', experience: '12 years', rating: 4.7, reviews: 191, price: 1950, location: 'Kolkata', online: true },
  { id: 24, name: 'Minal Joshi', role: 'Operations Expert', experience: '8 years', rating: 4.6, reviews: 116, price: 1600, location: 'Nagpur', online: false },
  { id: 25, name: 'Rohan Khanna', role: 'Legal Adviser', experience: '11 years', rating: 4.9, reviews: 226, price: 2300, location: 'Delhi', online: true },
  { id: 26, name: 'Shalini Bose', role: 'Legal Adviser', experience: '10 years', rating: 4.8, reviews: 184, price: 2200, location: 'Mumbai', online: true },
  { id: 27, name: 'Kabir Suri', role: 'Legal Adviser', experience: '7 years', rating: 4.6, reviews: 101, price: 1800, location: 'Chandigarh', online: false },
  { id: 28, name: 'Naina Chawla', role: 'Marketing Expert', experience: '8 years', rating: 4.8, reviews: 172, price: 1650, location: 'Gurugram', online: true },
  { id: 29, name: 'Yash Agarwal', role: 'Marketing Expert', experience: '6 years', rating: 4.7, reviews: 129, price: 1450, location: 'Indore', online: true },
  { id: 30, name: 'Sara Dsouza', role: 'Marketing Expert', experience: '9 years', rating: 4.9, reviews: 210, price: 1900, location: 'Goa', online: false },
  { id: 31, name: 'Om Prakash', role: 'Cybersecurity Expert', experience: '10 years', rating: 4.8, reviews: 156, price: 2400, location: 'Bengaluru', online: true },
  { id: 32, name: 'Leena Thomas', role: 'Cybersecurity Expert', experience: '8 years', rating: 4.7, reviews: 118, price: 2100, location: 'Kochi', online: true },
  { id: 33, name: 'Ayaan Mirza', role: 'Cybersecurity Expert', experience: '7 years', rating: 4.6, reviews: 97, price: 2000, location: 'Hyderabad', online: false },
];

const chartData = [
  { month: 'Jan', applications: 12, approvals: 6 },
  { month: 'Feb', applications: 18, approvals: 10 },
  { month: 'Mar', applications: 26, approvals: 15 },
  { month: 'Apr', applications: 32, approvals: 20 },
  { month: 'May', applications: 38, approvals: 27 },
  { month: 'Jun', applications: 44, approvals: 32 },
];

const categories = ['All', 'Funding', 'Subsidy', 'Incentive', 'Technology'];
const expertRoles = ['All', 'Tax and Compliance', 'Loan and Funding', 'Business Strategy', 'MSME Subsidy', 'Data Analyst', 'Logistics Manager', 'Production Manager', 'Operations Expert', 'Legal Adviser', 'Marketing Expert', 'Cybersecurity Expert'];
const industries = ['Manufacturing', 'Retail and Trading', 'Food Processing', 'Textiles', 'Services', 'Technology', 'Healthcare', 'Other'];
const indianStates = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];
const growthGoals = [
  'Get funding or a business loan',
  'Find eligible government schemes',
  'Improve GST and compliance readiness',
  'Expand to new cities or markets',
  'Upgrade technology or machinery',
];
const expertiseZones = ['Tax and Compliance', 'Loan and Funding', 'Business Strategy', 'MSME Subsidy', 'Data Analyst', 'Logistics Manager', 'Production Manager', 'Operations Expert', 'Legal Adviser', 'Marketing Expert', 'Cybersecurity Expert', 'Technology Upgradation', 'Other'];
const potentialCustomers = [
  { id: 1, name: 'Aarav Textiles', need: 'GST filing and subsidy review', location: 'Surat', budget: 'Rs 1,500/hr' },
  { id: 2, name: 'FreshKart Foods', need: 'PMEGP eligibility and documents', location: 'Pune', budget: 'Rs 1,200/hr' },
  { id: 3, name: 'Nova Tools', need: 'Loan readiness and term sheet guidance', location: 'Indore', budget: 'Rs 1,800/hr' },
];

const emptyBusinessProfile = {
  email: '',
  name: '',
  city: '',
  state: '',
  industry: '',
  turnover: '',
  yearOfEstablishment: '',
  gstRegistered: '',
  gstFilingDate: '',
  growthGoals: [],
};

const emptyExpertProfile = {
  email: '',
  expertise: '',
  otherExpertise: '',
  hourlyRate: '1500',
  location: '',
};

const pageTransition = {
  initial: { opacity: 0, y: 10, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -10, filter: 'blur(6px)' },
  transition: { duration: 0.28, ease: 'easeOut' },
};

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getDaysUntil(dateValue) {
  if (!dateValue) return null;

  const today = new Date();
  const target = new Date(`${dateValue}T00:00:00`);
  today.setHours(0, 0, 0, 0);

  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function CountUp({ value, prefix = '', suffix = '', active = false }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;

    let frameId;
    const start = performance.now();
    const duration = 1100;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - ((1 - progress) ** 3);
      setCount(Math.round(value * eased));

      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, value]);

  return `${prefix}${count}${suffix}`;
}

function StaggerHeadline({ text }) {
  return (
    <>
      {text.split(' ').map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="mr-[0.22em] inline-block"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 + (index * 0.055), ease: 'easeOut' }}
        >
          {word}
        </motion.span>
      ))}
    </>
  );
}

function MagneticButton({ children, className = '', ...props }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const move = (event) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
    setOffset({ x, y });
  };

  return (
    <motion.button
      ref={ref}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 220, damping: 16 }}
      onMouseMove={move}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      whileTap={{ scale: 0.98 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

function RevealCard({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.52, delay, ease: 'easeOut' }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [page, setPage] = useState('landing');
  const [isLoading, setIsLoading] = useState(true);
  const [auth, setAuth] = useState(false);
  const [authRole, setAuthRole] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [businessProfile, setBusinessProfile] = useState(emptyBusinessProfile);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [expertProfile, setExpertProfile] = useState(emptyExpertProfile);
  const [expertCertificates, setExpertCertificates] = useState([]);
  const [activeMessageExpertId, setActiveMessageExpertId] = useState(experts[0].id);

  const go = (next) => {
    setPage(next);
    setSidebarOpen(false);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  if (isLoading) return <GrowmintLoader />;

  return (
    <div className="min-h-screen">
      <div className="min-h-screen bg-[#0B0B0F] text-stone-100 transition-colors duration-200">
        <Navbar
          auth={auth}
          page={page}
          go={go}
          logout={() => {
            setAuth(false);
            setAuthRole('');
            go('landing');
          }}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
        <AnimatePresence mode="wait">
          {page === 'landing' && <Landing key="landing" go={go} />}
          {page === 'login' && <Login key="login" go={go} setAuth={setAuth} setAuthRole={setAuthRole} setExpertProfile={setExpertProfile} setExpertCertificates={setExpertCertificates} setBusinessProfile={setBusinessProfile} />}
          {page === 'signup' && <Signup key="signup" go={go} setAuth={setAuth} setAuthRole={setAuthRole} setBusinessProfile={setBusinessProfile} />}
          {page === 'onboarding' && <Onboarding key="onboarding" go={go} businessProfile={businessProfile} setBusinessProfile={setBusinessProfile} />}
          {page === 'dashboard' && authRole === 'expert' && <ExpertDashboard key="expert-dashboard" expertProfile={expertProfile} setExpertProfile={setExpertProfile} certificates={expertCertificates} />}
          {page === 'dashboard' && authRole !== 'expert' && <Dashboard key="dashboard" go={go} businessProfile={businessProfile} uploadedFiles={uploadedFiles} setUploadedFiles={setUploadedFiles} />}
          {page === 'schemes' && <Schemes key="schemes" />}
          {page === 'experts' && <Experts key="experts" go={go} setActiveMessageExpertId={setActiveMessageExpertId} />}
          {page === 'messages' && <Messages key={`messages-${activeMessageExpertId}`} activeMessageExpertId={activeMessageExpertId} />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function GrowmintLogo({ markOnly = false, className = '' }) {
  return (
    <span className={cx('inline-flex items-center gap-3', className)}>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[0.9rem] bg-[#0D1F0F] shadow-inner shadow-amber-200/5">
        <svg aria-hidden="true" viewBox="0 0 64 64" className="h-7 w-7">
          <path d="M32 10L51 50L34 43V15H30V43L13 50L32 10Z" fill="#C9A227" />
          <path d="M32 10L51 50L34 43V15H32V10Z" fill="#D4A820" />
          <circle cx="32" cy="11" r="5" fill="#D4A820" />
          <path d="M30 15V43L13 50L30 15Z" fill="#9F841C" />
        </svg>
      </span>
      {!markOnly && (
        <span className="leading-none">
          <span className="block text-base font-semibold tracking-tight text-stone-50">Growmint</span>
          <span className="mt-1 hidden text-[0.58rem] font-medium uppercase tracking-[0.24em] text-stone-500 sm:block">
            MSME Growth Platform
          </span>
        </span>
      )}
    </span>
  );
}

function Navbar({ auth, page, go, logout, sidebarOpen, setSidebarOpen }) {
  const [compact, setCompact] = useState(false);
  const links = [
    ['landing', 'Home'],
    ...(auth ? [['dashboard', 'Dashboard']] : []),
    ['schemes', 'Schemes'],
    ['experts', 'Experts'],
  ];

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      animate={{ y: compact ? -2 : 0, scale: compact ? 0.985 : 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={cx(
        'sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-7xl rounded-full border border-amber-200/15 bg-[#11100f]/75 text-stone-100 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-[padding,background-color]',
        compact && 'bg-[#11100f]/88',
      )}
    >
      <div className={cx('flex items-center justify-between px-4 transition-[height] duration-200 sm:px-5 lg:px-6', compact ? 'h-14' : 'h-16')}>
        <button onClick={() => go('landing')} className="flex items-center gap-3">
          <GrowmintLogo />
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([id, label]) => (
            <button
              key={id}
              onClick={() => go(id)}
              className={cx(
                'rounded-full px-3.5 py-2 text-sm transition-colors duration-200',
                page === id ? 'bg-amber-100/10 text-amber-50' : 'text-stone-400 hover:bg-white/5 hover:text-stone-100',
              )}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {auth ? (
            <>
              <button className="hidden rounded-full border border-amber-200/15 p-2 text-stone-300 transition hover:bg-white/5 hover:text-stone-50 sm:block">
                <Bell size={18} />
              </button>
              <button onClick={logout} className="hidden rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-4 py-2 text-sm font-medium text-[#1c1208] shadow-[0_12px_30px_rgba(251,146,60,0.22)] transition duration-200 hover:-translate-y-0.5 sm:block">
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => go('login')} className="hidden rounded-full px-3 py-2 text-sm text-stone-400 transition hover:bg-white/5 hover:text-stone-100 sm:block">Login</button>
              <button onClick={() => go('signup')} className="rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-4 py-2 text-sm font-semibold text-[#1c1208] shadow-[0_12px_30px_rgba(251,146,60,0.24)] transition duration-200 hover:-translate-y-0.5">Sign up</button>
            </>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="rounded-full border border-amber-200/15 p-2 text-stone-200 md:hidden">
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {sidebarOpen && (
        <div className="border-t border-amber-200/10 px-4 py-3 md:hidden">
          {links.map(([id, label]) => (
            <button key={id} onClick={() => go(id)} className="block w-full rounded-2xl px-3 py-2 text-left text-sm text-stone-300 hover:bg-white/5">
              {label}
            </button>
          ))}
          {auth && (
            <button onClick={logout} className="mt-2 flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-sm text-stone-300 hover:bg-white/5">
              <LogOut size={16} /> Logout
            </button>
          )}
        </div>
      )}
    </motion.header>
  );
}

function Page({ children, className = '' }) {
  return (
    <motion.main {...pageTransition} className={cx('relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8', className)}>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_18%_0%,rgba(245,158,11,0.12),transparent_28%),radial-gradient(circle_at_86%_10%,rgba(251,146,60,0.09),transparent_26%),linear-gradient(180deg,#0B0B0F,#11100f_48%,#0B0B0F)]" />
      {children}
    </motion.main>
  );
}

function Card({ children, className = '' }) {
  return <div className={cx('rounded-2xl border border-amber-100/10 bg-[#161616]/78 text-stone-100 shadow-[0_18px_55px_rgba(0,0,0,0.22)] backdrop-blur-md', className)}>{children}</div>;
}

function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-60',
        variant === 'primary' && 'bg-gradient-to-r from-amber-400 to-orange-400 text-[#1c1208] shadow-[0_14px_32px_rgba(251,146,60,0.22)] hover:-translate-y-0.5',
        variant === 'secondary' && 'border border-amber-200/15 bg-stone-50/[0.035] text-stone-200 hover:-translate-y-0.5 hover:border-amber-200/30 hover:bg-stone-50/[0.07]',
        variant === 'ghost' && 'text-stone-300 hover:bg-stone-50/[0.06]',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function Input({ label, error, ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-sm font-medium text-stone-300">{label}</span>}
      <input
        className={cx(
          'w-full rounded-xl border bg-[#0f0f11]/70 px-3 py-2 text-sm text-stone-100 outline-none transition-colors duration-200 placeholder:text-stone-600 focus:border-amber-300/50',
          error ? 'border-red-400' : 'border-amber-100/12',
        )}
        {...props}
      />
      {error && <span className="mt-1 block text-sm text-red-300">{error}</span>}
    </label>
  );
}

function SelectField({ label, error, children, className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-2 block text-sm font-medium text-stone-300">{label}</span>}
      <select
        className={cx(
          'w-full rounded-xl border bg-[#0f0f11]/70 px-3 py-2 text-sm text-stone-100 outline-none transition-colors duration-200 focus:border-amber-300/50',
          error ? 'border-red-400' : 'border-amber-100/12',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {error && <span className="mt-1 block text-sm text-red-300">{error}</span>}
    </label>
  );
}

function Landing({ go }) {
  return (
    <motion.main
      {...pageTransition}
      className="relative -mt-[5.75rem] min-h-screen overflow-hidden bg-[#0B0B0F] pt-28 text-stone-100"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_12%,rgba(245,158,11,0.20),transparent_28%),radial-gradient(circle_at_82%_20%,rgba(251,146,60,0.14),transparent_30%),linear-gradient(180deg,#0B0B0F_0%,#111827_48%,#0B0B0F_100%)]" />
        <div className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-amber-300/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.045] [background-image:radial-gradient(#fafaf9_0.8px,transparent_0.8px)] [background-size:18px_18px]" />
      </div>

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pb-32 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200/15 bg-stone-50/[0.04] px-3.5 py-2 text-sm text-stone-300 backdrop-blur-md">
            <Sparkles size={16} className="text-amber-300" />
            Warm, guided growth for Indian MSMEs
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-stone-50 sm:text-5xl lg:text-[4.6rem]">
            <StaggerHeadline text="Grow with schemes, experts, and funding clarity." />
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-400 sm:text-xl">
            Growmint turns MSME growth work into a calm operating system: discover eligible subsidies, coordinate with verified experts, and understand the next right step.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <MagneticButton
              onClick={() => go('signup')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 px-6 py-3 text-sm font-semibold text-[#1c1208] shadow-[0_18px_44px_rgba(251,146,60,0.28)]"
            >
              Start building
              <ArrowRight size={17} />
            </MagneticButton>
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => go('schemes')}
              className="inline-flex items-center justify-center rounded-full border border-amber-200/15 bg-stone-50/[0.04] px-6 py-3 text-sm font-semibold text-stone-200 backdrop-blur-md transition hover:border-amber-200/30 hover:bg-stone-50/[0.07]"
            >
              Explore schemes
            </motion.button>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-5 border-t border-amber-200/10 pt-8">
            {[
              ['12+', 'Scheme matches'],
              ['8', 'Expert advisors'],
              ['₹25L', 'Funding mapped'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-semibold text-stone-50">{value}</p>
                <p className="mt-1 text-sm text-stone-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle_at_50%_20%,rgba(253,186,116,0.24),transparent_36%),radial-gradient(circle_at_80%_80%,rgba(245,158,11,0.16),transparent_34%)] blur-2xl" />
          <div className="relative rounded-[2rem] border border-amber-100/12 bg-[#161616]/70 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-medium text-stone-50">Growth workspace</h2>
                <p className="text-sm text-stone-500">Eligibility and advisory snapshot</p>
              </div>
              <span className="rounded-full border border-amber-200/15 bg-amber-200/10 px-3 py-1 text-xs text-amber-100">Live</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['Applications', 44, '', '+12%'],
                ['Approvals', 32, '', 'steady'],
                ['Readiness', 85, '%', 'strong'],
              ].map(([label, value, suffix, hint]) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="rounded-2xl border border-amber-100/10 bg-stone-50/[0.045] p-4"
                >
                  <p className="text-sm text-stone-500">{label}</p>
                  <p className="mt-2 text-2xl font-semibold text-stone-50">
                    <CountUp value={value} suffix={suffix} active />
                  </p>
                  <p className="mt-1 text-xs text-amber-200/80">{hint}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-amber-100/10 bg-[#0f0f11]/80 p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-stone-100">Subsidy readiness</p>
                  <p className="text-xs text-stone-500">Applications vs approvals</p>
                </div>
                <BarChart3 className="text-amber-300" size={20} />
              </div>
              <div className="h-56">
                <WarmChart />
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-7 left-6 hidden max-w-[15rem] rounded-2xl border border-amber-100/12 bg-[#11100f]/90 p-4 shadow-2xl shadow-black/40 backdrop-blur-lg sm:block"
            >
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-stone-100">
                <ShieldCheck size={16} className="text-amber-300" />
                Advisor matched
              </div>
              <p className="text-xs leading-5 text-stone-400">A subsidy specialist is available for document review this week.</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="relative border-y border-amber-100/10 bg-stone-50/[0.025] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-stone-500">Trusted by growth-focused MSMEs</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-stone-400">
            {['KiranaWorks', 'Nova Foods', 'TextileHub', 'MakerStack', 'Craftline'].map((name) => <span key={name}>{name}</span>)}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-amber-100/10 bg-[#0f0f11]/70 py-4">
        <div className="scheme-ticker flex w-max gap-10 text-sm font-medium uppercase tracking-[0.18em] text-stone-500">
          {[...categories.slice(1), ...schemes.map((scheme) => scheme.name), ...categories.slice(1), ...schemes.map((scheme) => scheme.name)].map((item, index) => (
            <span key={`${item}-${index}`} className="whitespace-nowrap">
              {item}
              <span className="ml-10 text-amber-300/60">.</span>
            </span>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <WarmSectionTitle eyebrow="A calmer platform" title="Everything feels considered, from discovery to execution." text="A warm, minimal workspace for matching schemes, talking to experts, and moving through paperwork with confidence." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            [Target, 'Scheme discovery', 'Find central and state schemes that fit your profile, stage, and growth needs.'],
            [Users, 'Verified advisors', 'Connect with compliance, subsidy, loan, and strategy experts with clear trust signals.'],
            [TrendingUp, 'Growth clarity', 'See readiness, funding potential, applications, and next steps in one quiet dashboard.'],
            [FileText, 'Document guidance', 'Understand required documents before you begin, without portal fatigue.'],
            [ShieldCheck, 'Compliance context', 'Keep GST, Udyam, and business details aligned with upcoming opportunities.'],
            [MessageSquare, 'Simple coordination', 'Message experts and keep guidance close to your workflow.'],
          ].map(([Icon, title, text], index) => (
            <RevealCard
              key={title}
              delay={index * 0.06}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-amber-100/10 bg-stone-50/[0.035] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.12)] transition"
            >
              <Icon size={22} className="text-amber-300" />
              <h3 className="mt-5 font-medium text-stone-50">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-400">{text}</p>
            </RevealCard>
          ))}
        </div>
      </section>

      <section className="relative mx-auto grid max-w-7xl gap-10 border-y border-amber-100/10 px-4 py-24 sm:px-6 lg:grid-cols-[0.85fr_1fr] lg:px-8">
        <div className="self-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/80">Subsidy discovery</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.02em] text-stone-50 sm:text-4xl">Know what you qualify for before paperwork begins.</h2>
          <p className="mt-5 max-w-xl leading-7 text-stone-400">Compare benefits, eligibility, status, and expert notes in a visual language that feels warm, restrained, and easy to trust.</p>
        </div>
        <div className="space-y-3">
          {schemes.slice(0, 4).map((scheme, index) => (
            <RevealCard
              key={scheme.id}
              delay={index * 0.07}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between gap-4 rounded-2xl border border-amber-100/10 bg-stone-50/[0.035] p-4"
            >
              <div>
                <p className="font-medium text-stone-50">{scheme.name}</p>
                <p className="mt-1 text-sm text-stone-500">{scheme.benefit}</p>
              </div>
              <span className="rounded-full border border-amber-200/15 bg-amber-200/10 px-3 py-1 text-xs text-amber-100">{scheme.status}</span>
            </RevealCard>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <WarmSectionTitle eyebrow="Expert layer" title="Human guidance, presented with software polish." text="Calm expert profiles, warm trust signals, and direct paths to the help business owners actually need." />
        <div className="grid gap-4 md:grid-cols-3">
          {experts.slice(0, 3).map((expert, index) => (
            <RevealCard key={expert.id} delay={index * 0.07} whileHover={{ y: -4 }} className="rounded-3xl border border-amber-100/10 bg-stone-50/[0.035] p-6">
              <div className="mb-6 flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-amber-100/10 bg-amber-100/10 text-sm font-semibold text-amber-100">
                  {expert.name.split(' ').map((part) => part[0]).join('')}
                </div>
                <span className="inline-flex items-center gap-1 text-sm text-stone-400">
                  <Star size={15} className="fill-amber-300 text-amber-300" />
                  {expert.rating}
                </span>
              </div>
              <h3 className="font-medium text-stone-50">{expert.name}</h3>
              <p className="mt-1 text-sm text-stone-500">{expert.role}</p>
              <p className="mt-5 text-xs text-stone-500">{expert.experience} · {expert.location}</p>
            </RevealCard>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <WarmSectionTitle eyebrow="Stories" title="A warmer way to work through growth decisions." text="Built for founders and operators who want clarity without a cold enterprise interface." />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['Meera Patel', 'Textile manufacturer', 'The scheme list became clear quickly. It felt guided, practical, and calm.'],
            ['Rahul Singh', 'Food business owner', 'The expert match helped us move forward without confusion or extra noise.'],
            ['Arjun Verma', 'Industrial supplier', 'The dashboard made our funding plan easier to explain to partners.'],
          ].map(([name, role, quote], index) => (
            <RevealCard key={name} delay={index * 0.07} className="rounded-3xl border border-amber-100/10 bg-stone-50/[0.035] p-6">
              <p className="leading-7 text-stone-300">"{quote}"</p>
              <div className="mt-6 border-t border-amber-100/10 pt-5">
                <p className="font-medium text-stone-50">{name}</p>
                <p className="mt-1 text-sm text-stone-500">{role}</p>
              </div>
            </RevealCard>
          ))}
        </div>
      </section>

      <footer className="relative border-t border-amber-100/10 px-4 py-10 text-sm text-stone-500 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 sm:flex-row">
          <p className="font-medium text-stone-300">Growmint</p>
          <p>Warm MSME growth infrastructure for schemes, experts, and funding clarity.</p>
        </div>
      </footer>
    </motion.main>
  );
}

function WarmSectionTitle({ eyebrow, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/80">{eyebrow}</p>
      <h2 className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-stone-50 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-stone-400">{text}</p>
    </motion.div>
  );
}

function GrowmintLoader() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#0B0B0F]">
      <div className="flex min-h-[300px] flex-col items-center justify-center gap-7">
        <svg width="72" height="72" viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg" aria-label="Growmint loading">
          <polygon points="36,10 10,54 36,45" fill="#C9A227" className="growmint-loader-left" />
          <polygon points="36,10 62,54 36,45" fill="#C9A227" className="growmint-loader-right" />
          <line x1="36" y1="13" x2="36" y2="47" stroke="#0D1F0F" strokeWidth="3" strokeLinecap="round" />
          <circle cx="36" cy="9" r="5.5" fill="#D4A820" className="growmint-loader-dot" />
        </svg>

        <div className="relative h-0.5 w-40 overflow-hidden rounded-full bg-stone-800">
          <div className="growmint-loader-bar absolute inset-0 rounded-full bg-[#C9A227]" />
        </div>
      </div>
    </div>
  );
}

function WarmChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(253,230,138,0.10)" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: '#A8A29E', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#A8A29E', fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{
            background: '#161616',
            border: '1px solid rgba(253,230,138,0.16)',
            borderRadius: 14,
            color: '#FAFAF9',
            boxShadow: '0 18px 50px rgba(0,0,0,0.35)',
          }}
        />
        <Line type="monotone" dataKey="applications" stroke="#F59E0B" strokeWidth={2.5} dot={false} isAnimationActive animationDuration={1400} animationEasing="ease-out" />
        <Line type="monotone" dataKey="approvals" stroke="#FDBA74" strokeWidth={2.5} dot={false} isAnimationActive animationDuration={1600} animationEasing="ease-out" />
      </LineChart>
    </ResponsiveContainer>
  );
}

function Login({ go, setAuth, setAuthRole, setExpertProfile, setExpertCertificates, setBusinessProfile }) {
  const certificateInputRef = useRef(null);
  const [accountType, setAccountType] = useState('business');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [expertise, setExpertise] = useState('');
  const [otherExpertise, setOtherExpertise] = useState('');
  const [certificates, setCertificates] = useState([]);
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});

  const addCertificates = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const uploadedAt = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const nextFiles = files.map((file, index) => ({
      id: `${file.name}-${file.size}-${file.lastModified}-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      type: file.type || 'Certificate',
      uploadedAt,
    }));

    setCertificates((current) => [...nextFiles, ...current]);
    event.target.value = '';
    setErrors((current) => ({ ...current, certificates: '' }));
  };

  const submit = () => {
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (accountType === 'expert') {
      if (!expertise) next.expertise = 'Select your expertise zone.';
      if (expertise === 'Other' && !otherExpertise.trim()) next.otherExpertise = 'Please describe your expertise.';
      if (!certificates.length) next.certificates = 'Upload at least one certificate or achievement.';
    }
    setErrors(next);
    if (!Object.keys(next).length) {
      setAuth(true);
      setAuthRole(accountType);
      if (accountType === 'expert') {
        setExpertProfile({
          email,
          expertise,
          otherExpertise,
          hourlyRate: '1500',
          location: '',
        });
        setExpertCertificates(certificates);
      } else {
        setBusinessProfile((current) => ({ ...current, email }));
      }
      go('dashboard');
    }
  };

  return (
    <AuthShell title="Welcome back" text="Sign in to continue managing your MSME workspace.">
      <div>
        <p className="mb-2 text-sm font-medium text-stone-300">Login as</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            ['business', 'Business'],
            ['expert', 'Expert'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setAccountType(id);
                setErrors({});
              }}
              className={cx(
                'rounded-full border px-3 py-2 text-sm transition-colors duration-200',
                accountType === id
                  ? 'border-amber-300/30 bg-amber-300/15 text-amber-100'
                  : 'border-amber-100/12 text-stone-400 hover:bg-stone-50/[0.06] hover:text-stone-200',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="you@example.com" />
      <PasswordInput label="Password" value={password} onChange={setPassword} show={show} setShow={setShow} error={errors.password} />
      {accountType === 'expert' && (
        <>
          <SelectField
            label="Expertise zone"
            value={expertise}
            onChange={(event) => {
              setExpertise(event.target.value);
              setErrors((current) => ({ ...current, expertise: '' }));
            }}
            error={errors.expertise}
          >
            <option value="">Select expertise</option>
            {expertiseZones.map((zone) => <option key={zone} value={zone}>{zone}</option>)}
          </SelectField>
          {expertise === 'Other' && (
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-300">Specify expertise</span>
              <textarea
                value={otherExpertise}
                onChange={(event) => {
                  setOtherExpertise(event.target.value);
                  setErrors((current) => ({ ...current, otherExpertise: '' }));
                }}
                placeholder="Example: export incentives, food licensing, audit support..."
                className={cx(
                  'min-h-28 w-full resize-none rounded-xl border bg-[#0f0f11]/70 px-3 py-2 text-sm text-stone-100 outline-none transition-colors duration-200 placeholder:text-stone-600 focus:border-amber-300/50',
                  errors.otherExpertise ? 'border-red-400' : 'border-amber-100/12',
                )}
              />
              {errors.otherExpertise && <span className="mt-1 block text-sm text-red-300">{errors.otherExpertise}</span>}
            </label>
          )}
          <div>
            <p className="mb-2 text-sm font-medium text-stone-300">Certificates or achievements</p>
            <input ref={certificateInputRef} type="file" multiple className="hidden" onChange={addCertificates} />
            <button
              type="button"
              onClick={() => certificateInputRef.current?.click()}
              className={cx(
                'flex w-full items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-4 text-sm transition-colors duration-200',
                errors.certificates
                  ? 'border-red-400 text-red-300'
                  : 'border-amber-100/15 text-stone-300 hover:border-amber-200/30 hover:bg-stone-50/[0.04]',
              )}
            >
              <FileText size={17} /> Upload certificate files
            </button>
            {errors.certificates && <span className="mt-1 block text-sm text-red-300">{errors.certificates}</span>}
            {certificates.length > 0 && (
              <div className="mt-3 space-y-2">
                {certificates.map((file) => (
                  <div key={file.id} className="flex items-center justify-between gap-3 rounded-xl border border-amber-100/10 bg-stone-50/[0.025] px-3 py-2 text-xs text-stone-400">
                    <span className="truncate">{file.name}</span>
                    <span className="shrink-0">{formatFileSize(file.size)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-stone-400"><input type="checkbox" /> Remember me</label>
        <button className="text-amber-200 hover:underline">Forgot password?</button>
      </div>
      <Button className="w-full" onClick={submit}>{accountType === 'expert' ? 'Open expert dashboard' : 'Sign in'}</Button>
      <p className="text-center text-sm text-stone-500">No account? <button onClick={() => go('signup')} className="font-medium text-amber-200 hover:underline">Create one</button></p>
    </AuthShell>
  );
}

function Signup({ go, setAuth, setAuthRole, setBusinessProfile }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});

  const submit = () => {
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email.';
    if (password.length < 8) next.password = 'Use at least 8 characters.';
    setErrors(next);
    if (!Object.keys(next).length) {
      setAuth(true);
      setAuthRole('business');
      setBusinessProfile((current) => ({ ...current, email }));
      go('onboarding');
    }
  };

  return (
    <AuthShell title="Create business account" text="Create your login, then add the business details needed for your dashboard.">
      <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="you@example.com" />
      <PasswordInput label="Password" value={password} onChange={setPassword} show={show} setShow={setShow} error={errors.password} />
      <Button className="w-full" onClick={submit}>Create account</Button>
      <p className="text-center text-sm text-stone-500">Already registered? <button onClick={() => go('login')} className="font-medium text-amber-200 hover:underline">Sign in</button></p>
    </AuthShell>
  );
}

function AuthShell({ title, text, children }) {
  return (
    <Page className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
      <Card className="w-full max-w-lg p-6">
        <h1 className="text-2xl font-semibold text-stone-50">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-stone-400">{text}</p>
        <div className="mt-6 space-y-5">{children}</div>
      </Card>
    </Page>
  );
}

function PasswordInput({ label, value, onChange, show, setShow, error }) {
  return (
    <div>
      <span className="mb-2 block text-sm font-medium text-stone-300">{label}</span>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cx('w-full rounded-xl border bg-[#0f0f11]/70 px-3 py-2 pr-10 text-sm text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-300/50', error ? 'border-red-400' : 'border-amber-100/12')}
          placeholder="••••••••"
        />
        <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500">
          {show ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      {error && <span className="mt-1 block text-sm text-red-300">{error}</span>}
    </div>
  );
}

function Onboarding({ go, businessProfile, setBusinessProfile }) {
  const [form, setForm] = useState(businessProfile);
  const [errors, setErrors] = useState({});
  const currentYear = new Date().getFullYear();

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const toggleGrowthGoal = (goal) => {
    setForm((current) => {
      const selectedGoals = current.growthGoals || [];
      const nextGoals = selectedGoals.includes(goal)
        ? selectedGoals.filter((item) => item !== goal)
        : [...selectedGoals, goal];

      return { ...current, growthGoals: nextGoals };
    });
    setErrors((current) => ({ ...current, growthGoals: '' }));
  };

  const submit = () => {
    const next = {};

    if (!form.name.trim()) next.name = 'Business name is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!form.industry) next.industry = 'Select an industry.';
    if (!form.turnover.trim()) {
      next.turnover = 'Turnover is required.';
    } else if (Number(form.turnover) <= 0) {
      next.turnover = 'Enter turnover in lakhs.';
    }
    if (!form.yearOfEstablishment.trim()) {
      next.yearOfEstablishment = 'Year is required.';
    } else if (Number(form.yearOfEstablishment) < 1900 || Number(form.yearOfEstablishment) > currentYear) {
      next.yearOfEstablishment = `Enter a year between 1900 and ${currentYear}.`;
    }
    if (!form.gstRegistered) next.gstRegistered = 'Select GST registration status.';
    if (form.gstRegistered === 'Yes' && !form.gstFilingDate) next.gstFilingDate = 'GST filing due date is required.';
    if (!form.growthGoals?.length) next.growthGoals = 'Select at least one growth goal.';

    setErrors(next);

    if (!Object.keys(next).length) {
      setBusinessProfile(form);
      go('dashboard');
    }
  };

  return (
    <Page>
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-semibold text-stone-50">Business onboarding</h1>
        <p className="mt-2 text-stone-400">Add the core details needed to personalize schemes, experts, and dashboard insights.</p>

        <Card className="mt-6 p-6">
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Input
              label="Business name"
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              error={errors.name}
              placeholder="Example: Green Foods Pvt Ltd"
              required
            />
            <SelectField
              label="Industry"
              value={form.industry}
              onChange={(event) => updateField('industry', event.target.value)}
              error={errors.industry}
              required
            >
              <option value="">Select industry</option>
              {industries.map((industry) => <option key={industry} value={industry}>{industry}</option>)}
            </SelectField>
            <Input
              label="City"
              value={form.city}
              onChange={(event) => updateField('city', event.target.value)}
              error={errors.city}
              placeholder="Bengaluru"
              required
            />
            <SelectField
              label="State"
              value={form.state}
              onChange={(event) => updateField('state', event.target.value)}
              error={errors.state}
              required
            >
              <option value="">Select state</option>
              {indianStates.map((state) => <option key={state} value={state}>{state}</option>)}
            </SelectField>
            <Input
              label="Turnover in lakhs"
              type="number"
              min="1"
              step="0.1"
              value={form.turnover}
              onChange={(event) => updateField('turnover', event.target.value)}
              error={errors.turnover}
              placeholder="Example: 25"
              required
            />
            <Input
              label="Year of establishment"
              type="number"
              min="1900"
              max={currentYear}
              value={form.yearOfEstablishment}
              onChange={(event) => updateField('yearOfEstablishment', event.target.value)}
              error={errors.yearOfEstablishment}
              placeholder="2020"
              required
            />
            <SelectField
              label="GST registered"
              value={form.gstRegistered}
              onChange={(event) => updateField('gstRegistered', event.target.value)}
              error={errors.gstRegistered}
              required
            >
              <option value="">Select status</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </SelectField>
            {form.gstRegistered === 'Yes' && (
              <Input
                label="GST filing due date"
                type="date"
                value={form.gstFilingDate}
                onChange={(event) => updateField('gstFilingDate', event.target.value)}
                error={errors.gstFilingDate}
                required
              />
            )}
          </div>

          <div className="mt-6">
            <p className="mb-3 text-sm font-medium text-stone-300">Growth goals</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {growthGoals.map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => toggleGrowthGoal(goal)}
                  className={cx(
                    'rounded-2xl border px-4 py-3 text-left text-sm leading-6 transition-colors duration-200',
                    form.growthGoals?.includes(goal)
                      ? 'border-amber-300/35 bg-amber-300/15 text-amber-100'
                      : 'border-amber-100/12 bg-stone-50/[0.025] text-stone-400 hover:bg-stone-50/[0.06] hover:text-stone-200',
                  )}
                >
                  {goal}
                </button>
              ))}
            </div>
            {errors.growthGoals && <span className="mt-2 block text-sm text-red-300">{errors.growthGoals}</span>}
          </div>

          <div className="mt-6 flex justify-end">
            <Button onClick={submit}>Save and open dashboard</Button>
          </div>
        </Card>
      </div>
    </Page>
  );
}

function Dashboard({ go, businessProfile, uploadedFiles, setUploadedFiles }) {
  const fileInputRef = useRef(null);
  const daysUntilGstFiling = getDaysUntil(businessProfile.gstFilingDate);
  const shouldShowGstAlert = businessProfile.gstRegistered === 'Yes' && daysUntilGstFiling !== null && daysUntilGstFiling <= 5;
  const gstAlertText = daysUntilGstFiling < 0
    ? `GST filing is overdue by ${Math.abs(daysUntilGstFiling)} day${Math.abs(daysUntilGstFiling) === 1 ? '' : 's'}.`
    : daysUntilGstFiling === 0
      ? 'GST filing is due today.'
      : `GST filing is due in ${daysUntilGstFiling} day${daysUntilGstFiling === 1 ? '' : 's'}.`;
  const hasBusinessProfile = Boolean(
    businessProfile.name &&
    businessProfile.city &&
    businessProfile.state &&
    businessProfile.industry &&
    businessProfile.turnover &&
    businessProfile.yearOfEstablishment &&
    businessProfile.gstRegistered &&
    businessProfile.growthGoals?.length,
  );
  const uploadFiles = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const uploadedAt = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const nextFiles = files.map((file, index) => ({
      id: `${file.name}-${file.size}-${file.lastModified}-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      type: file.type || 'Document',
      uploadedAt,
    }));

    setUploadedFiles((current) => [...nextFiles, ...current]);
    event.target.value = '';
  };
  const stats = [
    [Target, 'Eligible schemes', '12'],
    [Users, 'Expert matches', '8'],
    [TrendingUp, 'Funding mapped', '₹25L'],
    [CheckCircle2, 'Profile strength', '85%'],
  ];

  return (
    <Page>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-semibold text-stone-50">Dashboard</h1>
          <p className="mt-2 text-stone-400">Track opportunities, advisors, and application progress.</p>
        </div>
        <Button onClick={() => go('schemes')}>Review schemes</Button>
      </div>
      {shouldShowGstAlert && (
        <Card className="mb-6 border-amber-300/25 bg-amber-300/10 p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-amber-200/20 bg-amber-200/10">
                <Bell size={18} className="text-amber-200" />
              </div>
              <div>
                <p className="font-semibold text-amber-100">{gstAlertText}</p>
                <p className="mt-1 text-sm text-stone-300">
                  Reminder destination: {businessProfile.email || 'login email not captured yet'}.
                </p>
              </div>
            </div>
            {businessProfile.email && (
              <a
                href={`mailto:${businessProfile.email}?subject=GST filing reminder&body=${encodeURIComponent(gstAlertText)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-200/20 bg-stone-50/[0.04] px-4 py-2 text-sm font-medium text-stone-100 transition hover:bg-stone-50/[0.08]"
              >
                Send email draft
              </a>
            )}
          </div>
        </Card>
      )}
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map(([Icon, label, value]) => (
          <Card key={label} className="p-5">
            <Icon size={20} className="text-amber-300" />
            <p className="mt-4 text-sm text-stone-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-stone-50">{value}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <h2 className="font-semibold text-stone-50">Applications and approvals</h2>
          <div className="mt-4 h-80"><SimpleChart /></div>
        </Card>
        <div className="space-y-6">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/80">Business</p>
                <h2 className="mt-2 font-semibold text-stone-50">
                  {hasBusinessProfile ? businessProfile.name : 'Business profile'}
                </h2>
              </div>
              <Button variant="secondary" className="px-3 py-1.5 text-xs" onClick={() => go('onboarding')}>
                {hasBusinessProfile ? 'Edit' : 'Add'}
              </Button>
            </div>

            {hasBusinessProfile ? (
              <dl className="mt-5 space-y-3 text-sm">
                <Info label="Location" value={`${businessProfile.city}, ${businessProfile.state}`} />
                <Info label="Industry" value={businessProfile.industry} />
                <Info label="Turnover" value={`Rs ${businessProfile.turnover}L`} />
                <Info label="Established" value={businessProfile.yearOfEstablishment} />
                <Info label="GST registered" value={businessProfile.gstRegistered} />
                {businessProfile.gstRegistered === 'Yes' && <Info label="GST filing due" value={businessProfile.gstFilingDate || 'Not set'} />}
                <Info label="Growth goals" value={businessProfile.growthGoals.join(', ')} />
              </dl>
            ) : (
              <p className="mt-4 text-sm leading-6 text-stone-400">
                Add your business details to personalize scheme matches, expert suggestions, and next actions.
              </p>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="font-semibold text-stone-50">Next actions</h2>
            <div className="mt-4 space-y-3">
              {[
                hasBusinessProfile ? 'Review scheme matches' : 'Complete business profile',
                businessProfile.gstRegistered === 'Yes' ? 'Keep GST documents ready' : 'Check GST registration guidance',
                'Schedule expert call',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-amber-100/10 bg-stone-50/[0.025] p-3 text-sm text-stone-300">
                  <CheckCircle2 size={16} className="text-amber-300" /> {item}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card className="mt-6 overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-amber-100/10 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/80">Documents</p>
            <h2 className="mt-2 font-semibold text-stone-50">Uploaded files</h2>
            <p className="mt-1 text-sm text-stone-500">Keep business documents ready for experts and scheme applications.</p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={uploadFiles}
          />
          <Button onClick={() => fileInputRef.current?.click()}>
            <FileText size={16} /> Upload
          </Button>
        </div>

        <div className="p-5">
          {uploadedFiles.length ? (
            <div className="grid gap-3 md:grid-cols-2">
              {uploadedFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between gap-4 rounded-2xl border border-amber-100/10 bg-stone-50/[0.025] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-amber-100/12 bg-amber-100/10">
                      <FileText size={18} className="text-amber-300" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-stone-100">{file.name}</p>
                      <p className="mt-1 text-xs text-stone-500">{formatFileSize(file.size)} - {file.uploadedAt}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-amber-200/15 px-2.5 py-1 text-xs text-stone-400">
                    Uploaded
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-amber-100/15 bg-stone-50/[0.02] p-8 text-center">
              <FileText size={24} className="mx-auto text-amber-300" />
              <p className="mt-3 font-medium text-stone-100">No files uploaded yet</p>
              <p className="mt-1 text-sm text-stone-500">Use the Upload button to add GST, Udyam, bank, or registration documents.</p>
            </div>
          )}
        </div>
      </Card>
    </Page>
  );
}

function ExpertDashboard({ expertProfile, setExpertProfile, certificates }) {
  const visibleExpertise = expertProfile.expertise === 'Other' ? expertProfile.otherExpertise : expertProfile.expertise;
  const [selectedCustomer, setSelectedCustomer] = useState(potentialCustomers[0]);
  const [draftMessage, setDraftMessage] = useState('');
  const [customerChats, setCustomerChats] = useState(() => Object.fromEntries(
    potentialCustomers.map((customer) => [
      customer.id,
      [
        {
          id: `${customer.id}-intro`,
          from: 'customer',
          text: `Hi, I need help with ${customer.need.toLowerCase()}.`,
        },
      ],
    ]),
  ));
  const activeChat = customerChats[selectedCustomer.id] || [];
  const updateExpert = (field, value) => {
    setExpertProfile((current) => ({ ...current, [field]: value }));
  };
  const sendCustomerMessage = () => {
    const clean = draftMessage.trim();
    if (!clean) return;

    setCustomerChats((current) => ({
      ...current,
      [selectedCustomer.id]: [
        ...(current[selectedCustomer.id] || []),
        {
          id: Date.now(),
          from: 'expert',
          text: clean,
        },
      ],
    }));
    setDraftMessage('');
  };

  return (
    <Page>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-semibold text-stone-50">Dashboard</h1>
          <p className="mt-2 text-stone-400">Manage your expert profile, pricing, location, and customer opportunities.</p>
        </div>
        <span className="w-fit rounded-full border border-amber-200/15 bg-amber-200/10 px-3 py-1 text-sm text-amber-100">Expert profile</span>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          [Users, 'Potential customers', String(potentialCustomers.length)],
          [Star, 'Profile rating', 'New'],
          [FileText, 'Certificates', String(certificates.length)],
          [TrendingUp, 'Response target', '24h'],
        ].map(([Icon, label, value]) => (
          <Card key={label} className="p-5">
            <Icon size={20} className="text-amber-300" />
            <p className="mt-4 text-sm text-stone-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-stone-50">{value}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="space-y-6">
          <Card className="p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/80">Expert details</p>
            <h2 className="mt-2 font-semibold text-stone-50">{visibleExpertise || 'Expertise zone'}</h2>
            <p className="mt-1 text-sm text-stone-500">{expertProfile.email}</p>

            <div className="mt-5 space-y-4">
              <Input
                label="Price per hour"
                type="number"
                min="1"
                value={expertProfile.hourlyRate}
                onChange={(event) => updateExpert('hourlyRate', event.target.value)}
                placeholder="1500"
              />
              <Input
                label="Location"
                value={expertProfile.location}
                onChange={(event) => updateExpert('location', event.target.value)}
                placeholder="Example: Delhi"
              />
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-semibold text-stone-50">Certificates</h2>
            {certificates.length ? (
              <div className="mt-4 space-y-3">
                {certificates.map((file) => (
                  <div key={file.id} className="flex items-center gap-3 rounded-2xl border border-amber-100/10 bg-stone-50/[0.025] p-3">
                    <FileText size={17} className="shrink-0 text-amber-300" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-stone-100">{file.name}</p>
                      <p className="mt-1 text-xs text-stone-500">{formatFileSize(file.size)} - {file.uploadedAt}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-6 text-stone-400">No certificates uploaded yet.</p>
            )}
          </Card>
        </div>

        <div className="space-y-6">
        <Card className="p-5">
          <div className="flex flex-col justify-between gap-3 border-b border-amber-100/10 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/80">Customers</p>
              <h2 className="mt-2 font-semibold text-stone-50">Potential customer section</h2>
            </div>
            <p className="text-sm text-stone-500">Rate: Rs {expertProfile.hourlyRate || '0'}/hr</p>
          </div>

          <div className="mt-5 grid gap-4">
            {potentialCustomers.map((customer) => (
              <div key={customer.id} className="rounded-2xl border border-amber-100/10 bg-stone-50/[0.025] p-4">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-semibold text-stone-50">{customer.name}</h3>
                    <p className="mt-1 text-sm text-stone-400">{customer.need}</p>
                  </div>
                  <span className="w-fit rounded-full border border-amber-200/15 bg-amber-200/10 px-3 py-1 text-xs text-amber-100">
                    {customer.budget}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-amber-100/10 pt-4">
                  <p className="text-sm text-stone-500">{customer.location}</p>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => setSelectedCustomer(customer)}><MessageSquare size={16} /> Message</Button>
                    <Button><Calendar size={16} /> Schedule</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="flex flex-col justify-between gap-3 border-b border-amber-100/10 px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/80">Temporary chat</p>
              <h2 className="mt-2 font-semibold text-stone-50">{selectedCustomer.name}</h2>
              <p className="mt-1 text-sm text-stone-500">This chat is only kept until the page is refreshed.</p>
            </div>
            <SelectField
              value={String(selectedCustomer.id)}
              onChange={(event) => {
                const nextCustomer = potentialCustomers.find((customer) => customer.id === Number(event.target.value));
                if (nextCustomer) setSelectedCustomer(nextCustomer);
              }}
              className="sm:max-w-xs"
            >
              {potentialCustomers.map((customer) => (
                <option key={customer.id} value={customer.id}>{customer.name}</option>
              ))}
            </SelectField>
          </div>

          <div className="max-h-80 space-y-3 overflow-auto p-5">
            {activeChat.map((message) => (
              <div key={message.id} className={cx('flex', message.from === 'expert' ? 'justify-end' : 'justify-start')}>
                <div className={cx(
                  'max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-6',
                  message.from === 'expert'
                    ? 'border-amber-300/30 bg-gradient-to-r from-amber-400 to-orange-400 text-[#1c1208]'
                    : 'border-amber-100/10 bg-[#0f0f11]/80 text-stone-300',
                )}>
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-amber-100/10 p-4">
            <div className="flex gap-2">
              <input
                value={draftMessage}
                onChange={(event) => setDraftMessage(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && sendCustomerMessage()}
                placeholder="Type a message to the customer"
                className="min-w-0 flex-1 rounded-full border border-amber-100/12 bg-[#0f0f11]/70 px-4 py-3 text-sm text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-300/50"
              />
              <button
                onClick={sendCustomerMessage}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-[#1c1208] shadow-[0_14px_32px_rgba(251,146,60,0.22)] transition hover:-translate-y-0.5"
              >
                <Send size={17} />
              </button>
            </div>
          </div>
        </Card>
        </div>
      </div>
    </Page>
  );
}

function Schemes() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const filtered = useMemo(() => schemes.filter((scheme) => {
    const matchText = `${scheme.name} ${scheme.ministry} ${scheme.category}`.toLowerCase().includes(query.toLowerCase());
    const matchCategory = category === 'All' || scheme.category === category;
    return matchText && matchCategory;
  }), [query, category]);

  return (
    <Page>
      <PageHeader title="Schemes" text="Search and filter MSME schemes by category, benefit, and eligibility." />
      <Toolbar query={query} setQuery={setQuery} placeholder="Search schemes">
        {categories.map((item) => <FilterButton key={item} active={category === item} onClick={() => setCategory(item)}>{item}</FilterButton>)}
      </Toolbar>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((scheme) => (
          <Card key={scheme.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold text-stone-50">{scheme.name}</h2>
                <p className="mt-1 text-sm text-stone-500">{scheme.ministry}</p>
              </div>
              <span className="rounded-full border border-amber-200/15 bg-amber-200/10 px-2.5 py-1 text-xs text-amber-100">{scheme.category}</span>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <Info label="Eligibility" value={scheme.eligibility} />
              <Info label="Benefit" value={scheme.benefit} />
              <Info label="Subsidy" value={scheme.subsidy} />
            </dl>
            <div className="mt-5 flex items-center justify-between border-t border-amber-100/10 pt-4">
              <span className="text-sm text-stone-500">{scheme.status}</span>
              <Button variant="secondary">View details</Button>
            </div>
          </Card>
        ))}
      </div>
    </Page>
  );
}

function Experts({ go, setActiveMessageExpertId }) {
  const [role, setRole] = useState('All');
  const [bookedExpert, setBookedExpert] = useState(null);
  const filtered = experts.filter((expert) => role === 'All' || expert.role === role);
  const messageExpert = (expert) => {
    setActiveMessageExpertId(expert.id);
    go('messages');
  };

  return (
    <Page>
      <PageHeader title="Experts" text="Find verified specialists for compliance, funding, subsidies, and strategy." />
      <Toolbar compact>
        {expertRoles.map((item) => <FilterButton key={item} active={role === item} onClick={() => setRole(item)}>{item}</FilterButton>)}
      </Toolbar>
      {bookedExpert && (
        <Card className="mt-6 p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/80">Booking request sent</p>
              <h2 className="mt-2 font-semibold text-stone-50">{bookedExpert.name}</h2>
              <p className="mt-1 text-sm text-stone-400">{bookedExpert.role} - {bookedExpert.location} - Rs {bookedExpert.price}/hr</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => messageExpert(bookedExpert)}><MessageSquare size={16} /> Message</Button>
              <Button variant="ghost" onClick={() => setBookedExpert(null)}>Close</Button>
            </div>
          </div>
        </Card>
      )}
      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((expert) => (
            <ExpertCard
              key={expert.id}
              expert={expert}
              actions
              onMessage={() => messageExpert(expert)}
              onBook={() => setBookedExpert(expert)}
            />
          ))}
        </div>
        <ExpertAssistantPanel />
      </div>
    </Page>
  );
}

function ExpertAssistantPanel() {
  const quickQuestions = [
    'Which expert should I choose?',
    'What should I prepare before a call?',
    'Can you shortlist funding options?',
  ];
  const [question, setQuestion] = useState('');
  const [chat, setChat] = useState([
    {
      role: 'assistant',
      text: 'Tell me what kind of help you need, and I will point you toward the right expert or next step.',
    },
  ]);
  const [isSending, setIsSending] = useState(false);

  const getResponseText = (data) => {
    if (typeof data === 'string') return data;

    return data?.response ||
      data?.answer ||
      data?.message ||
      data?.text ||
      data?.data?.response ||
      data?.data?.answer ||
      'AI response received. Check the console for details.';
  };

  const sendRequest = async (userText) => {
    const response = await fetch('http://10.21.120.134:8000/ai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        requestType: 'assistant_query',
        userQuery: userText,
      }),
    });

    return response.json();
  };

  const askQuestion = async (value = question) => {
    const clean = value.trim();
    if (!clean) return;

    setIsSending(true);
    setQuestion('');
    setChat((current) => [
      ...current,
      { role: 'user', text: clean },
      { role: 'assistant', text: 'Checking with the AI assistant...' },
    ]);

    try {
      const data = await sendRequest(clean);

      setChat((current) => [
        ...current.slice(0, -1),
        { role: 'assistant', text: getResponseText(data) },
      ]);
    } catch {
      setChat((current) => [
        ...current.slice(0, -1),
        {
          role: 'assistant',
          text: 'I could not reach the AI server. Please check that the backend is running and accessible.',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Card className="overflow-hidden lg:sticky lg:top-28">
      <div className="flex items-center justify-between border-b border-amber-100/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl border border-amber-100/12 bg-amber-100/10">
            <MessageSquare size={18} className="text-amber-300" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/80">Doubt Assistant</p>
            <p className="mt-1 text-sm font-medium text-stone-50">Expert guidance</p>
          </div>
        </div>
        <span className="rounded-full bg-amber-200/10 px-3 py-1 text-xs text-amber-100">Ready</span>
      </div>

      <div className="border-b border-amber-100/10 px-5 py-4">
        <p className="text-sm leading-6 text-stone-400">
          Ask before booking an advisor, comparing specialists, or preparing documents.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {quickQuestions.map((item) => (
            <button
              key={item}
              onClick={() => askQuestion(item)}
              className="rounded-full border border-amber-200/15 bg-stone-50/[0.035] px-3 py-2 text-xs text-stone-300 transition hover:border-amber-200/30 hover:bg-stone-50/[0.07]"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-72 space-y-3 overflow-auto p-5">
        {chat.map((message, index) => (
          <div key={`${message.role}-${index}`} className={cx('flex', message.role === 'user' ? 'justify-end' : 'justify-start')}>
            <div className={cx(
              'max-w-[88%] rounded-2xl border px-4 py-3 text-sm leading-6',
              message.role === 'user'
                ? 'border-amber-300/30 bg-gradient-to-r from-amber-400 to-orange-400 text-[#1c1208]'
                : 'border-amber-100/10 bg-[#0f0f11]/80 text-stone-300',
            )}>
              {message.text}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-amber-100/10 p-4">
        <div className="flex gap-2">
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && askQuestion()}
            placeholder="Ask a doubt..."
            className="min-w-0 flex-1 rounded-full border border-amber-100/12 bg-[#0f0f11]/70 px-4 py-3 text-sm text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-300/50"
          />
          <button
            onClick={() => askQuestion()}
            disabled={isSending}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-[#1c1208] shadow-[0_14px_32px_rgba(251,146,60,0.22)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={17} />
          </button>
        </div>
      </div>
    </Card>
  );
}

function ExpertCard({ expert, actions = false, onMessage, onBook }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl border border-amber-100/12 bg-amber-100/10 text-sm font-semibold text-amber-100">
            {expert.name.split(' ').map((part) => part[0]).join('')}
          </div>
          <div>
            <h3 className="font-semibold text-stone-50">{expert.name}</h3>
            <p className="text-sm text-stone-500">{expert.role}</p>
          </div>
        </div>
        <span className={cx('h-2.5 w-2.5 rounded-full', expert.online ? 'bg-amber-300' : 'bg-stone-600')} />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <Info label="Experience" value={expert.experience} />
        <Info label="Location" value={expert.location} />
        <Info label="Rate" value={`₹${expert.price}/hr`} />
        <div>
          <dt className="text-stone-500">Rating</dt>
          <dd className="mt-1 flex items-center gap-1 font-medium text-stone-50"><Star size={15} className="fill-amber-300 text-amber-300" /> {expert.rating} ({expert.reviews})</dd>
        </div>
      </div>
      {actions && (
        <div className="mt-5 flex gap-2 border-t border-amber-100/10 pt-4">
          <Button className="flex-1" variant="secondary" onClick={onMessage}><MessageSquare size={16} /> Message</Button>
          <Button className="flex-1" variant="secondary" onClick={onBook}><Calendar size={16} /> Book</Button>
        </div>
      )}
    </Card>
  );
}

function Messages({ activeMessageExpertId }) {
  const [selected, setSelected] = useState(() => experts.find((expert) => expert.id === activeMessageExpertId) || experts[0]);
  const [chatByExpert, setChatByExpert] = useState(() => Object.fromEntries(
    experts.map((expert) => [
      expert.id,
      [
        {
          id: `${expert.id}-intro`,
          from: expert.name,
          body: `Hi, I am ${expert.name}. Tell me what you need help with for ${expert.role.toLowerCase()}.`,
          type: 'received',
        },
      ],
    ]),
  ));
  const [draft, setDraft] = useState('');
  const items = chatByExpert[selected.id] || [];

  const send = () => {
    if (!draft.trim()) return;
    setChatByExpert((current) => ({
      ...current,
      [selected.id]: [
        ...(current[selected.id] || []),
        { id: Date.now(), from: 'You', body: draft.trim(), type: 'sent' },
      ],
    }));
    setDraft('');
  };

  return (
    <Page>
      <PageHeader title="Messages" text="Coordinate next steps with verified experts." />
      <div className="grid min-h-[620px] overflow-hidden rounded-3xl border border-amber-100/10 bg-[#161616]/78 shadow-[0_18px_55px_rgba(0,0,0,0.22)] backdrop-blur-md lg:grid-cols-[320px_1fr]">
        <aside className="border-b border-amber-100/10 lg:border-b-0 lg:border-r">
          {experts.map((expert) => (
            <button key={expert.id} onClick={() => setSelected(expert)} className={cx('block w-full border-b border-amber-100/10 p-4 text-left transition-colors duration-200', selected.id === expert.id ? 'bg-amber-200/10' : 'hover:bg-stone-50/[0.04]')}>
              <p className="font-medium text-stone-50">{expert.name}</p>
              <p className="text-sm text-stone-500">{expert.role}</p>
            </button>
          ))}
        </aside>
        <section className="flex min-h-[520px] flex-col">
          <div className="border-b border-amber-100/10 p-4">
            <h2 className="font-semibold text-stone-50">{selected.name}</h2>
            <p className="text-sm text-stone-500">{selected.online ? 'Online' : 'Offline'} · {selected.role}</p>
          </div>
          <div className="flex-1 space-y-4 overflow-auto p-4">
            {items.map((message) => (
              <div key={message.id} className={cx('flex', message.type === 'sent' ? 'justify-end' : 'justify-start')}>
                <div className={cx('max-w-md rounded-2xl border px-4 py-3 text-sm', message.type === 'sent' ? 'border-amber-300/30 bg-gradient-to-r from-amber-400 to-orange-400 text-[#1c1208]' : 'border-amber-100/10 bg-[#0f0f11]/80 text-stone-300')}>
                  {message.body}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-amber-100/10 p-4">
            <div className="flex gap-2">
              <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Type a message" className="flex-1 rounded-full border border-amber-100/12 bg-[#0f0f11]/70 px-4 py-2 text-sm text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-300/50" />
              <Button onClick={send}><Send size={16} /> Send</Button>
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}

function SimpleChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(253,230,138,0.10)" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: '#A8A29E', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#A8A29E', fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: '#161616', border: '1px solid rgba(253,230,138,0.16)', borderRadius: 14, color: '#FAFAF9', boxShadow: '0 18px 50px rgba(0,0,0,0.35)' }} />
        <Line type="monotone" dataKey="applications" stroke="#F59E0B" strokeWidth={2.5} dot={false} isAnimationActive animationDuration={1400} animationEasing="ease-out" />
        <Line type="monotone" dataKey="approvals" stroke="#FDBA74" strokeWidth={2.5} dot={false} isAnimationActive animationDuration={1600} animationEasing="ease-out" />
      </LineChart>
    </ResponsiveContainer>
  );
}

function PageHeader({ title, text }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-semibold text-stone-50">{title}</h1>
      <p className="mt-2 text-stone-400">{text}</p>
    </div>
  );
}

function Toolbar({ query, setQuery, placeholder, children, compact = false }) {
  return (
    <Card className={cx('p-4', compact && 'inline-block w-full')}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {setQuery && (
          <div className="relative w-full lg:max-w-sm">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={placeholder} className="w-full rounded-full border border-amber-100/12 bg-[#0f0f11]/70 py-2 pl-10 pr-3 text-sm text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-300/50" />
          </div>
        )}
        <div className="flex flex-wrap gap-2">{children}</div>
      </div>
    </Card>
  );
}

function FilterButton({ active, children, ...props }) {
  return (
    <button className={cx('rounded-full border px-3 py-2 text-sm transition-colors duration-200', active ? 'border-amber-300/30 bg-amber-300/15 text-amber-100' : 'border-amber-100/12 text-stone-400 hover:bg-stone-50/[0.06] hover:text-stone-200')} {...props}>
      {children}
    </button>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <dt className="text-stone-500">{label}</dt>
      <dd className="mt-1 font-medium text-stone-50">{value}</dd>
    </div>
  );
}

export default App;
