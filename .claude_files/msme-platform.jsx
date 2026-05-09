import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, MapPin, Star, MessageSquare, Clock, Users, TrendingUp, CheckCircle, ArrowRight, Search, Filter, Briefcase, Home, Settings, LogOut, Bell, Mail, Phone, Award, Zap, Shield, Target, BarChart3, Send, Paperclip, Smile, GitBranch, Lock, Eye, EyeOff, ChevronRight, ExternalLink, Heart, Download, MoreVertical, Plus, Calendar, Coffee, Headphones, LineChart } from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const API_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  ONBOARDING: '/onboarding',
  DASHBOARD: '/dashboard',
  SCHEMES: '/schemes',
  EXPERTS: '/experts',
  EXPERT_PROFILE: '/expert/:id',
  MESSAGES: '/messages',
  PROFILE: '/profile',
  ADMIN: '/admin',
};

// ==================== Mock Data ====================
const mockSchemes = [
  { id: 1, name: 'PM Mudra Loan', ministry: 'Ministry of Finance', eligibility: 'Startups & MSMEs', benefits: 'Loan up to ₹10L', category: 'Funding', state: 'All', subsidy: '5-8%' },
  { id: 2, name: 'Stand-up India Scheme', ministry: 'SIDBI', eligibility: 'Women & SC/ST Entrepreneurs', benefits: 'Loan up to ₹10L', category: 'Women Empowerment', state: 'All', subsidy: '0%' },
  { id: 3, name: 'PMEGP', ministry: 'KVIC', eligibility: 'Unemployed & Professionals', benefits: 'Subsidy 25-35%', category: 'Subsidy', state: 'All', subsidy: '25-35%' },
  { id: 4, name: 'Production Linked Incentive', ministry: 'Department of Industry', eligibility: 'Manufacturing Units', benefits: '4-6% incentive', category: 'Incentive', state: 'All', subsidy: '4-6%' },
  { id: 5, name: 'RoC Scheme', ministry: 'Ministry of MSME', eligibility: 'Registered MSMEs', benefits: 'Tech upgrade subsidy', category: 'Technology', state: 'All', subsidy: '50%' },
];

const mockExperts = [
  { id: 1, name: 'Rajesh Kumar', expertise: 'Tax & Compliance', experience: '12 years', license: 'CA-2024-001', rating: 4.9, reviews: 245, price: 1500, location: 'Delhi', distance: '2 km', image: '👨‍💼', languages: ['Hindi', 'English'], online: true },
  { id: 2, name: 'Priya Singh', expertise: 'Loan & Funding', experience: '8 years', license: 'CF-2023-045', rating: 4.8, reviews: 189, price: 1200, location: 'Bangalore', distance: '5 km', image: '👩‍💼', languages: ['Hindi', 'English', 'Kannada'], online: true },
  { id: 3, name: 'Amit Patel', expertise: 'Business Strategy', experience: '15 years', license: 'BS-2022-089', rating: 4.7, reviews: 312, price: 2000, location: 'Mumbai', distance: '3 km', image: '👨‍💼', languages: ['Hindi', 'English', 'Gujarati'], online: false },
  { id: 4, name: 'Neha Sharma', expertise: 'MSME Subsidy', experience: '10 years', license: 'MS-2023-112', rating: 4.9, reviews: 278, price: 1500, location: 'Chennai', distance: '1 km', image: '👩‍💼', languages: ['Tamil', 'English'], online: true },
  { id: 5, name: 'Vikram Nath', expertise: 'Export Promotion', experience: '11 years', license: 'EP-2023-067', rating: 4.6, reviews: 156, price: 1800, location: 'Delhi', distance: '4 km', image: '👨‍💼', languages: ['Hindi', 'English'], online: true },
];

