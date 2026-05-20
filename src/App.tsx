/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  HeartPulse, 
  Footprints, 
  Droplet, 
  Phone, 
  CalendarCheck, 
  Settings, 
  Home as HomeIcon, 
  Bell, 
  CheckCircle, 
  AlertTriangle,
  User as UserIcon,
  LogOut,
  X,
  Loader2,
  Stethoscope,
  ClipboardList,
  History,
  ShieldPlus,
  Scale,
  Calendar,
  ChevronRight,
  Info,
  Search,
  Eye,
  EyeOff,
  AlertCircle,
  Languages
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User, View, HealthStats } from './types.ts';

// Database Mockup
const MOCK_USERS: User[] = [
  { name: "Administrator", user: "health_admin", pass: "admin@2026", role: "admin" },
  { name: "Ailen Entero", user: "aia_entero", pass: "aia@2026", role: "user" },
  { name: "Angelica Lineses", user: "gels_lineses", pass: "gels@2026", role: "user" }
];

const MOCK_RECORDS = [
  { date: '2026-05-18', type: 'Check-up', result: 'Normal Blood Pressure', doctor: 'Dr. Santos' },
  { date: '2026-05-10', type: 'Lab Test', result: 'Sugar Levels: 92mg/dL', doctor: 'Dr. Lim' },
  { date: '2026-04-25', type: 'Consultation', result: 'Seasonal Flu Recovery', doctor: 'Dr. Reyes' },
  { date: '2026-04-12', type: 'Vital Signs', result: 'Healthy BMI: 22.4', doctor: 'Clinic Nurse' },
];

