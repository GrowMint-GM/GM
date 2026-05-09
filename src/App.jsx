import { useMemo, useState } from 'react';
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
  { id: 2, name: 'Priya Singh', role: 'Loan and Funding', experience: '8 years', rating: 4.8, reviews: 189, price: 1200, location: 'Bengaluru', online: true },
  { id: 3, name: 'Amit Patel', role: 'Business Strategy', experience: '15 years', rating: 4.7, reviews: 312, price: 2000, location: 'Mumbai', online: false },
  { id: 4, name: 'Neha Sharma', role: 'MSME Subsidy', experience: '10 years', rating: 4.9, reviews: 278, price: 1500, location: 'Chennai', online: true },
];

const chartData = [
  { month: 'Jan', applications: 12, approvals: 6 },
  { month: 'Feb', applications: 18, approvals: 10 },
  { month: 'Mar', applications: 26, approvals: 15 },
  { month: 'Apr', applications: 32, approvals: 20 },
  { month: 'May', applications: 38, approvals: 27 },
  { month: 'Jun', applications: 44, approvals: 32 },
];

const initialMessages = [
  { id: 1, from: 'Rajesh Kumar', body: 'I reviewed your GST details. You are ready for the next filing step.', type: 'received' },
  { id: 2, from: 'You', body: 'Great. Can we also check PMEGP eligibility?', type: 'sent' },
  { id: 3, from: 'Rajesh Kumar', body: 'Yes. Please keep Udyam and bank statements available.', type: 'received' },
];

const categories = ['All', 'Funding', 'Subsidy', 'Incentive', 'Technology'];
const expertRoles = ['All', 'Tax and Compliance', 'Loan and Funding', 'Business Strategy', 'MSME Subsidy'];

const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.18 },
};

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