const dashboardStats = [
  { label: 'Eligible Schemes', value: '12', icon: Target, color: 'from-emerald-500/20 to-teal-500/20', trend: '+3 new' },
  { label: 'Expert Matches', value: '8', icon: Users, color: 'from-blue-500/20 to-cyan-500/20', trend: 'Top rated' },
  { label: 'Funding Available', value: '₹25L', icon: TrendingUp, color: 'from-amber-500/20 to-orange-500/20', trend: '+₹5L eligible' },
  { label: 'Profile Strength', value: '85%', icon: Zap, color: 'from-purple-500/20 to-pink-500/20', trend: 'Complete profile' },
];

const chartData = [
  { month: 'Jan', applications: 40, approvals: 24 },
  { month: 'Feb', applications: 65, approvals: 45 },
  { month: 'Mar', applications: 85, approvals: 60 },
  { month: 'Apr', applications: 95, approvals: 75 },
  { month: 'May', applications: 120, approvals: 95 },
  { month: 'Jun', applications: 140, approvals: 110 },
];

const onboardingSteps = [
  { step: 1, title: 'Basic Details', fields: ['Business Name', 'Business Type', 'Industry', 'Location', 'State', 'City'] },
  { step: 2, title: 'Business Info', fields: ['GST Number', 'Annual Turnover', 'Employees', 'Years in Business'] },
  { step: 3, title: 'Growth Goals', fields: ['Need Funding', 'Need Tax Help', 'Need Subsidy', 'Need Compliance', 'Need Marketing'] },
  { step: 4, title: 'Review & Confirm', fields: ['Review Details', 'Accept Terms', 'Complete Setup'] },
];

const messages = [
  { id: 1, sender: 'Rajesh Kumar', timestamp: '2 min ago', message: 'I can help you with GST compliance', type: 'received', online: true },
  { id: 2, sender: 'You', timestamp: '1 min ago', message: 'Great! When are you available?', type: 'sent' },
  { id: 3, sender: 'Rajesh Kumar', timestamp: 'Now', message: 'I am available right now', type: 'received', online: true },
];

// ==================== Theme Context ====================
const ThemeContext = React.createContext();

const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true);
  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => React.useContext(ThemeContext);