function StatusBar() {
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-between items-center px-8 py-3 text-[12px] font-sans font-bold text-[#1a1a14] opacity-80 select-none">
      <span>{time}</span>
      <div className="flex items-center gap-1.5">
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" className="hidden"/>
          <path d="M12 2c.4 0 .8.1 1.1.2l-1.1 1.1L11 2.2c.3-.1.7-.2 1-.2zm-4.7 1.1c.3.2.6.5.9.8l-1.1 1.1c-.2-.3-.5-.6-.8-.9l1-1zM4.3 6.4c.2.3.4.7.5 1l-1.5 0c-.1-.4-.3-.7-.5-1l1.5 0z" className="hidden" />
          <path d="M2 22h20V2L2 22z" fillOpacity="0.3" />
          <path d="M17 7L2 22h15V7z" />
        </svg>
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" className="hidden"/>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" className="hidden"/>
          <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
        </svg>
        <div className="flex items-center">
          <span className="mr-1">88%</span>
          <div className="w-5 h-2.5 border border-current rounded-[2px] p-[1px] relative">
            <div className="h-full bg-current w-4/5 rounded-[1px]"></div>
            <div className="absolute -right-[3px] top-[2px] w-1 h-1 bg-current rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TRANSLATIONS = {
    en: {
    dashboard: "Dashboard",
    schedule: "Schedule",
    health: "Health",
    sos: "SOS",
    more: "Settings",
    endSession: "End Session?",
    exitSystem: "Are you sure you want to exit the Health Monitoring system?",
    yesTerminate: "Yes, Terminate",
    cancel: "Cancel",
    welcome: "Welcome back",
    regHeader: "New Registry",
    regSub: "Join the Community Health Network",
    loginHeader: "Good Morning",
    loginSub: "Access your Health Profile",
    username: "Username",
    password: "Password",
    fullName: "Full Name",
    email: "Email Address",
    login: "Log In",
    register: "Register Now",
    createAccount: "Create Account",
    backToLogin: "Back to Login",
    haveAccount: "Already have an account?",
    noAccount: "Don't have an account?",
    records: "Medical Records",
    help: "Help & Support",
    emergency: "Emergency",
    confirmTitle: "Awaiting Action",
    backToDashboard: "Go Back Home",
    overview: "Your Health Overview",
    bloodPressure: "Blood Pressure",
    heartRate: "Heart Rate",
    sleep: "Sleep Quality",
    steps: "Daily Steps",
    bpm: "BPM",
    hours: "Hours",
    systolic: "sys",
    diastolic: "dia",
    quickActions: "Quick Actions",
    consultation: "Incoming Consultation",
    vitals: "Input Vitals",
    medRec: "Medical Records",
    emergencySOS: "Emergency SOS",
    recordsText: "Your healthcare journey documented.",
    searchPlaceholder: "Search reports, labs...",
    noResults: "No results found.",
    addRecord: "Log New Health Event",
    save: "Save Changes",
    edit: "Edit Profile",
    nameTooShort: "Name is too short",
    accessibility: "Accessibility",
    largeText: "Large Text Mode",
    highContrast: "High Contrast",
    support: "Contact Support",
    helpCenter: "Community Help Center",
    logout: "Log Out of System",
    preferredDate: "Preferred Date",
    bookNow: "Book Meeting Now",
    cannotPast: "Cannot schedule appointments in the past.",
    notices: "Community Notices",
    vaccine: "Vaccination Drive",
    vaccineInfo: "Free flu shots available this Friday at the Barangay Hall.",
    units: "Response Units",
    personal: "Personal Emergency Contacts",
    firstAid: "First Aid Tips",
    trigger: "Trigger Silent Alarm",
    direct: "Direct Call (911)",
    abort: "ABORT SIGNAL",
    hold: "Hold to Cancel Signal",
    sosInfo: "Quick contact for Barangay Health Units & Ambulance Service.",
  },
  tl: {
    dashboard: "Dashboard",
    schedule: "Talatakdaan",
    health: "Kalusugan",
    sos: "SOS",
    more: "Settings",
    endSession: "Tapusin ang Session?",
    exitSystem: "Sigurado ka bang gusto mong lumabas sa Health Monitoring system?",
    yesTerminate: "Oo, Tapusin",
    cancel: "Kanselahin",
    welcome: "Maligayang pagbabalik",
    regHeader: "Bagong Registry",
    regSub: "Sumali sa Community Health Network",
    loginHeader: "Magandang Umaga",
    loginSub: "I-access ang iyong Health Profile",
    username: "Pangalan ng User",
    password: "Password",
    fullName: "Buong Pangalan",
    email: "Email Address",
    login: "Mag-login",
    register: "Magrehistro Na",
    createAccount: "Gumawa ng Account",
    backToLogin: "Bumalik sa Login",
    haveAccount: "May account na ba?",
    noAccount: "Wala pang account?",
    records: "Mga Medical Record",
    help: "Tulong at Suporta",
    emergency: "Emerhensiya",
    confirmTitle: "Naghihintay ng Aksyon",
    backToDashboard: "Bumalik sa Home",
    overview: "Iyong Health Overview",
    bloodPressure: "Presyon ng Dugo",
    heartRate: "Tibok ng Puso",
    sleep: "Kalidad ng Tulog",
    steps: "Mga Hakbang",
    bpm: "BPM",
    hours: "Oras",
    systolic: "sys",
    diastolic: "dia",
    quickActions: "Mabilisang Aksyon",
    consultation: "Papasok na Konsultasyon",
    vitals: "Ipasok ang Vitals",
    medRec: "Medical Record",
    emergencySOS: "Emergency SOS",
    recordsText: "Dokumentadong paglalakbay sa kalusugan.",
    searchPlaceholder: "Maghanap ng mga report...",
    noResults: "Walang nahanap na resulta.",
    addRecord: "Itala ang Bagong Event",
    save: "I-save ang mga Pagbabago",
    edit: "I-edit ang Profile",
    nameTooShort: "Masyadong maikli ang pangalan",
    accessibility: "Accessibility",
    largeText: "Malaking Tipahi",
    highContrast: "Mataas na Contrast",
    support: "Makipag-ugnayan sa Suporta",
    helpCenter: "Help Center ng Komunidad",
    logout: "Mag-logout sa System",
    preferredDate: "Gustong Petsa",
    bookNow: "Mag-book ng Meeting",
    cannotPast: "Hindi maaaring magtakda ng appointment sa nakaraan.",
    notices: "Paunawa ng Komunidad",
    vaccine: "Bakunahan",
    vaccineInfo: "Libreng bakuna sa trangkaso ngayong Biyernes sa Barangay Hall.",
    units: "Mga Unit ng Responde",
    personal: "Personal na Contact sa Emerhensiya",
    firstAid: "Mga Tip sa First Aid",
    trigger: "I-trigger ang Silent Alarm",
    direct: "Direktang Tawag (911)",
    abort: "ITALA ANG SIGNAL",
    hold: "Pindutin para I-cancel ang Signal",
    sosInfo: "Mabilis na contact para sa Barangay Health Units at Serbisyo ng Ambulansya.",
  }
};

function AppLogo({ className = "", showText = true, size = "large" }: { className?: string, showText?: boolean, size?: "small" | "large" }) {
  const containerSize = size === "small" ? "w-10 h-10" : "w-40 h-40";
  const mb = showText ? "mb-6" : "";
  
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className={`relative ${containerSize} ${mb}`}>
        {/* Main Logo SVG */}
        <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-xl">
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1b4332" />
              <stop offset="50%" stopColor="#2d6a4f" />
              <stop offset="100%" stopColor="#95a472" />
            </linearGradient>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b79d57" />
              <stop offset="100%" stopColor="#d4af37" />
            </linearGradient>
          </defs>

          {/* Background Circle */}
          <circle cx="200" cy="200" r="190" fill="#fdfcf5" stroke="#d6d6c2" strokeWidth="1" />
          
          {/* Outer Vine Ring (Simplified complex path) */}
          <path 
            d="M200 20 A180 180 0 1 1 199.9 20" 
            fill="none" 
            stroke="url(#logoGradient)" 
            strokeWidth="8" 
            strokeLinecap="round"
            className="opacity-90"
          />
          
          {/* Intertwined Vinework (Conceptual) */}
          <path d="M100 200 Q150 50 200 50 Q250 50 300 200 Q250 350 200 350 Q150 350 100 200" fill="none" stroke="url(#logoGradient)" strokeWidth="4" opacity="0.4" />

          {/* "C" Element */}
          <path d="M150 130 A80 80 0 1 0 150 270" fill="none" stroke="url(#logoGradient)" strokeWidth="18" strokeLinecap="round" />
          
          {/* "H" Element / Ladder */}
          <path d="M190 120 L190 280 M240 120 L240 280 M190 200 L240 200" fill="none" stroke="url(#logoGradient)" strokeWidth="18" strokeLinecap="round" />
          
          {/* "M" / Upward Arrow Integrated */}
          <path d="M260 280 L260 130 L290 205 L320 130 L320 280" fill="none" stroke="url(#goldGradient)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M300 140 L340 80 L320 80 M340 80 L340 100" fill="none" stroke="url(#goldGradient)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />

          {/* Heartbeat Line (Visual Center) */}
          <path 
            d="M70 200 L120 200 L140 140 L170 260 L200 180 L230 230 L260 200 L330 200" 
            fill="none" 
            stroke="#a39158" 
            strokeWidth="10" 
            strokeLinejoin="round" 
            strokeLinecap="round"
          />
          
          {/* Medical Plus at Top */}
          <path d="M185 60 H215 M200 45 V75" stroke="#1b4332" strokeWidth="12" strokeLinecap="round" />
          
          {/* Circular accents on heartbeat right */}
          <circle cx="340" cy="200" r="15" stroke="url(#logoGradient)" strokeWidth="6" fill="white" />
          
        </svg>
      </div>
      
      {showText && (
        <div className="text-center mt-4">
          <h1 className="text-6xl font-display font-bold text-[#1b4332] tracking-tighter">CHM</h1>
          <p className="text-[11px] font-sans font-extrabold uppercase tracking-[0.35em] text-[#1a1a14] opacity-40 mt-2 leading-relaxed">
            Community Health <br/> Monitoring
          </p>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<View>('phone-home');
  const [lang, setLang] = useState<'en' | 'tl'>('en'); // Add language state
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLargeText, setIsLargeText] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Appointment Reminder', text: 'Dr. Santos - Tomorrow at 10:00 AM', type: 'reminder', isNew: true },
    { id: 2, title: 'Health Tip', text: 'Drink 8 glasses of water today!', type: 'tip', isNew: false },
  ]);
  const [records, setRecords] = useState(MOCK_RECORDS);
  const [recordsSearchQuery, setRecordsSearchQuery] = useState("");
  const [appointments, setAppointments] = useState([
    { id: 1, doctor: 'Dr. Santos', specialty: 'General Physician', date: '2026-05-20', time: '10:00 AM' }
  ]);
  const [isSignoutModalOpen, setIsSignoutModalOpen] = useState(false);

  // Handle Splash Screen
  useEffect(() => {
    if (view === 'splash') {
      const timer = setTimeout(() => setView('login'), 2500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  // Apply accessibility classes to body
  useEffect(() => {
    document.body.classList.toggle('large-text', isLargeText);
    document.body.classList.toggle('high-contrast', isHighContrast);
  }, [isLargeText, isHighContrast]);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const u = formData.get('username') as string;
    const p = formData.get('password') as string;

    const found = MOCK_USERS.find(matchedUser => matchedUser.user === u && matchedUser.pass === p);
    if (found) {
      setUser(found);
      switchView('dashboard');
    } else {
      setLoginError("Invalid credentials. Please try again.");
    }
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const u = formData.get('username') as string;
    const p = formData.get('password') as string;

    // In a real app, this would be a server call
    const newUser: User = { name, user: u, pass: p, role: 'user' };
    MOCK_USERS.push(newUser);
    setUser(newUser);
    switchView('dashboard');
  };

  const switchView = (newView: View, query: string = "") => {
    setIsLoading(true);
    setTimeout(() => {
      setView(newView);
      setRecordsSearchQuery(query);
      setIsLoading(false);
      setIsSidebarOpen(false);
    }, 400); // Simulate network/threading delay
  };

  const handleLogout = () => {
    setUser(null);
    setView('login');
    setLoginError('');
  };

  return (
    <div className="min-h-screen relative font-sans bg-[#e2e2d8] flex justify-center items-center p-4">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-[420px] aspect-[9/19.5] max-h-[90vh] bg-bg-base relative shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] flex flex-col rounded-[60px] border-[12px] border-[#1a1a14] overflow-hidden">
        <StatusBar />
        <AnimatePresence mode="wait">
          {view === 'phone-home' && (
            <PhoneHome key="phone" onLaunchApp={() => switchView('splash')} />
          )}
          {view === 'splash' && <SplashScreen key="splash" />}
          {view === 'login' && (
            <motion.div 
              key="login" 
              className="flex-1 flex flex-col h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoginScreen 
                onLogin={handleLogin} 
                error={loginError} 
                onGoToRegister={() => setView('register')}
                lang={lang}
              />
            </motion.div>
          )}
          {view === 'register' && (
            <motion.div 
              key="register" 
              className="flex-1 flex flex-col h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <RegisterScreen 
                onRegister={handleRegister} 
                onGoToLogin={() => setView('login')}
                lang={lang}
              />
            </motion.div>
          )}
          {view !== 'splash' && view !== 'login' && view !== 'register' && user && (
            <motion.div 
              key="app" 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col h-full relative"
            >
              <Header 
                user={user} 
                view={view}
                lang={lang}
                onToggleLang={() => setLang(l => l === 'en' ? 'tl' : 'en')}
                onToggleNoti={() => setIsSidebarOpen(true)} 
              />
              
              <Sidebar 
                isOpen={isSidebarOpen} 
                notifications={notifications}
                onClose={() => setIsSidebarOpen(false)} 
                onClearAll={() => setNotifications([])}
              />

              <main className="flex-1 overflow-y-auto p-5 pt-2 pb-32 invisible-scrollbar">
                {isLoading && (
                  <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {view === 'dashboard' && (
                    <motion.div 
                      key="dash"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                    >
                      <Dashboard 
                        user={user} 
                        lang={lang}
                        appointments={appointments} 
                        onAction={switchView} 
                      />
                    </motion.div>
                  )}
                  {view === 'appointments' && (
                    <motion.div 
                      key="appts"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                    >
                      <AppointmentsView 
                        lang={lang}
                        onConfirm={(appt: any) => {
                          const newAppt = {
                            id: Date.now(),
                            ...appt,
                            time: '09:00 AM' // Default for shim
                          };
                          setAppointments([...appointments, newAppt]);
                          setNotifications([{
                            id: Date.now(),
                            title: lang === 'en' ? 'Booking Confirmed' : 'Booking Nakumpirma',
                            text: lang === 'en' ? `Schedule with ${appt.doctor} set on ${appt.date}.` : `Appointment kay ${appt.doctor} sa ${appt.date}.`,
                            type: 'reminder',
                            isNew: true
                          }, ...notifications]);
                          setShowConfirm(true);
                        }} 
                      />
                    </motion.div>
                  )}
                  {view === 'health' && (
                    <motion.div 
                      key="health"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <HealthView lang={lang} />
                    </motion.div>
                  )}
                  {view === 'settings' && (
                    <motion.div 
                      key="settings"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <SettingsView 
                        user={user}
                        lang={lang}
                        isLargeText={isLargeText}
                        isHighContrast={isHighContrast}
                        onToggleLargeText={() => setIsLargeText(!isLargeText)}
                        onToggleContrast={() => setIsHighContrast(!isHighContrast)}
                        onUpdateProfile={(newName: string) => {
                          if (user) {
                            setUser({ ...user, name: newName });
                            setNotifications([{
                              id: Date.now(),
                              title: lang === 'en' ? 'Profile Updated' : 'Profile nai-update',
                              text: lang === 'en' ? 'Your account information has been successfully changed.' : 'Tagumpay na nabago ang impormasyon ng iyong account.',
                              type: 'system',
                              isNew: true
                            }, ...notifications]);
                          }
                        }}
                        onLogout={() => setIsSignoutModalOpen(true)}
                        onOpenHelp={() => switchView('help')}
                      />
                    </motion.div>
                  )}
                  {view === 'emergency' && (
                    <motion.div 
                      key="emergency"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                    >
                      <EmergencyView lang={lang} />
                    </motion.div>
                  )}
                  {view === 'records' && (
                    <motion.div 
                      key="records"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <RecordsView 
                        records={records}
                        lang={lang}
                        initialSearchQuery={recordsSearchQuery}
                        onAdd={(rec: any) => {
                          setRecords([rec, ...records]);
                          setNotifications([{
                            id: Date.now(),
                            title: lang === 'en' ? 'Record Updated' : 'Record nai-update',
                            text: lang === 'en' ? `Added new ${rec.type} log to your history.` : `Nagdagdag ng bagong ${rec.type} log sa kasaysayan.`,
                            type: 'system',
                            isNew: true
                          }, ...notifications]);
                        }}
                      />
                    </motion.div>
                  )}
                  {view === 'help' && (
                    <motion.div 
                      key="help"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <HelpView lang={lang} onBack={() => switchView('settings')} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </main>

              <BottomNav lang={lang} activeView={view} onViewChange={switchView} />
            </motion.div>
          )}
        </AnimatePresence>

        <ConfirmModal 
          isOpen={showConfirm} 
          lang={lang}
          onClose={() => {
            setShowConfirm(false);
            switchView('dashboard');
          }} 
        />

        <SignOutModal 
          isOpen={isSignoutModalOpen}
          lang={lang}
          onClose={() => setIsSignoutModalOpen(false)}
          onConfirm={handleLogout}
        />
      </div>
    </div>
  );
}

// --- Components ---

function SplashScreen() {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-bg-base z-[1000] flex items-center justify-center text-center p-8"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <AppLogo />
        <div className="mt-16">
          <Loader2 className="w-5 h-5 text-primary animate-spin mx-auto opacity-30" />
        </div>
      </motion.div>
    </motion.div>
  );
}

function LoginScreen({ onLogin, error, onGoToRegister, lang }: { onLogin: (e: React.FormEvent<HTMLFormElement>) => void, error: string, onGoToRegister: () => void, lang: 'en' | 'tl' }) {
  const [showPassword, setShowPassword] = useState(false);
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col p-6 h-full"
    >
      <div className="flex-1 bg-white/70 backdrop-blur-md p-8 rounded-[50px] shadow-sm border border-border-base relative flex flex-col items-center">
        <AppLogo className="scale-[0.6] -my-6" showText={false} />
        
        <h2 className="text-4xl font-display font-bold italic text-[#1a1a14] mb-1 tracking-tight text-center">{t('loginHeader')}</h2>
        <p className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#1a1a14] mb-10 text-center">{t('loginSub')}</p>

        <form onSubmit={onLogin} className="w-full space-y-6">
          <div>
            <label className="block text-[10px] font-sans font-bold uppercase tracking-widest text-[#1a1a14] mb-2.5 ml-1">{t('username')}</label>
            <input 
              name="username"
              type="text" 
              required 
              placeholder={t('username')}
              className="w-full px-6 py-4 bg-white/30 border border-border-base rounded-full focus:ring-2 focus:ring-primary/10 transition-all outline-hidden font-sans text-sm text-[#1a1a14]"
              inputMode="text"
            />
          </div>
          <div>
            <label className="block text-[10px] font-sans font-bold uppercase tracking-widest text-[#1a1a14] mb-2.5 ml-1">{t('password')}</label>
            <div className="relative">
              <input 
                name="password"
                type={showPassword ? "text" : "password"} 
                required 
                placeholder={t('password')}
                className="w-full px-6 py-4 bg-white/30 border border-border-base rounded-full focus:ring-2 focus:ring-primary/10 transition-all outline-hidden font-sans text-sm text-[#1a1a14] pr-14"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[#1a1a14]/40 hover:text-[#1a1a14] transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          
          {error && (
            <p className="text-danger text-[10px] font-bold uppercase tracking-wider text-center">{error}</p>
          )}

          <button 
            type="submit" 
            className="w-full py-5 bg-primary text-white rounded-full font-sans font-bold uppercase tracking-[0.15em] text-xs shadow-xl shadow-primary/30 hover:bg-primary/95 transition-all active:scale-95 mt-4"
          >
            {t('login')}
          </button>
        </form>
        
        <div className="mt-auto pt-6 flex flex-col items-center gap-1.5">
          <button className="text-[11px] font-sans font-medium text-[#1a1a14]/60 underline decoration-border-base underline-offset-2">{lang === 'en' ? 'Forgot Password?' : 'Nakalimutan ang Password?'}</button>
          <p className="text-[11px] font-sans text-[#1a1a14]/60">{t('noAccount')} <button onClick={onGoToRegister} className="font-bold text-[#1a1a14]">{t('register')}</button></p>
        </div>
      </div>
    </motion.div>
  );
}

function PhoneHome({ onLaunchApp }: { onLaunchApp: () => void, key?: React.Key }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-[#0f172a] z-[2000] flex flex-col items-center pt-16 px-8 select-none"
    >
      {/* Dynamic Wallpaper Context */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 bg-primary/30 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-success/30 rounded-full blur-[80px]"></div>
      </div>

      <div className="grid grid-cols-4 gap-6 w-full relative z-10">
        {/* Mock App Icons */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center p-3 backdrop-blur-md">
            <div className="w-full h-full bg-blue-500 rounded-lg"></div>
          </div>
          <span className="text-[9px] text-white/60 font-medium">Mail</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center p-3 backdrop-blur-md">
             <div className="w-full h-full bg-slate-500 rounded-lg"></div>
          </div>
          <span className="text-[9px] text-white/60 font-medium">Maps</span>
        </div>
        
        {/* THE APP ICON */}
        <button 
          onClick={onLaunchApp}
          className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform group"
        >
          <div className="w-14 h-14 bg-[#fdfcf5] rounded-2xl flex items-center justify-center p-1 shadow-lg ring-2 ring-white/20 group-hover:ring-primary/50">
            <AppLogo size="small" showText={false} className="scale-[0.8]" />
          </div>
          <span className="text-[9px] text-white font-bold tracking-tight">CHM</span>
        </button>

        <div className="flex flex-col items-center gap-1.5">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center p-3 backdrop-blur-md">
             <div className="w-full h-full bg-green-500 rounded-lg"></div>
          </div>
          <span className="text-[9px] text-white/60 font-medium">Photos</span>
        </div>
      </div>

      {/* Dock Area */}
      <div className="mt-auto mb-10 w-full bg-white/10 backdrop-blur-xl p-4 rounded-[32px] flex justify-between px-6 border border-white/5">
        <div className="w-12 h-12 bg-green-400 rounded-2xl"></div>
        <div className="w-12 h-12 bg-blue-400 rounded-2xl"></div>
        <div className="w-12 h-12 bg-amber-400 rounded-2xl"></div>
        <div className="w-12 h-12 bg-slate-300 rounded-2xl"></div>
      </div>

      <div className="mb-4">
        <div className="w-32 h-1 bg-white/20 rounded-full"></div>
      </div>
    </motion.div>
  );
}

function RegisterScreen({ onRegister, onGoToLogin, lang }: { onRegister: (e: React.FormEvent<HTMLFormElement>) => void, onGoToLogin: () => void, lang: 'en' | 'tl' }) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const username = fd.get('username') as string;
    const password = fd.get('password') as string;

    if (username.length < 4) {
      setError(lang === 'en' ? "Username must be at least 4 characters." : "Ang username ay dapat hindi bababa sa 4 na karakter.");
      return;
    }
    if (password.length < 6) {
      setError(lang === 'en' ? "Password must be at least 6 characters." : "Ang password ay dapat hindi bababa sa 6 na karakter.");
      return;
    }

    onRegister(e);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col p-6 h-full overflow-y-auto invisible-scrollbar"
    >
      <div className="bg-white/70 backdrop-blur-md p-8 rounded-[50px] shadow-sm border border-border-base flex flex-col items-center">
        <AppLogo className="scale-[0.5] -my-10" showText={false} />
        
        <h2 className="text-4xl font-display font-bold italic text-[#1a1a14] mb-1 tracking-tight text-center">{t('regHeader')}</h2>
        <p className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#1a1a14] mb-8 text-center">{t('regSub')}</p>

        <form onSubmit={handleSubmit} className="w-full space-y-5">
          <div>
            <label className="block text-[10px] font-sans font-bold uppercase tracking-widest text-[#1a1a14] mb-2.5 ml-1">{t('fullName')}</label>
            <input 
              name="name"
              type="text" 
              required 
              placeholder={t('fullName')}
              className="w-full px-6 py-4 bg-white/30 border border-border-base rounded-full focus:ring-2 focus:ring-primary/10 outline-hidden font-sans text-sm text-[#1a1a14]"
              inputMode="text"
            />
          </div>
          <div>
            <label className="block text-[10px] font-sans font-bold uppercase tracking-widest text-[#1a1a14] mb-2.5 ml-1">{t('username')}</label>
            <input 
              name="username"
              type="text" 
              required 
              placeholder={t('username')}
              className="w-full px-6 py-4 bg-white/30 border border-border-base rounded-full focus:ring-2 focus:ring-primary/10 outline-hidden font-sans text-sm text-[#1a1a14]"
              inputMode="text"
            />
          </div>
          <div>
            <label className="block text-[10px] font-sans font-bold uppercase tracking-widest text-[#1a1a14] mb-2.5 ml-1">{t('password')}</label>
            <div className="relative">
              <input 
                name="password"
                type={showPassword ? "text" : "password"} 
                required 
                placeholder={t('password')}
                className="w-full px-6 py-4 bg-white/30 border border-border-base rounded-full focus:ring-2 focus:ring-primary/10 outline-hidden font-sans text-sm text-[#1a1a14] pr-14"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[#1a1a14]/40 hover:text-[#1a1a14] transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-4 py-3 bg-danger/10 border border-danger/20 rounded-2xl flex items-center gap-3 text-danger text-[10px] font-bold uppercase tracking-wider"
            >
              <AlertCircle size={14} />
              {error}
            </motion.div>
          )}
          
          <div className="flex items-start gap-3 px-2">
            <input type="checkbox" required className="mt-1 accent-primary" id="terms" />
            <label htmlFor="terms" className="text-[10px] font-sans text-[#1a1a14]/60 leading-normal">
              I agree to the Community Health Privacy Protocol and data sharing regulations.
            </label>
          </div>

          <button 
            type="submit" 
            className="w-full py-5 bg-primary text-white rounded-full font-sans font-bold uppercase tracking-[0.15em] text-xs shadow-xl shadow-primary/30 hover:bg-primary/95 transition-all active:scale-95 mt-4"
          >
            Create Profile
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border-base w-full flex flex-col items-center gap-1.5">
          <p className="text-[11px] font-sans text-[#1a1a14]/60">Already Registered? <button onClick={onGoToLogin} className="font-bold text-[#1a1a14]">Login Here</button></p>
        </div>
      </div>
    </motion.div>
  );
}

const VIEW_TITLES: Record<string, { title: string, subtitle: string }> = {
  dashboard: { title: "Dashboard", subtitle: "Natural Health Monitoring" },
  appointments: { title: "Schedule", subtitle: "Medical Consultation" },
  emergency: { title: "Emergency", subtitle: "SOS Response Hub" },
  settings: { title: "More", subtitle: "Profile & Accessibility" },
  records: { title: "Records", subtitle: "Health History & Logs" },
};

function Header({ user, view, lang, onToggleLang, onToggleNoti }: { user: User, view: View, lang: 'en' | 'tl', onToggleLang: () => void, onToggleNoti: () => void }) {
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;
  
  const currentTitle = {
    dashboard: { title: t('dashboard'), subtitle: "Systems Active" },
    health: { title: t('health'), subtitle: "Vitals Tracking" },
    appointments: { title: t('schedule'), subtitle: "Medical Consultation" },
    records: { title: t('records'), subtitle: "Health History" },
    emergency: { title: t('sos'), subtitle: "Critical Response" },
    settings: { title: t('more'), subtitle: "Account Control" },
    help: { title: t('help'), subtitle: "Support Center" }
  }[view] || { title: t('dashboard'), subtitle: "Systems Active" };

  return (
    <header className="px-6 py-2 flex justify-between items-center bg-transparent shrink-0">
      <div className="flex items-center gap-3">
        <AppLogo size="small" showText={false} />
        <div>
          <h1 className="text-base font-display font-bold italic text-[#1a1a14] tracking-tight">{currentTitle.title}</h1>
          <p className="text-[7px] font-sans font-bold uppercase tracking-widest opacity-40 -mt-1">{currentTitle.subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button 
          onClick={onToggleLang}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white/50 border border-border-base rounded-full hover:bg-white transition-all shadow-sm group"
        >
          <Languages className="w-3.5 h-3.5 text-primary group-hover:rotate-12 transition-transform" />
          <span className="text-[9px] font-sans font-extrabold uppercase tracking-widest text-[#1a1a14]">
            {lang === 'en' ? 'EN' : 'TL'}
          </span>
        </button>
        <button 
          onClick={onToggleNoti}
          className="relative p-2 bg-white/50 border border-border-base rounded-full hover:bg-white transition-all shadow-sm group"
        >
          <Bell className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
          <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-danger border-2 border-white rounded-full"></span>
        </button>
      </div>
    </header>
  );
}

function Sidebar({ isOpen, notifications, onClose, onClearAll }: { 
  isOpen: boolean, 
  notifications: any[], 
  onClose: () => void,
  onClearAll: () => void
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm z-50 transition-opacity"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 bottom-0 w-4/5 bg-white z-[60] shadow-2xl p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-8 shrink-0">
              <div>
                <h3 className="text-xl font-display font-bold text-[#1a1a14]">Inbox</h3>
                <p className="text-[10px] font-sans font-bold uppercase tracking-widest opacity-40">System Notifications</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-[#1a1a14]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4 invisible-scrollbar">
              {notifications.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 select-none">
                  <Bell className="w-12 h-12 mb-4" />
                  <p className="font-sans font-bold text-[10px] uppercase tracking-widest">No new updates</p>
                </div>
              ) : (
                notifications.map((noti) => (
                  <div 
                    key={noti.id} 
                    className={`p-5 rounded-[24px] border border-border-base transition-all hover:bg-bg-base relative ${
                      noti.isNew ? 'bg-primary/5 border-primary/20' : 'bg-white'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                       <p className={`text-[10px] font-sans font-bold uppercase tracking-widest ${noti.isNew ? 'text-primary' : 'opacity-40'}`}>
                        {noti.type}
                      </p>
                      {noti.isNew && <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>}
                    </div>
                    <p className="font-sans font-bold text-sm text-[#1a1a14] mb-1">{noti.title}</p>
                    <p className="text-xs font-display italic opacity-70 leading-relaxed">{noti.text}</p>
                  </div>
                ))
              )}
            </div>

            <button 
              onClick={onClearAll}
              className="mt-6 w-full py-4 bg-bg-base text-[#1a1a14] rounded-full font-sans font-bold uppercase tracking-widest text-[10px] hover:bg-border-base transition-all active:scale-95 shrink-0"
            >
              Clear All Notices
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Dashboard({ user, appointments, onAction, lang }: { user: User | null, appointments: any[], onAction: (v: View, q?: string) => void, lang: 'en' | 'tl' }) {
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;
  const [stats, setStats] = useState<HealthStats>({
    heartRate: 72,
    steps: 4520,
    bloodSugar: 95
  });
  
  const nextAppt = appointments[appointments.length - 1];
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const NAVIGATION_SUGGESTIONS = [
    { label: 'Health Records', view: 'records', keywords: ['blood', 'sugar', 'heart', 'history', 'logs', 'reports'] },
    { label: 'Book Appointment', view: 'appointments', keywords: ['doctor', 'booking', 'checkup', 'consultation', 'schedule'] },
    { label: 'Emergency SOS', view: 'emergency', keywords: ['sos', 'ambulance', 'rescue', 'hospital', 'help', 'danger'] },
    { label: 'App Settings', view: 'settings', keywords: ['text', 'contrast', 'profile', 'logout', 'accessibility'] },
    { label: 'Help & FAQs', view: 'help', keywords: ['info', 'guide', 'contact', 'faq', 'support'] },
  ];

  // Dynamically add record-based suggestions
  const dynamicSuggestions = searchQuery.length > 1 ? [
    { label: `Search Records for "${searchQuery}"`, view: 'records', query: searchQuery, keywords: [] },
  ] : [];

  const suggestedNavs = [...NAVIGATION_SUGGESTIONS.filter(item => 
    item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()))
  ), ...dynamicSuggestions].slice(0, 4);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        heartRate: prev.heartRate + (Math.random() > 0.5 ? 1 : -1),
        bloodSugar: prev.bloodSugar + (Math.random() > 0.8 ? 1 : Math.random() < 0.2 ? -1 : 0)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex items-end justify-between">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.35em] font-bold opacity-60 mb-1.5 text-[#1a1a14]">{t('welcome')}</p>
          <h2 className="text-3xl font-display font-bold italic leading-tight text-[#1a1a14]">{lang === 'en' ? 'Feeling better today,' : 'Mas mabuti na ba ang iyong pakiramdam,'} <br/><span className="text-primary italic">{user?.name?.split(' ')[0]}?</span></h2>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-primary/40 group-focus-within:text-primary transition-colors">
          <Search className="w-4 h-4" />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
          placeholder={t('searchPlaceholder')}
          className="w-full bg-white border border-border-base rounded-full py-4 pl-12 pr-6 font-sans text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-hidden"
          inputMode="search"
        />

        <AnimatePresence>
          {isSearchFocused && searchQuery.length > 0 && suggestedNavs.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute left-0 right-0 top-full mt-2 bg-white/95 backdrop-blur-md rounded-[24px] border border-border-base shadow-2xl p-2 z-50 overflow-hidden"
            >
              <p className="text-[9px] font-sans font-bold uppercase tracking-widest opacity-40 px-4 py-2">{t('quickActions')}</p>
              {suggestedNavs.map((nav, i) => (
                <button 
                  key={i}
                  onClick={() => onAction(nav.view as View, (nav as any).query)}
                  className="w-full p-4 flex items-center justify-between hover:bg-bg-base rounded-[20px] transition-colors group text-left"
                >
                  <span className="font-sans font-bold text-sm text-[#1a1a14]">{nav.label}</span>
                  <ChevronRight className="w-4 h-4 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={<HeartPulse className="w-5 h-5" />} label="Heart" value={stats.heartRate} unit="bpm" />
        <StatCard icon={<Footprints className="w-5 h-5" />} label="Steps" value={stats.steps.toLocaleString()} unit="pts" />
        <StatCard icon={<Droplet className="w-5 h-5" />} label="Sugar" value={stats.bloodSugar} unit="mg/dL" />
      </div>

      <AnimatePresence>
        {nextAppt && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-primary text-white p-8 rounded-[40px] shadow-2xl shadow-primary/30 relative overflow-hidden"
          >
            <div className="relative z-10">
              <p className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] opacity-60 mb-3">{t('consultation')}</p>
              <h3 className="text-2xl font-display font-bold italic mb-6">{lang === 'en' ? 'With' : 'Kasama si'} {nextAppt.doctor}</h3>
              <div className="flex flex-wrap gap-3">
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[11px] font-sans font-bold border border-white/20 uppercase tracking-widest">{nextAppt.specialty}</div>
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[11px] font-sans font-bold border border-white/20 uppercase tracking-widest">{nextAppt.date}, {nextAppt.time}</div>
              </div>
            </div>
            <button 
              onClick={() => onAction('appointments')}
              className="absolute right-6 bottom-6 w-16 h-16 bg-white text-primary rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform z-20"
            >
              <CalendarCheck className="w-7 h-7" />
            </button>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full border border-white/10"></div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white/40 backdrop-blur-md rounded-[40px] p-8 border border-border-base shadow-sm">
        <h3 className="font-sans font-bold text-[10px] uppercase tracking-[0.3em] opacity-70 mb-6 text-[#1a1a14]">{t('notices')}</h3>
        <div className="space-y-6">
          <div className="flex gap-5 group">
            <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0"></div>
            <div>
              <p className="text-sm font-sans font-bold text-[#1a1a14]">{t('vaccine')}</p>
              <p className="text-xs font-display italic opacity-90 leading-relaxed">{t('vaccineInfo')}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ icon, label, value, unit }: { icon: React.ReactNode, label: string, value: string | number, unit: string }) {
  return (
    <div className="bg-white rounded-[28px] p-4 flex flex-col items-center justify-center min-w-0 shadow-sm border border-border-base aspect-square">
      <div className="p-2 mb-2 bg-primary/5 rounded-xl text-primary">
        {icon}
      </div>
      <div className="flex flex-col items-center">
        <div className="flex items-baseline gap-0.5">
          <span className="text-lg font-display font-bold text-[#1a1a14]">{value}</span>
          <span className="text-[7px] font-sans opacity-40 uppercase font-bold">{unit}</span>
        </div>
        <span className="text-[8px] font-sans font-bold uppercase tracking-widest opacity-40 text-center">{label}</span>
      </div>
    </div>
  );
}

function AppointmentsView({ onConfirm, lang }: { onConfirm: (appt: any) => void, lang: 'en' | 'tl' }) {
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;
  const [isBooking, setIsBooking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const dateStr = fd.get('date') as string;
    const selectedDate = new Date(dateStr);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    if (selectedDate < currentDate) {
      setError("Cannot schedule appointments in the past.");
      return;
    }

    setIsBooking(true);
    
    const data = {
      doctor: (fd.get('specialty') as string).split(' (')[0],
      specialty: (fd.get('specialty') as string).split('(')[1]?.replace(')', '') || 'Specialist',
      date: dateStr
    };

    setTimeout(() => {
      setIsBooking(false);
      onConfirm(data);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-10"
    >
      <div>
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold opacity-60 mb-2 text-[#1a1a14]">Medical Portal</p>
        <h2 className="text-4xl font-display font-bold italic text-[#1a1a14]">Schedule <br/>Consultation</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-10 rounded-[50px] shadow-sm border border-border-base space-y-8">
          <div className="relative">
            <label className="block text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#1a1a14] opacity-70 mb-3 ml-1">Select Specialty</label>
            <select name="specialty" className="w-full px-6 py-4 bg-white/40 border border-border-base rounded-[24px] focus:ring-2 focus:ring-primary/10 appearance-none outline-hidden font-sans text-sm text-[#1a1a14]">
              <option>Dr. Santos (General Physician)</option>
              <option>Dr. Reyes (Cardiologist)</option>
              <option>Dr. Lim (Pediatrician)</option>
            </select>
            <div className="absolute right-6 top-12 pointer-events-none opacity-40">
              <ChevronRight className="w-4 h-4 rotate-90" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#1a1a14] opacity-70 mb-3 ml-1">Preferred Date</label>
            <input 
              name="date"
              type="date" 
              required 
              min={today}
              className="w-full px-6 py-4 bg-white/40 border border-border-base rounded-[24px] focus:ring-2 focus:ring-primary/10 outline-hidden font-sans text-sm text-[#1a1a14]"
            />
          </div>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-6 py-4 bg-danger/5 border border-danger/20 rounded-[24px] text-danger text-[11px] font-sans font-bold uppercase tracking-widest"
          >
            <AlertCircle size={14} />
            {error}
          </motion.div>
        )}

        <button 
          disabled={isBooking}
          className="w-full py-6 bg-primary text-white rounded-[30px] font-sans font-bold uppercase tracking-[0.2em] text-xs shadow-2xl shadow-primary/40 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-3"
        >
          {isBooking ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing Request...
            </>
          ) : 'Request Booking'}
        </button>
      </form>
    </motion.div>
  );
}

function SignOutModal({ isOpen, onClose, onConfirm, lang }: { isOpen: boolean, onClose: () => void, onConfirm: () => void, lang: 'en' | 'tl' }) {
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;
  
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="absolute inset-0 z-[3000] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-[85%] max-w-[320px] bg-white rounded-[40px] p-8 text-center shadow-2xl border border-border-base"
          >
            <div className="w-16 h-16 bg-danger/10 rounded-full flex items-center justify-center mx-auto mb-6 text-danger">
              <LogOut className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-display font-bold italic mb-3 text-[#1a1a14]">{t('endSession')}</h3>
            <p className="text-[11px] font-sans font-bold uppercase tracking-widest opacity-40 mb-10 max-w-[200px] mx-auto italic">{t('exitSystem')}</p>
            
            <div className="space-y-3">
              <button 
                onClick={onConfirm}
                className="w-full py-5 bg-danger text-white rounded-[24px] font-sans font-bold uppercase tracking-widest text-[10px] shadow-xl shadow-danger/20 active:scale-95 transition-all"
              >
                {t('yesTerminate')}
              </button>
              <button 
                onClick={onClose}
                className="w-full py-4 bg-bg-base text-[#1a1a14] rounded-[24px] font-sans font-bold uppercase tracking-widest text-[10px] hover:bg-border-base transition-all"
              >
                {t('cancel')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function HelpView({ onBack, lang }: { onBack: () => void, lang: 'en' | 'tl' }) {
  const faqs = [
    { q: "How do I book an appointment?", a: "Navigate to the 'Sched' tab, select a practitioner and date, then tap 'Request Booking'." },
    { q: "What is the SOS button for?", a: "The SOS button triggers a loud or silent alarm to notify Barangay health units and nearby medical responders." },
    { q: "Can I delete health records?", a: "Records are permanent health history, but you can request corrections through the Barangay Health Desk." },
    { q: "Is my data private?", a: "All health data is encrypted and only accessible by authorized community practitioners." }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm border border-border-base active:scale-90 transition-all">
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold opacity-60 mb-1 text-[#1a1a14]">Support Center</p>
          <h2 className="text-2xl font-display font-bold italic text-[#1a1a14]">Help & Guides</h2>
        </div>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <details key={i} className="group bg-white rounded-[24px] border border-border-base p-6 shadow-xs">
            <summary className="list-none flex justify-between items-center cursor-pointer font-sans font-bold text-sm text-[#1a1a14]">
              {faq.q}
              <ChevronRight className="w-4 h-4 group-open:rotate-90 transition-transform" />
            </summary>
            <p className="mt-4 text-xs font-display italic opacity-70 leading-relaxed border-t border-border-base pt-4">
              {faq.a}
            </p>
          </details>
        ))}
      </div>

      <div className="bg-primary text-white p-8 rounded-[40px] text-center shadow-xl shadow-primary/20">
        <h4 className="font-sans font-bold uppercase tracking-widest text-[10px] mb-4">Still Need Help?</h4>
        <p className="text-xs font-display italic opacity-80 mb-6">Our community support team is available 24/7 for technical assistance.</p>
        <button className="w-full py-4 bg-white text-primary rounded-full font-sans font-bold uppercase tracking-widest text-[10px]">Contact Tech Desk</button>
      </div>
    </div>
  );
}

function SettingsView(props: { 
  user: User | null, 
  lang: 'en' | 'tl',
  isLargeText: boolean, 
  isHighContrast: boolean, 
  onToggleLargeText: () => void, 
  onToggleContrast: () => void,
  onUpdateProfile: (newName: string) => void,
  onLogout: () => void,
  onOpenHelp: () => void
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(props.user?.name || "");
  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    if (tempName.trim().length < 2) {
      setError("Name is too short");
      return;
    }
    setError(null);
    props.onUpdateProfile(tempName);
    setIsEditing(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-10"
    >
      <div className="flex justify-between items-end">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold opacity-60 mb-2 text-[#1a1a14]">User Identity</p>
          <h2 className="text-4xl font-display font-bold italic text-[#1a1a14]">Profile <br/>& Access</h2>
        </div>
        <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary border border-primary/20">
          <UserIcon className="w-8 h-8" />
        </div>
      </div>
      
      <div className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-border-base">
        {/* Profile Card */}
        <div className="p-8 border-b border-border-base bg-[#fdfcf5]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.3em]">Resident Info</h3>
            <button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="text-[10px] font-sans font-bold text-primary uppercase tracking-widest underline decoration-primary/30"
            >
              {isEditing ? 'Save' : 'Edit'}
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-[9px] font-sans font-bold opacity-40 uppercase mb-1">Full Name</p>
              {isEditing ? (
                <div className="space-y-2">
                  <input 
                    value={tempName} 
                    onChange={(e) => setTempName(e.target.value)}
                    className="w-full bg-white border border-border-base rounded-xl px-4 py-2 text-sm font-bold text-[#1a1a14] outline-primary" 
                  />
                  {error && (
                    <p className="text-[9px] text-danger font-bold uppercase tracking-widest flex items-center gap-1">
                      <AlertCircle size={10} />
                      {error}
                    </p>
                  )}
                </div>
              ) : (
                <p className="font-sans font-bold text-[#1a1a14]">{props.user?.name}</p>
              )}
            </div>
            <div>
              <p className="text-[9px] font-sans font-bold opacity-40 uppercase mb-1">Registration ID</p>
              <p className="font-mono text-xs opacity-60">REG-2026-CH-0042</p>
            </div>
          </div>
        </div>

        <div className="p-8 border-b border-border-base">
          <h3 className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.3em] mb-8">Access Controls</h3>
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-sans font-bold text-sm text-[#1a1a14]">Elderly Mode</p>
                <p className="text-[10px] font-sans font-semibold opacity-70 uppercase tracking-tight">Optimized for visibility</p>
              </div>
              <Toggle checked={props.isLargeText} onChange={props.onToggleLargeText} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-sans font-bold text-sm text-[#1a1a14]">High Contrast</p>
                <p className="text-[10px] font-sans font-semibold opacity-70 uppercase tracking-tight">Maximized legibility</p>
              </div>
              <Toggle checked={props.isHighContrast} onChange={props.onToggleContrast} />
            </div>
          </div>
        </div>

        <div className="p-8 border-b border-border-base">
          <h3 className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.3em] mb-6">Support</h3>
          <button 
            onClick={props.onOpenHelp}
            className="w-full flex items-center justify-between p-5 bg-bg-base border border-border-base rounded-[24px] group hover:bg-white transition-all active:scale-95"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Info className="w-5 h-5" />
              </div>
              <span className="font-sans font-bold text-sm text-[#1a1a14]">Help Center</span>
            </div>
            <ChevronRight className="w-4 h-4 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        <div className="p-8 bg-danger/5">
          <button 
            onClick={props.onLogout}
            className="w-full py-5 flex items-center justify-center gap-3 bg-white text-danger rounded-[24px] font-sans font-bold uppercase tracking-widest text-[10px] border border-danger/20 shadow-sm hover:bg-danger/5 transition-all active:scale-95"
          >
            <LogOut className="w-4 h-4" />
            Terminate Session
          </button>
        </div>
      </div>

      <div className="bg-[#e9e9e1] p-8 rounded-[40px] border border-border-base flex items-center gap-6">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-sm">
           <Scale className="w-6 h-6" />
        </div>
        <div>
          <p className="text-[10px] font-sans font-bold uppercase tracking-widest opacity-60 mb-1">System Version</p>
          <p className="text-xs font-display italic text-[#1a1a14]">v2.6.4 Stable • Barangay Cloud</p>
        </div>
      </div>
    </motion.div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean, onChange: () => void }) {
  return (
    <button 
      onClick={onChange}
      className={`w-14 h-8 rounded-full transition-colors relative ${checked ? 'bg-primary' : 'bg-slate-200'}`}
    >
      <motion.div 
        animate={{ x: checked ? 24 : 4 }}
        className="w-6 h-6 bg-white rounded-full shadow-sm absolute top-1"
      />
    </button>
  );
}

function RecordsView({ records, initialSearchQuery = "", onAdd, lang }: { records: any[], initialSearchQuery?: string, onAdd: (r: any) => void, lang: 'en' | 'tl' }) {
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;
  const [showAdd, setShowAdd] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  const QUICK_FILTERS = ["Check-up", "Lab Test", "Santos", "Sugar"];

  const filteredRecords = records.filter(record => 
    record.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.result.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.doctor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 text-[#1a1a14]">
      <div className="flex justify-between items-end">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold opacity-60 mb-2">{t('records')}</p>
          <h2 className="text-4xl font-display font-bold italic">{lang === 'en' ? 'Health' : 'Kalusugan'} <br/>{lang === 'en' ? 'Monitoring Logs' : 'Mga Record ng Monitor'}</h2>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-95 transition-all focus:ring-4 focus:ring-primary/20 outline-hidden"
        >
          <ClipboardList className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-primary/40 group-focus-within:text-primary transition-colors">
            <Search className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full bg-white border border-border-base rounded-[24px] py-4 pl-12 pr-6 font-sans text-sm focus:ring-2 focus:ring-primary/10 transition-all outline-hidden text-[#1a1a14]"
            inputMode="search"
          />
        </div>
        
        <div className="flex flex-wrap gap-2 px-1">
          {QUICK_FILTERS.map(filter => (
            <button 
              key={filter}
              onClick={() => setSearchQuery(filter === searchQuery ? "" : filter)}
              className={`px-3 py-1.5 rounded-full text-[9px] font-sans font-bold uppercase tracking-widest transition-all ${
                searchQuery === filter 
                  ? 'bg-primary text-white shadow-md scale-105' 
                  : 'bg-white border border-border-base text-primary/60 hover:border-primary/30'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="p-8 bg-white rounded-[40px] border border-border-base shadow-xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display font-bold text-lg italic text-[#1a1a14]">{t('addRecord')}</h3>
              <button onClick={() => setShowAdd(false)} className="p-2 opacity-30 hover:opacity-100 transition-opacity"><X className="w-5 h-5"/></button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              onAdd({
                date: new Date().toISOString().split('T')[0],
                type: d.get('type'),
                result: d.get('val'),
                doctor: lang === 'en' ? 'Self Logged' : 'Sariling Itala'
              });
              setShowAdd(false);
            }} className="space-y-4">
              <input name="type" placeholder={lang === 'en' ? "Type (e.g. Blood Sugar)" : "Type (hal. Blood Sugar)"} required className="w-full px-6 py-4 bg-bg-base border border-border-base rounded-[20px] outline-hidden text-sm" inputMode="text" />
              <input name="val" placeholder={lang === 'en' ? "Result/Value" : "Resultado/Halaga"} required className="w-full px-6 py-4 bg-bg-base border border-border-base rounded-[20px] outline-hidden text-sm" inputMode="decimal" />
              <button type="submit" className="w-full py-4 bg-primary text-white rounded-full font-sans font-bold uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20">{t('save')}</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white/50 backdrop-blur-md rounded-[40px] p-2 border border-border-base shadow-sm">
        {filteredRecords.length === 0 ? (
           <div className="p-10 text-center opacity-30">
             <History className="w-12 h-12 mx-auto mb-4" />
             <p className="font-sans font-bold text-[10px] uppercase tracking-widest">No matching records</p>
           </div>
        ) : (
          filteredRecords.map((record, idx) => (
            <div 
              key={idx} 
              className={`p-6 flex items-start gap-4 transition-all hover:bg-white/50 rounded-[32px] ${idx !== records.length - 1 ? 'mb-2' : ''}`}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0 transition-colors">
                {record.type === 'Check-up' ? <Stethoscope className="w-6 h-6" /> : 
                 record.type === 'Lab Test' || record.type?.toLowerCase().includes('blood') ? <Droplet className="w-6 h-6" /> : 
                 <ClipboardList className="w-6 h-6" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <p className="text-[10px] font-sans font-bold uppercase tracking-widest text-primary">{record.date}</p>
                  <div className="flex items-center gap-1 opacity-40">
                    <Info className="w-3 h-3" />
                  </div>
                </div>
                <p className="font-sans font-bold text-[#1a1a14] mb-0.5 truncate">{record.type}</p>
                <p className="text-xs font-display italic opacity-70 mb-2 truncate">{record.result}</p>
                <p className="text-[9px] font-sans font-bold opacity-40 uppercase tracking-tighter">By: {record.doctor}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <button className="w-full py-5 bg-white border border-border-base rounded-full flex items-center justify-center gap-3 font-sans font-bold uppercase tracking-widest text-[10px] text-[#1a1a14] hover:bg-bg-base transition-colors">
        <History className="w-4 h-4" />
        {lang === 'en' ? 'Request Full Medical Abstract' : 'Humiling ng Buong Medical Abstract'}
      </button>
    </div>
  );
}

function EmergencyView({ lang }: { lang: 'en' | 'tl' }) {
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;
  const [isCounting, setIsCounting] = useState(false);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isCounting && countdown > 0) {
      timer = setInterval(() => setCountdown(c => c - 1), 1000);
    } else if (countdown === 0) {
      alert("Emergency Services Notified (Simulated Signal Sent)");
      setIsCounting(false);
      setCountdown(5);
    }
    return () => clearInterval(timer);
  }, [isCounting, countdown]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8 pb-10"
    >
      <div className={`rounded-[40px] p-10 text-center shadow-2xl transition-all duration-500 relative overflow-hidden ${
        isCounting ? 'bg-black text-danger shadow-danger/50' : 'bg-danger text-white shadow-danger/30'
      }`}>
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
          <AlertTriangle className={`w-8 h-8 ${isCounting ? 'animate-pulse' : ''}`} />
        </div>
        
        {isCounting ? (
          <div className="relative z-10">
             <h2 className="text-6xl font-display font-black italic mb-2">{countdown}</h2>
             <p className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] opacity-80 mb-10">{t('hold')}</p>
             <button 
               onMouseDown={() => setIsCounting(false)}
               className="w-full py-5 bg-white text-black rounded-[24px] font-sans font-bold uppercase tracking-widest text-xs"
             >
               {t('abort')}
             </button>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-display font-bold italic mb-3 relative z-10">{t('emergencySOS')}</h2>
            <p className="text-xs font-sans font-bold uppercase tracking-[0.2em] opacity-80 mb-10 max-w-xs mx-auto relative z-10">{t('sosInfo')}</p>
            
            <div className="space-y-4 relative z-10">
              <button 
                onClick={() => setIsCounting(true)}
                className="block w-full py-5 bg-white text-danger rounded-[24px] font-sans font-bold uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all"
              >
                {t('trigger')}
              </button>
              <a 
                href="tel:911" 
                className="block w-full py-4 bg-white/10 text-white border border-white/30 rounded-[24px] font-[10px] font-sans font-bold uppercase tracking-widest hover:bg-white/20 transition-colors text-center"
              >
                {t('direct')}
              </a>
            </div>
          </>
        )}
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
      </div>

      <div className="bg-white rounded-[40px] border border-border-base p-8 shadow-sm">
        <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-primary opacity-80 mb-6">{t('units')}</h4>
        <div className="space-y-5">
           <div className="flex items-center justify-between p-4 bg-bg-base rounded-[24px] border border-border-base group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary transition-colors">
                <ShieldPlus className="w-5 h-5" />
              </div>
              <div>
                <p className="font-sans font-bold text-sm text-[#1a1a14]">{lang === 'en' ? 'Barangay Rescue' : 'Rescue ng Barangay'}</p>
                <p className="text-[10px] font-sans opacity-60 uppercase font-bold text-success">{lang === 'en' ? 'Online • 2.4km away' : 'Online • 2.4km ang layo'}</p>
              </div>
            </div>
            <a href="tel:09123456789" className="p-3 bg-white rounded-full text-success shadow-sm hover:scale-110 transition-transform">
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-[40px] border border-border-base p-8 shadow-sm">
        <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-primary opacity-80 mb-6">{t('personal')}</h4>
        <div className="space-y-5">
          <div className="flex items-center justify-between p-4 bg-bg-base rounded-[24px] border border-border-base group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <UserIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-sans font-bold text-sm text-[#1a1a14]">Arnel Entero</p>
                <p className="text-[10px] font-sans opacity-60 uppercase font-bold">Relative • Primary</p>
              </div>
            </div>
            <a href="tel:0987654321" className="p-3 bg-white rounded-full text-success shadow-sm hover:scale-110 transition-transform">
              <Phone className="w-5 h-5" />
            </a>
          </div>
          <div className="flex items-center justify-between p-4 bg-bg-base rounded-[24px] border border-border-base group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <UserIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-sans font-bold text-sm text-[#1a1a14]">Brgy. Health Desk</p>
                <p className="text-[10px] font-sans opacity-60 uppercase font-bold">Official • Secondary</p>
              </div>
            </div>
            <a href="tel:0912345678" className="p-3 bg-white rounded-full text-success shadow-sm hover:scale-110 transition-transform">
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-[#e9e9e1] p-8 rounded-[40px] border border-border-base">
        <h4 className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-primary opacity-80 mb-8">{t('firstAid')}</h4>
        <div className="space-y-8">
          <div className="flex gap-5 group">
            <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></div>
            <div>
              <p className="text-sm font-sans font-bold text-[#1a1a14] mb-1">{lang === 'en' ? 'Check Surrounding' : 'Suriin ang Paligid'}</p>
              <p className="text-sm font-display italic opacity-90 leading-relaxed text-[#1a1a14]">{lang === 'en' ? 'Try to stay calm and ensure the area is safe for yourself and the patient before acting.' : 'Subukang manatiling kalmado at tiyaking ligtas ang lugar para sa iyong sarili at sa pasyente bago kumilos.'}</p>
            </div>
          </div>
          <div className="flex gap-5 group">
            <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></div>
            <div>
              <p className="text-sm font-sans font-bold text-[#1a1a14] mb-1">{lang === 'en' ? 'Apply Pressure' : 'Maglapat ng Presyon'}</p>
              <p className="text-sm font-display italic opacity-90 leading-relaxed text-[#1a1a14]">{lang === 'en' ? 'Use a clean cloth or bandage to apply firm, steady pressure to any visible wounds.' : 'Gumamit ng malinis na tela o bendahe para lumapat ng matatag na presyon sa anumang nakikitang sugat.'}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function BottomNav({ activeView, onViewChange, lang }: { activeView: View, onViewChange: (v: View) => void, lang: 'en' | 'tl' }) {
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;
  const items = [
    { id: 'dashboard', icon: <HomeIcon className="w-5 h-5" />, label: t('dashboard') },
    { id: 'records', icon: <ClipboardList className="w-5 h-5" />, label: t('health') },
    { id: 'appointments', icon: <CalendarCheck className="w-5 h-5" />, label: t('schedule') },
    { id: 'emergency', icon: <Phone className="w-5 h-5" />, label: t('sos') },
    { id: 'settings', icon: <Settings className="w-5 h-5" />, label: t('more') },
  ];

  return (
    <nav className="absolute bottom-8 left-6 right-6 bg-white border border-border-base px-4 py-3 rounded-[40px] shadow-2xl shadow-primary/20 z-50">
      <div className="flex justify-between items-center">
        {items.map((item) => (
          <button 
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={`flex flex-col items-center gap-1.5 transition-all group ${
              activeView === item.id ? 'text-[#1a1a14]' : 'text-[#1a1a14]/70 hover:text-[#1a1a14]'
            }`}
          >
            <div className={`p-2.5 rounded-[16px] transition-all duration-300 ${
              activeView === item.id 
                ? 'bg-primary text-white shadow-xl shadow-primary/40 scale-105' 
                : 'bg-transparent text-[#1a1a14]/40 hover:text-[#1a1a14]'
            }`}>
              {item.icon}
            </div>
            <span className={`text-[7px] font-sans font-bold uppercase tracking-[0.1em] transition-all ${
              activeView === item.id ? 'opacity-100' : 'opacity-90'
            }`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}

function ConfirmModal({ isOpen, onClose, lang }: { isOpen: boolean, onClose: () => void, lang: 'en' | 'tl' }) {
  const t = (k: string) => TRANSLATIONS[lang][k as keyof typeof TRANSLATIONS['en']] || k;
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-primary/20 backdrop-blur-md z-[100] flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-[85%] max-w-[320px] bg-white rounded-[60px] p-8 text-center shadow-3xl shadow-primary/20 border border-border-base relative overflow-hidden"
            >
              <div className="w-20 h-20 bg-success/10 text-success rounded-[30px] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-success/10">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-display font-bold italic text-[#1a1a14] mb-3 tracking-tight">Success!</h3>
              <p className="text-xs font-sans font-medium text-[#1a1a14] opacity-80 mb-8 leading-relaxed italic">{lang === 'en' ? 'Your appointment has been successfully requested and added to your schedule.' : 'Matagumpay na nairehistro ang iyong appointment.'}</p>
              <button 
                onClick={onClose}
                className="w-full py-4 bg-primary text-white rounded-[24px] font-sans font-bold uppercase tracking-widest text-[10px] shadow-xl shadow-primary/30 active:scale-95 transition-all"
              >
                {t('backToDashboard')}
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