function App() {
  const [page, setPage] = useState('landing');
  const [dark, setDark] = useState(true);
  const [auth, setAuth] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const go = (next) => {
    setPage(next);
    setSidebarOpen(false);
  };

  return (
    <div className={cx(dark ? 'dark' : '', 'min-h-screen')}>
      <div className="min-h-screen bg-[#0B0B0F] text-stone-100 transition-colors duration-200">
        <Navbar
          auth={auth}
          dark={dark}
          page={page}
          setDark={setDark}
          go={go}
          logout={() => {
            setAuth(false);
            go('landing');
          }}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
        <AnimatePresence mode="wait">
          {page === 'landing' && <Landing key="landing" go={go} />}
          {page === 'login' && <Login key="login" go={go} setAuth={setAuth} />}
          {page === 'signup' && <Signup key="signup" go={go} setAuth={setAuth} />}
          {page === 'onboarding' && <Onboarding key="onboarding" go={go} />}
          {page === 'dashboard' && <Dashboard key="dashboard" go={go} />}
          {page === 'schemes' && <Schemes key="schemes" />}
          {page === 'experts' && <Experts key="experts" />}
          {page === 'messages' && <Messages key="messages" />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Navbar({ auth, dark, page, setDark, go, logout, sidebarOpen, setSidebarOpen }) {
  const links = [
    ['landing', 'Home'],
    ['schemes', 'Schemes'],
    ['experts', 'Experts'],
  ];

  return (
    <header className="sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-7xl rounded-full border border-amber-200/15 bg-[#11100f]/75 text-stone-100 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 sm:px-5 lg:px-6">
        <button onClick={() => go('landing')} className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-amber-200/20 bg-amber-200/10 text-sm font-semibold text-amber-100">GM</span>
          <span className="text-base font-semibold tracking-tight text-stone-50">Growmint</span>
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
          <button onClick={() => setDark(!dark)} className="rounded-full border border-amber-200/15 px-3 py-2 text-sm text-stone-300 transition-colors duration-200 hover:bg-white/5 hover:text-stone-50">
            {dark ? 'Light' : 'Dark'}
          </button>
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
    </header>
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
            Grow with schemes, experts, and funding clarity.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-400 sm:text-xl">
            Growmint turns MSME growth work into a calm operating system: discover eligible subsidies, coordinate with verified experts, and understand the next right step.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => go('signup')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 px-6 py-3 text-sm font-semibold text-[#1c1208] shadow-[0_18px_44px_rgba(251,146,60,0.28)]"
            >
              Start building
              <ArrowRight size={17} />
            </motion.button>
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
                ['Applications', '44', '+12%'],
                ['Approvals', '32', 'steady'],
                ['Readiness', '85%', 'strong'],
              ].map(([label, value, hint]) => (
                <motion.div
                  key={label}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-2xl border border-amber-100/10 bg-stone-50/[0.045] p-4"
                >
                  <p className="text-sm text-stone-500">{label}</p>
                  <p className="mt-2 text-2xl font-semibold text-stone-50">{value}</p>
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
          ].map(([Icon, title, text]) => (
            <motion.div
              key={title}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-amber-100/10 bg-stone-50/[0.035] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.12)] transition"
            >
              <Icon size={22} className="text-amber-300" />
              <h3 className="mt-5 font-medium text-stone-50">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-400">{text}</p>
            </motion.div>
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
          {schemes.slice(0, 4).map((scheme) => (
            <motion.div
              key={scheme.id}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between gap-4 rounded-2xl border border-amber-100/10 bg-stone-50/[0.035] p-4"
            >
              <div>
                <p className="font-medium text-stone-50">{scheme.name}</p>
                <p className="mt-1 text-sm text-stone-500">{scheme.benefit}</p>
              </div>
              <span className="rounded-full border border-amber-200/15 bg-amber-200/10 px-3 py-1 text-xs text-amber-100">{scheme.status}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <ChatbotSection />

      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <WarmSectionTitle eyebrow="Expert layer" title="Human guidance, presented with software polish." text="Calm expert profiles, warm trust signals, and direct paths to the help business owners actually need." />
        <div className="grid gap-4 md:grid-cols-3">
          {experts.slice(0, 3).map((expert) => (
            <motion.div key={expert.id} whileHover={{ y: -4 }} className="rounded-3xl border border-amber-100/10 bg-stone-50/[0.035] p-6">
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
            </motion.div>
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
          ].map(([name, role, quote]) => (
            <div key={name} className="rounded-3xl border border-amber-100/10 bg-stone-50/[0.035] p-6">
              <p className="leading-7 text-stone-300">"{quote}"</p>
              <div className="mt-6 border-t border-amber-100/10 pt-5">
                <p className="font-medium text-stone-50">{name}</p>
                <p className="mt-1 text-sm text-stone-500">{role}</p>
              </div>
            </div>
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

function ChatbotSection() {
  const quickQuestions = [
    'Which schemes fit my business?',
    'What documents do I need?',
    'Can I talk to an expert?',
  ];
  const [question, setQuestion] = useState('');
  const [chat, setChat] = useState([
    {
      role: 'assistant',
      text: 'Ask me about MSME schemes, eligibility, documents, loans, or which expert you should speak with first.',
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
    const payload = {
      requestType: 'assistant_query',
      userQuery: userText,
    };

    try {
      const response = await fetch('http://10.21.120.210:8000/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      console.log('STATUS:', response.status);

      const data = await response.json();

      console.log('AI RESPONSE:', data);

      return data;
    } catch (error) {
      console.error('ERROR:', error);
      throw error;
    }
  };

  const askQuestion = async (value = question) => {
    const clean = value.trim();
    if (!clean) return;
    setIsSending(true);
    setChat((current) => [
      ...current,
      { role: 'user', text: clean },
      { role: 'assistant', text: 'Checking with the AI assistant...' },
    ]);
    setQuestion('');

    try {
      const data = await sendRequest(clean);

      setChat((current) => [
        ...current.slice(0, -1),
        {
          role: 'assistant',
          text: getResponseText(data),
        },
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
    <section className="relative mx-auto grid max-w-7xl gap-10 border-b border-amber-100/10 px-4 py-24 sm:px-6 lg:grid-cols-[0.85fr_1fr] lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="self-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/80">Doubt assistant</p>
        <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.02em] text-stone-50 sm:text-4xl">
          Ask questions before you make a move.
        </h2>
        <p className="mt-5 max-w-xl leading-7 text-stone-400">
          A simple chatbot area helps users clear doubts about schemes, documents, funding options, and expert support without leaving the flow.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {quickQuestions.map((item) => (
            <button
              key={item}
              onClick={() => askQuestion(item)}
              className="rounded-full border border-amber-200/15 bg-stone-50/[0.035] px-3.5 py-2 text-sm text-stone-300 transition hover:border-amber-200/30 hover:bg-stone-50/[0.07]"
            >
              {item}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative"
      >
        <div className="absolute -inset-6 rounded-[2rem] bg-amber-300/10 blur-2xl" />
        <div className="relative overflow-hidden rounded-[2rem] border border-amber-100/12 bg-[#161616]/78 shadow-[0_26px_80px_rgba(0,0,0,0.30)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-amber-100/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl border border-amber-100/12 bg-amber-100/10">
                <MessageSquare size={18} className="text-amber-300" />
              </div>
              <div>
                <p className="font-medium text-stone-50">Growmint Assistant</p>
                <p className="text-xs text-stone-500">Scheme and funding doubts</p>
              </div>
            </div>
            <span className="rounded-full bg-amber-200/10 px-3 py-1 text-xs text-amber-100">Ready</span>
          </div>

          <div className="max-h-80 space-y-3 overflow-auto p-5">
            {chat.map((message, index) => (
              <div key={`${message.role}-${index}`} className={cx('flex', message.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div className={cx(
                  'max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-6',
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
                placeholder="Ask a doubt about schemes, loans, or documents..."
                className="min-w-0 flex-1 rounded-full border border-amber-100/12 bg-[#0f0f11]/70 px-4 py-3 text-sm text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-300/50"
              />
              <button
                onClick={() => askQuestion()}
                disabled={isSending}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-4 py-3 text-sm font-semibold text-[#1c1208] shadow-[0_14px_32px_rgba(251,146,60,0.22)] transition hover:-translate-y-0.5"
              >
                <Send size={17} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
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
        <Line type="monotone" dataKey="applications" stroke="#F59E0B" strokeWidth={2.5} dot={false} />
        <Line type="monotone" dataKey="approvals" stroke="#FDBA74" strokeWidth={2.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

function Login({ go, setAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});

  const submit = () => {
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    if (!Object.keys(next).length) {
      setAuth(true);
      go('dashboard');
    }
  };

  return (
    <AuthShell title="Welcome back" text="Sign in to continue managing your MSME workspace.">
      <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="you@example.com" />
      <PasswordInput label="Password" value={password} onChange={setPassword} show={show} setShow={setShow} error={errors.password} />
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-stone-400"><input type="checkbox" /> Remember me</label>
        <button className="text-amber-200 hover:underline">Forgot password?</button>
      </div>
      <Button className="w-full" onClick={submit}>Sign in</Button>
      <p className="text-center text-sm text-stone-500">No account? <button onClick={() => go('signup')} className="font-medium text-amber-200 hover:underline">Create one</button></p>
    </AuthShell>
  );
}

function Signup({ go, setAuth }) {
  const [role, setRole] = useState('Business Owner');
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
      go('onboarding');
    }
  };

  return (
    <AuthShell title="Create account" text="Start with a minimal profile and complete setup in four steps.">
      <div>
        <p className="mb-2 text-sm font-medium text-stone-300">I am a</p>
        <div className="grid grid-cols-3 gap-2">
          {['Individual', 'Business Owner', 'CA/Expert'].map((item) => (
            <button key={item} onClick={() => setRole(item)} className={cx('rounded-full border px-3 py-2 text-sm transition duration-200', role === item ? 'border-amber-300/30 bg-amber-300/15 text-amber-100' : 'border-amber-100/12 text-stone-400 hover:bg-stone-50/[0.06] hover:text-stone-200')}>
              {item}
            </button>
          ))}
        </div>
      </div>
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
      <Card className="w-full max-w-md p-6">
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

function Onboarding({ go }) {
  const steps = ['Basic details', 'Business info', 'Growth goals', 'Review'];
  const [step, setStep] = useState(0);
  const fields = [
    ['Business name', 'Industry', 'City', 'State'],
    ['GST number', 'Annual turnover', 'Employees', 'Years active'],
    ['Funding need', 'Compliance need', 'Subsidy interest', 'Expert support'],
    ['Confirm details', 'Accept terms', 'Complete setup'],
  ];

  return (
    <Page>
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold text-stone-50">Business onboarding</h1>
        <p className="mt-2 text-stone-400">Complete your profile to improve scheme and expert matches.</p>
        <div className="mt-8 grid grid-cols-4 gap-2">
          {steps.map((item, index) => (
            <button key={item} onClick={() => setStep(index)} className={cx('rounded-2xl border px-2 py-3 text-xs transition-colors duration-200', index === step ? 'border-amber-300/30 bg-amber-300/15 text-amber-100' : 'border-amber-100/12 text-stone-500 hover:bg-stone-50/[0.05] hover:text-stone-300')}>
              {item}
            </button>
          ))}
        </div>
        <Card className="mt-6 p-6">
          <h2 className="text-xl font-semibold text-stone-50">{steps[step]}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {fields[step].map((field) => <Input key={field} label={field} placeholder={field} />)}
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
            {step < steps.length - 1 ? <Button onClick={() => setStep(step + 1)}>Continue</Button> : <Button onClick={() => go('dashboard')}>Finish setup</Button>}
          </div>
        </Card>
      </div>
    </Page>
  );
}

function Dashboard({ go }) {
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
        <Card className="p-5">
          <h2 className="font-semibold text-stone-50">Next actions</h2>
          <div className="mt-4 space-y-3">
            {['Upload bank statements', 'Review PMEGP documents', 'Schedule expert call'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-amber-100/10 bg-stone-50/[0.025] p-3 text-sm text-stone-300">
                <CheckCircle2 size={16} className="text-amber-300" /> {item}
              </div>
            ))}
          </div>
        </Card>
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

function Experts() {
  const [role, setRole] = useState('All');
  const filtered = experts.filter((expert) => role === 'All' || expert.role === role);
  return (
    <Page>
      <PageHeader title="Experts" text="Find verified specialists for compliance, funding, subsidies, and strategy." />
      <Toolbar compact>
        {expertRoles.map((item) => <FilterButton key={item} active={role === item} onClick={() => setRole(item)}>{item}</FilterButton>)}
      </Toolbar>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((expert) => <ExpertCard key={expert.id} expert={expert} actions />)}
      </div>
    </Page>
  );
}

function ExpertCard({ expert, actions = false }) {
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
          <Button className="flex-1" variant="secondary"><MessageSquare size={16} /> Message</Button>
          <Button className="flex-1" variant="secondary"><Calendar size={16} /> Book</Button>
        </div>
      )}
    </Card>
  );
}

function Messages() {
  const [selected, setSelected] = useState(experts[0]);
  const [items, setItems] = useState(initialMessages);
  const [draft, setDraft] = useState('');

  const send = () => {
    if (!draft.trim()) return;
    setItems([...items, { id: Date.now(), from: 'You', body: draft.trim(), type: 'sent' }]);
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
        <Line type="monotone" dataKey="applications" stroke="#F59E0B" strokeWidth={2.5} dot={false} />
        <Line type="monotone" dataKey="approvals" stroke="#FDBA74" strokeWidth={2.5} dot={false} />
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