// ==================== Navigation ====================
const Navbar = ({ currentPage, setCurrentPage, setIsAuthenticated, isAuthenticated, userRole, setUserRole }) => {
  const { isDark, setIsDark } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`sticky top-0 z-50 backdrop-blur-xl border-b ${isDark ? 'bg-black/40 border-white/5' : 'bg-white/40 border-black/5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            onClick={() => setCurrentPage('/')}
            className="cursor-pointer"
          >
            <div className={`text-2xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent`}>
              MSME✦
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {['/', '/schemes', '/experts'].map((route) => (
              <motion.button
                key={route}
                whileHover={{ scale: 1.05 }}
                onClick={() => setCurrentPage(route)}
                className={`px-4 py-2 rounded-lg transition-all ${currentPage === route ? (isDark ? 'bg-white/10 text-white' : 'bg-black/10 text-black') : (isDark ? 'text-white/70 hover:text-white' : 'text-black/70 hover:text-black')}`}
              >
                {route === '/' ? 'Home' : route === '/schemes' ? 'Schemes' : 'Experts'}
              </motion.button>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            {isAuthenticated && (
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={`p-2 rounded-lg cursor-pointer ${isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/10 hover:bg-black/20'}`}
              >
                <Bell size={20} className={isDark ? 'text-white' : 'text-black'} />
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-lg ${isDark ? 'bg-white/10 text-yellow-300' : 'bg-black/10 text-gray-700'}`}
            >
              {isDark ? '☀️' : '🌙'}
            </motion.button>

            {isAuthenticated ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => { setIsAuthenticated(false); setCurrentPage('/'); }}
                className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
              >
                Logout
              </motion.button>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setCurrentPage('/login')}
                  className={`px-4 py-2 rounded-lg transition-all ${isDark ? 'text-white/70 hover:text-white' : 'text-black/70 hover:text-black'}`}
                >
                  Login
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setCurrentPage('/signup')}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
                >
                  Sign Up
                </motion.button>
              </>
            )}

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`md:hidden mt-4 pb-4 space-y-2 border-t ${isDark ? 'border-white/10' : 'border-black/10'}`}
            >
              {['/', '/schemes', '/experts'].map((route) => (
                <button
                  key={route}
                  onClick={() => { setCurrentPage(route); setMobileMenuOpen(false); }}
                  className={`block w-full text-left px-4 py-2 rounded-lg ${currentPage === route ? (isDark ? 'bg-white/10' : 'bg-black/10') : ''}`}
                >
                  {route === '/' ? 'Home' : route === '/schemes' ? 'Schemes' : 'Experts'}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

// ==================== Landing Page ====================
const LandingPage = ({ setCurrentPage, isDark }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-black' : 'bg-white'}`}>
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden px-4"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20 ${isDark ? 'bg-emerald-500' : 'bg-emerald-300'}`}></div>
          <div className={`absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-20 ${isDark ? 'bg-cyan-500' : 'bg-cyan-300'}`}></div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl text-center"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-black mb-6 leading-tight"
          >
            <span className={`${isDark ? 'text-white' : 'text-black'}`}>Grow Your MSME with</span>
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Smart Guidance</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className={`text-xl md:text-2xl mb-12 ${isDark ? 'text-white/70' : 'text-black/70'}`}
          >
            Discover subsidies, connect with verified experts, and unlock growth opportunities. All in one platform.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage('/signup')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold text-lg hover:shadow-2xl transition-all"
            >
              Get Started
              <ArrowRight className="inline ml-2" size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setCurrentPage('/experts')}
              className={`px-8 py-4 rounded-xl font-bold text-lg transition-all ${isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-black/10 text-black hover:bg-black/20'}`}
            >
              Explore Experts
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className={`w-6 h-10 rounded-full border-2 flex items-start justify-center p-2 ${isDark ? 'border-white/50' : 'border-black/50'}`}>
            <motion.div 
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`w-1 h-2 rounded-full ${isDark ? 'bg-white' : 'bg-black'}`}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <section className={`py-20 px-4 ${isDark ? 'bg-black/50' : 'bg-white/50'}`}>
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-black mb-16 text-center ${isDark ? 'text-white' : 'text-black'}`}
          >
            Why Choose MSME✦
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: 'Smart Scheme Discovery', desc: 'AI-powered recommendations for government subsidies matching your business' },
              { icon: Users, title: 'Verified Experts', desc: 'Connect with certified CAs, consultants, and business advisors near you' },
              { icon: TrendingUp, title: 'Growth Tools', desc: 'Manage business details, track opportunities, and monitor progress in one place' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`p-8 rounded-2xl backdrop-blur-sm border transition-all hover:scale-105 ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20' : 'bg-black/5 border-black/10 hover:bg-black/10 hover:border-black/20'}`}
              >
                <feature.icon className="w-12 h-12 mb-4 text-emerald-400" />
                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>{feature.title}</h3>
                <p className={isDark ? 'text-white/60' : 'text-black/60'}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={`py-20 px-4 ${isDark ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-black mb-16 text-center ${isDark ? 'text-white' : 'text-black'}`}
          >
            How It Works
          </motion.h2>

          <div className="grid md:grid-cols-4 gap-8">
            {['Sign Up', 'Complete Profile', 'Get Matches', 'Start Growing'].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{i + 1}</span>
                </div>
                <h3 className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>{step}</h3>
                {i < 3 && <div className={`hidden md:block absolute w-12 h-1 top-8 ${isDark ? 'bg-gradient-to-r from-emerald-500/50 to-transparent' : 'bg-gradient-to-r from-emerald-300/50 to-transparent'}`} style={{ left: '55%' }}></div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`py-20 px-4 ${isDark ? 'bg-black/50' : 'bg-white/50'}`}>
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-black mb-16 text-center ${isDark ? 'text-white' : 'text-black'}`}
          >
            Success Stories
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Rahul Singh', role: 'Food Business Owner', quote: 'Found 5 subsidy schemes worth ₹20L in 15 minutes!' },
              { name: 'Meera Patel', role: 'Textile Manufacturer', quote: 'Connected with the best CA. Saved ₹3L in taxes!' },
              { name: 'Arjun Verma', role: 'Tech Startup', quote: 'Got the perfect business consultant for our growth!' },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`p-8 rounded-2xl backdrop-blur-sm border ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className={`mb-6 ${isDark ? 'text-white/70' : 'text-black/70'}`}>"{testimonial.quote}"</p>
                <div>
                  <p className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>{testimonial.name}</p>
                  <p className={`text-sm ${isDark ? 'text-white/50' : 'text-black/50'}`}>{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t py-12 px-4 ${isDark ? 'bg-black border-white/10' : 'bg-white border-black/10'}`}>
        <div className="max-w-6xl mx-auto text-center">
          <p className={isDark ? 'text-white/50' : 'text-black/50'}>
            © 2024 MSME✦ Growth Platform. Helping Indian MSMEs grow with smart guidance.
          </p>
        </div>
      </footer>
    </div>
  );
};

// ==================== Login Page ====================
const LoginPage = ({ setCurrentPage, isDark, setIsAuthenticated, setUserRole }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setUserRole('business');
    setCurrentPage('/dashboard');
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`w-full max-w-md p-8 rounded-2xl backdrop-blur-sm border ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}
      >
        <h1 className={`text-3xl font-black mb-2 ${isDark ? 'text-white' : 'text-black'}`}>Welcome Back</h1>
        <p className={`mb-8 ${isDark ? 'text-white/60' : 'text-black/60'}`}>Sign in to your account</p>

        <div className="space-y-4 mb-6">
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-white' : 'text-black'}`}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className={`w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${isDark ? 'bg-white/10 border-white/20 text-white placeholder-white/50' : 'bg-black/10 border-black/20 text-black placeholder-black/50'}`}
            />
          </div>

          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-white' : 'text-black'}`}>Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${isDark ? 'bg-white/10 border-white/20 text-white placeholder-white/50' : 'bg-black/10 border-black/20 text-black placeholder-black/50'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-white/60 hover:text-white' : 'text-black/60 hover:text-black'}`}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            <span className={`text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>Remember me</span>
          </label>
          <button
            onClick={() => setCurrentPage('/forgot-password')}
            className="text-sm text-emerald-400 hover:text-emerald-300"
          >
            Forgot password?
          </button>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogin}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold mb-4 hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
        >
          Sign In
        </motion.button>

        <div className={`text-center text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
          Don't have an account? 
          <button
            onClick={() => setCurrentPage('/signup')}
            className="text-emerald-400 hover:text-emerald-300 ml-1 font-semibold"
          >
            Sign up
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ==================== Signup Page ====================
const SignupPage = ({ setCurrentPage, isDark, setIsAuthenticated, setUserRole }) => {
  const [role, setRole] = useState('business');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = () => {
    setIsAuthenticated(true);
    setUserRole(role);
    if (role === 'business') {
      setCurrentPage('/onboarding');
    } else {
      setCurrentPage('/dashboard');
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`w-full max-w-md p-8 rounded-2xl backdrop-blur-sm border ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}
      >
        <h1 className={`text-3xl font-black mb-2 ${isDark ? 'text-white' : 'text-black'}`}>Create Account</h1>
        <p className={`mb-8 ${isDark ? 'text-white/60' : 'text-black/60'}`}>Join MSME✦ and start growing</p>

        <div className="mb-6">
          <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-black'}`}>I am a:</label>
          <div className="grid grid-cols-3 gap-2">
            {['Individual', 'Business Owner', 'CA/Expert'].map((opt) => (
              <button
                key={opt}
                onClick={() => setRole(opt.toLowerCase().replace(/[\/\s]/g, ''))}
                className={`py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  role === opt.toLowerCase().replace(/[\/\s]/g, '')
                    ? 'bg-emerald-500 text-white'
                    : isDark ? 'bg-white/10 text-white/70 hover:bg-white/20' : 'bg-black/10 text-black/70 hover:bg-black/20'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-white' : 'text-black'}`}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className={`w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${isDark ? 'bg-white/10 border-white/20 text-white placeholder-white/50' : 'bg-black/10 border-black/20 text-black placeholder-black/50'}`}
            />
          </div>

          <div>
            <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-white' : 'text-black'}`}>Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${isDark ? 'bg-white/10 border-white/20 text-white placeholder-white/50' : 'bg-black/10 border-black/20 text-black placeholder-black/50'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-white/60 hover:text-white' : 'text-black/60 hover:text-black'}`}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSignup}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold mb-4 hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
        >
          Create Account
        </motion.button>

        <div className={`text-center text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
          Already have an account? 
          <button
            onClick={() => setCurrentPage('/login')}
            className="text-emerald-400 hover:text-emerald-300 ml-1 font-semibold"
          >
            Sign in
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ==================== Onboarding Page ====================
const OnboardingPage = ({ setCurrentPage, isDark }) => {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className={`min-h-screen px-4 py-12 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {onboardingSteps.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1 }}
                onClick={() => setCurrentStep(i)}
                className={`w-full h-1 mx-1 rounded-full cursor-pointer transition-all ${
                  i <= currentStep
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500'
                    : isDark ? 'bg-white/10' : 'bg-black/10'
                }`}
              ></div>
            ))}
          </div>
          <p className={`text-sm font-semibold ${isDark ? 'text-white/60' : 'text-black/60'}`}>
            Step {currentStep + 1} of {onboardingSteps.length}
          </p>
        </div>

        {/* Step Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`p-8 rounded-2xl backdrop-blur-sm border mb-8 ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}
        >
          <h2 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-black'}`}>
            {onboardingSteps[currentStep].title}
          </h2>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {onboardingSteps[currentStep].fields.map((field, i) => (
              <motion.input
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                type="text"
                placeholder={field}
                className={`px-4 py-3 rounded-lg border transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${isDark ? 'bg-white/10 border-white/20 text-white placeholder-white/50' : 'bg-black/10 border-black/20 text-black placeholder-black/50'}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className={`px-8 py-3 rounded-lg font-semibold transition-all ${
              currentStep === 0
                ? 'opacity-50 cursor-not-allowed'
                : isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-black/10 text-black hover:bg-black/20'
            }`}
          >
            Previous
          </motion.button>

          {currentStep === onboardingSteps.length - 1 ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage('/dashboard')}
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
            >
              Complete Setup
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentStep(currentStep + 1)}
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
            >
              Next
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
};

// ==================== Dashboard ====================
const Dashboard = ({ isDark }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const sidebarItems = [
    { icon: Home, label: 'Dashboard', id: 'dashboard' },
    { icon: Target, label: 'Schemes', id: 'schemes' },
    { icon: Briefcase, label: 'Experts', id: 'experts' },
    { icon: Mail, label: 'Messages', id: 'messages' },
    { icon: Heart, label: 'Saved', id: 'saved' },
    { icon: Users, label: 'Profile', id: 'profile' },
    { icon: Settings, label: 'Settings', id: 'settings' },
  ];

  return (
    <div className={`min-h-screen flex ${isDark ? 'bg-black' : 'bg-white'}`}>
      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className={`${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'} border-r transition-all`}
      >
        <div className="p-6 flex items-center justify-between">
          {sidebarOpen && <h3 className={`font-black text-xl bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent`}>MSME✦</h3>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="space-y-2 px-4">
          {sidebarItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ x: 5 }}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-lg transition-all ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span className={isDark ? 'text-white' : 'text-black'}>{item.label}</span>}
            </motion.button>
          ))}
        </nav>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className={`text-4xl font-black mb-8 ${isDark ? 'text-white' : 'text-black'}`}>
            Welcome Back! 👋
          </h1>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {dashboardStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl backdrop-blur-sm border bg-gradient-to-br ${stat.color} ${isDark ? 'border-white/10' : 'border-black/10'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <stat.icon size={24} className="text-emerald-400" />
                  <span className={`text-xs font-semibold ${isDark ? 'text-white/60' : 'text-black/60'}`}>{stat.trend}</span>
                </div>
                <p className={`text-sm ${isDark ? 'text-white/70' : 'text-black/70'}`}>{stat.label}</p>
                <p className={`text-3xl font-black ${isDark ? 'text-white' : 'text-black'}`}>{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`p-8 rounded-2xl backdrop-blur-sm border mb-8 ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}
          >
            <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-black'}`}>Applications & Approvals</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#ffffff20' : '#00000020'} />
                <XAxis stroke={isDark ? '#ffffff70' : '#00000070'} />
                <YAxis stroke={isDark ? '#ffffff70' : '#00000070'} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.8)',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'}`,
                    borderRadius: '12px',
                  }}
                />
                <Line type="monotone" dataKey="applications" stroke="#10b981" dot={false} />
                <Line type="monotone" dataKey="approvals" stroke="#06b6d4" dot={false} />
              </RechartsLineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Quick Links */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Target, title: 'Explore Schemes', color: 'from-emerald-500/20 to-teal-500/20' },
              { icon: Users, title: 'Find Experts', color: 'from-blue-500/20 to-cyan-500/20' },
              { icon: TrendingUp, title: 'View Opportunities', color: 'from-amber-500/20 to-orange-500/20' },
            ].map((item, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`p-6 rounded-2xl backdrop-blur-sm border bg-gradient-to-br ${item.color} ${isDark ? 'border-white/10 hover:border-white/20' : 'border-black/10 hover:border-black/20'} transition-all`}
              >
                <item.icon size={24} className="mb-2 text-emerald-400" />
                <h3 className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>{item.title}</h3>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

// ==================== Schemes Page ====================
const SchemesPage = ({ isDark }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({ category: 'All', subsidy: 'All' });

  const filteredSchemes = mockSchemes.filter(scheme =>
    scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedFilters.category === 'All' || scheme.category === selectedFilters.category)
  );

  return (
    <div className={`min-h-screen px-4 py-12 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className={`text-4xl font-black mb-4 ${isDark ? 'text-white' : 'text-black'}`}>
            Government Schemes & Subsidies
          </h1>
          <p className={isDark ? 'text-white/60' : 'text-black/60'}>
            Discover schemes tailored to your business needs
          </p>
        </motion.div>

        {/* Search & Filters */}
        <div className="mb-12 space-y-4">
          <div className={`relative p-4 rounded-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
            <Search className="absolute left-6 top-6 text-emerald-400" size={20} />
            <input
              type="text"
              placeholder="Search schemes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-12 pr-4 py-2 rounded-lg border-none outline-none ${isDark ? 'bg-white/10 text-white placeholder-white/50' : 'bg-black/10 text-black placeholder-black/50'}`}
            />
          </div>

          <div className="flex gap-4 flex-wrap">
            {['Funding', 'Subsidy', 'Tax Relief', 'Technology', 'Women Empowerment'].map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedFilters({ ...selectedFilters, category: selectedFilters.category === cat ? 'All' : cat })}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedFilters.category === cat
                    ? 'bg-emerald-500 text-white'
                    : isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-black/10 text-black hover:bg-black/20'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredSchemes.map((scheme, i) => (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-8 rounded-2xl backdrop-blur-sm border transition-all ${isDark ? 'bg-white/5 border-white/10 hover:border-white/20' : 'bg-black/5 border-black/10 hover:border-black/20'}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>{scheme.name}</h3>
                  <p className={`text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>{scheme.ministry}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold">
                  {scheme.category}
                </span>
              </div>

              <div className="space-y-3 mb-6">
                <div>
                  <p className={`text-xs font-semibold ${isDark ? 'text-white/50' : 'text-black/50'}`}>ELIGIBILITY</p>
                  <p className={isDark ? 'text-white/80' : 'text-black/80'}>{scheme.eligibility}</p>
                </div>
                <div>
                  <p className={`text-xs font-semibold ${isDark ? 'text-white/50' : 'text-black/50'}`}>BENEFITS</p>
                  <p className={isDark ? 'text-white/80' : 'text-black/80'}>{scheme.benefits}</p>
                </div>
                <div>
                  <p className={`text-xs font-semibold ${isDark ? 'text-white/50' : 'text-black/50'}`}>SUBSIDY</p>
                  <p className="text-cyan-400 font-bold">{scheme.subsidy}</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
              >
                Apply Now
                <ExternalLink className="inline ml-2" size={16} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== Experts Page ====================
const ExpertsPage = ({ isDark }) => {
  const [selectedFilters, setSelectedFilters] = useState({ expertise: 'All', sort: 'rating' });

  const experts = mockExperts.filter(exp =>
    selectedFilters.expertise === 'All' || exp.expertise.includes(selectedFilters.expertise)
  );

  return (
    <div className={`min-h-screen px-4 py-12 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className={`text-4xl font-black mb-4 ${isDark ? 'text-white' : 'text-black'}`}>
            Verified Experts
          </h1>
          <p className={isDark ? 'text-white/60' : 'text-black/60'}>
            Connect with certified professionals
          </p>
        </motion.div>

        {/* Filters */}
        <div className="mb-12 space-y-4">
          <div className="flex gap-4 flex-wrap">
            {['Tax & Compliance', 'Loan & Funding', 'Business Strategy', 'MSME Subsidy'].map((exp) => (
              <motion.button
                key={exp}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedFilters({ ...selectedFilters, expertise: selectedFilters.expertise === exp ? 'All' : exp })}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedFilters.expertise === exp
                    ? 'bg-emerald-500 text-white'
                    : isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-black/10 text-black hover:bg-black/20'
                }`}
              >
                {exp}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Experts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experts.map((expert, i) => (
            <motion.div
              key={expert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-2xl backdrop-blur-sm border transition-all ${isDark ? 'bg-white/5 border-white/10 hover:border-white/20' : 'bg-black/5 border-black/10 hover:border-black/20'}`}
            >
              {/* Profile Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{expert.image}</div>
                  <div>
                    <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-black'}`}>{expert.name}</h3>
                    <p className="text-sm text-emerald-400 font-semibold">{expert.expertise}</p>
                    <div className="flex items-center space-x-1 mt-2">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          size={14}
                          className={j < Math.floor(expert.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}
                        />
                      ))}
                      <span className={`text-xs ml-2 ${isDark ? 'text-white/60' : 'text-black/60'}`}>{expert.reviews} reviews</span>
                    </div>
                  </div>
                </div>
                {expert.online && (
                  <div className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-emerald-600"></div>
                )}
              </div>

              {/* Details */}
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Award size={16} className="text-cyan-400" />
                  <span className={isDark ? 'text-white/70' : 'text-black/70'}>{expert.experience} experience</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield size={16} className="text-cyan-400" />
                  <span className={isDark ? 'text-white/70' : 'text-black/70'}>{expert.license}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} className="text-cyan-400" />
                  <span className={isDark ? 'text-white/70' : 'text-black/70'}>{expert.distance} away</span>
                </div>
              </div>

              {/* Price & Languages */}
              <div className="mb-4 pb-4 border-t border-white/10">
                <p className="text-sm font-semibold text-emerald-400">₹{expert.price}/hour</p>
                <p className={`text-xs mt-2 ${isDark ? 'text-white/60' : 'text-black/60'}`}>{expert.languages.join(', ')}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all flex items-center justify-center space-x-2"
                >
                  <MessageSquare size={16} />
                  <span>Message</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <Calendar size={16} />
                  <span>Book</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== Messages Page ====================
const MessagesPage = ({ isDark }) => {
  const [selectedChat, setSelectedChat] = useState(0);
  const [messageText, setMessageText] = useState('');

  return (
    <div className={`min-h-screen flex ${isDark ? 'bg-black' : 'bg-white'}`}>
      {/* Chat List */}
      <div className={`w-80 border-r p-6 ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
        <h2 className={`text-2xl font-black mb-6 ${isDark ? 'text-white' : 'text-black'}`}>Messages</h2>
        <div className="space-y-2">
          {mockExperts.slice(0, 4).map((expert, i) => (
            <motion.button
              key={i}
              onClick={() => setSelectedChat(i)}
              whileHover={{ x: 5 }}
              className={`w-full p-4 rounded-xl transition-all text-left ${
                selectedChat === i
                  ? isDark ? 'bg-white/10 border border-white/20' : 'bg-black/10 border border-black/20'
                  : isDark ? 'hover:bg-white/5' : 'hover:bg-black/5'
              }`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-2xl">{expert.image}</span>
                <div>
                  <p className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>{expert.name}</p>
                  <p className={`text-xs ${isDark ? 'text-white/50' : 'text-black/50'}`}>{expert.expertise}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className={`p-6 border-b flex items-center justify-between ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
          <div className="flex items-center space-x-3">
            <span className="text-3xl">{mockExperts[selectedChat].image}</span>
            <div>
              <h3 className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>{mockExperts[selectedChat].name}</h3>
              <p className={`text-sm ${isDark ? 'text-white/50' : 'text-black/50'}`}>Online</p>
            </div>
          </div>
          <button className={`p-2 rounded-lg ${isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/10 hover:bg-black/20'}`}>
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-6 overflow-auto space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs p-4 rounded-2xl ${
                  msg.type === 'sent'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white'
                    : isDark ? 'bg-white/10 text-white' : 'bg-black/10 text-black'
                }`}
              >
                <p>{msg.message}</p>
                <p className={`text-xs mt-2 ${msg.type === 'sent' ? 'text-white/70' : isDark ? 'text-white/50' : 'text-black/50'}`}>
                  {msg.timestamp}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className={`p-6 border-t ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
          <div className={`flex items-end space-x-3 p-4 rounded-xl border ${isDark ? 'bg-white/10 border-white/20' : 'bg-black/10 border-black/20'}`}>
            <button className={isDark ? 'text-white/60 hover:text-white' : 'text-black/60 hover:text-black'}>
              <Paperclip size={20} />
            </button>
            <input
              type="text"
              placeholder="Type your message..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className={`flex-1 outline-none ${isDark ? 'bg-white/10 text-white placeholder-white/50' : 'bg-black/10 text-black placeholder-black/50'}`}
            />
            <button className={isDark ? 'text-white/60 hover:text-white' : 'text-black/60 hover:text-black'}>
              <Smile size={20} />
            </button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-emerald-400 hover:text-emerald-300"
            >
              <Send size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== Main App ====================
export default function App() {
  const [currentPage, setCurrentPage] = useState('/');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);

  return (
    <ThemeProvider>
      <AppContent
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
        userRole={userRole}
        setUserRole={setUserRole}
      />
    </ThemeProvider>
  );
}

function AppContent({
  currentPage,
  setCurrentPage,
  isAuthenticated,
  setIsAuthenticated,
  userRole,
  setUserRole,
}) {
  const { isDark } = useTheme();

  return (
    <div className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setIsAuthenticated={setIsAuthenticated}
        isAuthenticated={isAuthenticated}
        userRole={userRole}
        setUserRole={setUserRole}
      />

      <AnimatePresence mode="wait">
        {currentPage === '/' && <LandingPage key="home" setCurrentPage={setCurrentPage} isDark={isDark} />}
        {currentPage === '/login' && <LoginPage key="login" setCurrentPage={setCurrentPage} isDark={isDark} setIsAuthenticated={setIsAuthenticated} setUserRole={setUserRole} />}
        {currentPage === '/signup' && <SignupPage key="signup" setCurrentPage={setCurrentPage} isDark={isDark} setIsAuthenticated={setIsAuthenticated} setUserRole={setUserRole} />}
        {currentPage === '/onboarding' && <OnboardingPage key="onboarding" setCurrentPage={setCurrentPage} isDark={isDark} />}
        {currentPage === '/dashboard' && <Dashboard key="dashboard" isDark={isDark} />}
        {currentPage === '/schemes' && <SchemesPage key="schemes" isDark={isDark} />}
        {currentPage === '/experts' && <ExpertsPage key="experts" isDark={isDark} />}
        {currentPage === '/messages' && <MessagesPage key="messages" isDark={isDark} />}
      </AnimatePresence>
    </div>
  );
}
