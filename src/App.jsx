import React, { useEffect, useMemo, useRef, useState } from 'react';
import StethoscopeBurstTransition from './components/StethoscopeBurstTransition';
import {
  Phone,
  MessageCircle,
  Calendar,
  Download,
  ShieldCheck,
  MapPin,
  Search,
  CheckCircle2,
  X,
  Sparkles,
  Eye,
  Users,
  FileText,
  UserCheck,
  Printer,
  Lock,
  LogOut,
  KeyRound,
  RefreshCw,
  BedDouble,
  FlaskConical,
  Microscope,
  Receipt,
  PlusCircle,
  Ticket,
  Ambulance,
  Navigation,
  PlayCircle,
  ExternalLink,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  HOSPITAL_INFO,
  STAFF_ACCOUNTS,
  UI_TEXT,
  DEPARTMENTS,
  FACILITIES,
  DOCTORS,
  DELIVERY_FEATURES,
  INITIAL_QUEUE,
  INITIAL_RECORDS,
  INITIAL_BEDS,
  INITIAL_LAB_REPORTS,
  INITIAL_BILLS,
} from './data/hospitalData';

const KEYS = {
  QUEUE: 'lnm_hms_queue_v3',
  RECORDS: 'lnm_hms_records_v3',
  BEDS: 'lnm_hms_beds_v3',
  LABS: 'lnm_hms_labs_v3',
  BILLS: 'lnm_hms_bills_v3',
  AMBULANCE: 'lnm_hms_ambulance_v1',
};

const LOGO_SRC = '/logo300.png';
const HOSPITAL_IMG_SRC = '/hospitalImage.png';
const AMBULANCE_IMG_SRC = '/ambulance.webp';
const HERO_VIDEO_SRC = '/hospital-hero.mp4';

const AMBULANCE_DESK = {
  incharge: 'Ajeet Sahu',
  phone: '9755121224',
  whatsapp: '919755121224',
  unitLabel: 'ALS / BLS 24x7 Emergency Ambulance',
};

const HOSPITAL_VIDEOS = [
  {
    id: 'vid-cardiac-trauma',
    videoId: 'RbbbQ-3k-4Q',
    watchUrl: 'https://youtu.be/RbbbQ-3k-4Q?si=8THZYmjBudeRpieX',
    embedUrl: 'https://www.youtube.com/embed/RbbbQ-3k-4Q?rel=0',
    titleEn: 'Heart Attack Doesn’t Give Time',
    titleHi: 'हार्ट अटैक या ब्रेन स्ट्रोक — त्वरित आपातकालीन देखभाल',
    subtitleEn: 'Cath Lab, 64-Slice CT, ICU & rapid cardiac/neuro response at LNM Hospital.',
  },
  {
    id: 'vid-mother-child',
    videoId: '9Mjd8YF_pQ8',
    watchUrl: 'https://youtu.be/9Mjd8YF_pQ8?si=zvlawQlGogZlHsPh',
    embedUrl: 'https://www.youtube.com/embed/9Mjd8YF_pQ8?rel=0',
    titleEn: 'Safe Motherhood Safe Baby',
    titleHi: 'सुरक्षित मातृत्व और नवजात शिशु देखभाल',
    subtitleEn: 'Normal & Caesarean delivery care with experienced gynecologists & Level 3 NICU.',
  },
  {
    id: 'vid-trauma-care',
    videoId: 'Lbbl1NCdxdE',
    watchUrl: 'https://youtu.be/Lbbl1NCdxdE?si=SjHhFp_AquRkAvfv',
    embedUrl: 'https://www.youtube.com/embed/Lbbl1NCdxdE?rel=0',
    titleEn: 'Earbuds & Headphone Hearing Care',
    titleHi: 'एयरपॉड्स या हेडफ़ोन का ज्यादा इस्तेमाल आपके कानों को खराब कर सकता है',
    subtitleEn: 'Long hours of earbuds/headphones can affect hearing; ENT consultation available at LNM Hospital.',
  },
];

const LOCATION_DATA = {
  addressLines: [
    'Narsinghpur Chhindwara Road',
    'Near NH-44',
    'Narsinghpur, MP - 487110',
  ],
  phoneDisplay: 'Call - 91-62620 33222',
  websiteDisplay: 'Website - www.lnmhospital.com',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Laxmi+Narayan+Memorial+Hospital+Narsinghpur+MP+487110',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Narsinghpur%2C%20Madhya%20Pradesh%20487110&t=&z=12&ie=UTF8&iwloc=&output=embed',
};

function daysBetween(dateStrA, dateStrB) {
  const a = new Date(dateStrA);
  const b = new Date(dateStrB);
  a.setHours(0, 0, 0, 0);
  b.setHours(0, 0, 0, 0);
  return Math.round(Math.abs(b - a) / (1000 * 60 * 60 * 24));
}

function DoctorAvatar({ doc }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!doc.photo || imgFailed) {
    return (
      <div className="w-full h-44 rounded-xl bg-[#0b2b4c] text-teal-300 font-extrabold flex items-center justify-center text-2xl animate-fade-up">
        {doc.initials}
      </div>
    );
  }

  return (
    <div className="w-full h-44 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 animate-fade-up">
      <img
        src={doc.photo}
        alt={doc.name}
        loading="eager"
        decoding="async"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover object-top animate-photo-in transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </div>
  );
}

export default function App() {
  const [showIntroBurst, setShowIntroBurst] = useState(true);
  const [heroVideoReady, setHeroVideoReady] = useState(false);
  const [heroVideoFailed, setHeroVideoFailed] = useState(false);
  const [heroMuted, setHeroMuted] = useState(true);
  const heroVideoRef = useRef(null);
  const [lang, setLang] = useState('en');
  // 'portal' | 'reception' | 'doctor' | 'ipd' | 'diagnostics' | 'billing' | 'patient'
  const [activeTab, setActiveTab] = useState('portal');
  const [selectedDept, setSelectedDept] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDeptModal, setActiveDeptModal] = useState(null);
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [activeVideoModal, setActiveVideoModal] = useState(null);

  // Staff Session
  const [loggedStaff, setLoggedStaff] = useState(null);
  const [staffLoginModal, setStaffLoginModal] = useState({ open: false, targetTab: 'reception' });
  const [staffIdInput, setStaffIdInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Persisted State
  const [queue, setQueue] = useState(() => {
    try {
      const saved = localStorage.getItem(KEYS.QUEUE);
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_QUEUE;
    } catch {
      return INITIAL_QUEUE;
    }
  });

  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem(KEYS.RECORDS);
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_RECORDS;
    } catch {
      return INITIAL_RECORDS;
    }
  });

  const [beds, setBeds] = useState(() => {
    try {
      const saved = localStorage.getItem(KEYS.BEDS);
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_BEDS;
    } catch {
      return INITIAL_BEDS;
    }
  });

  const [labReports, setLabReports] = useState(() => {
    try {
      const saved = localStorage.getItem(KEYS.LABS);
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_LAB_REPORTS;
    } catch {
      return INITIAL_LAB_REPORTS;
    }
  });

  const [bills, setBills] = useState(() => {
    try {
      const saved = localStorage.getItem(KEYS.BILLS);
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_BILLS;
    } catch {
      return INITIAL_BILLS;
    }
  });

  const [ambulanceRequests, setAmbulanceRequests] = useState(() => {
    try {
      const saved = localStorage.getItem(KEYS.AMBULANCE);
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Ambulance Modal / Request Form
  const [ambulanceModalOpen, setAmbulanceModalOpen] = useState(false);
  const [ambForm, setAmbForm] = useState({
    callerName: '',
    callerPhone: '',
    pickupLocation: '',
    emergencyType: 'Cardiac / Trauma Emergency',
  });
  const [ambDispatched, setAmbDispatched] = useState(null);

  // Booking Modal State
  const [bookingModal, setBookingModal] = useState({
    open: false,
    doctorName: '',
    deptLabel: '',
    packageName: '',
  });
  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    ageGender: '28Y / M',
    date: new Date().toISOString().split('T')[0],
    insuranceType: 'Cash / Self',
  });
  const [bookingSuccess, setBookingSuccess] = useState(null);

  // Doctor EMR / Prescription State
  const [selectedQueueId, setSelectedQueueId] = useState('');
  const [rxForm, setRxForm] = useState({
    vitals: 'BP 120/80 mmHg • Pulse 76/min • Temp 98.4°F • SpO2 99%',
    diagnosis: '',
    medicines: '',
    labSummary: '',
    pacsLink: '',
    nextFollowup: '',
  });
  const [printableRecord, setPrintableRecord] = useState(null);

  // IPD Bed Admission State
  const [wardFilter, setWardFilter] = useState('All');
  const [admitModal, setAdmitModal] = useState({ open: false, bedCode: '' });
  const [admitForm, setAdmitForm] = useState({ patientName: '', uhid: '' });

  // Diagnostics & PACS Upload Form
  const [labForm, setLabForm] = useState({
    patientName: '',
    phone: '',
    uhid: '',
    modality: '64-Slice CT Scan',
    testName: '',
    pacsCode: '',
    summary: '',
  });

  // Billing Form State
  const [billForm, setBillForm] = useState({
    patientName: '',
    phone: '',
    uhid: '',
    category: 'OPD & Diagnostics',
    itemsSummary: '',
    amount: '',
    paymentMode: 'UPI / Cash',
    status: 'Paid',
  });
  const [printableBill, setPrintableBill] = useState(null);

  // Patient Portal OTP State
  const [otpPhone, setOtpPhone] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [verifiedPhone, setVerifiedPhone] = useState('');
  const [otpMessage, setOtpMessage] = useState('');

  // PWA Install State
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  const t = UI_TEXT[lang];

  useEffect(() => {
    const ensureIcon = (rel) => {
      let link = document.querySelector(`link[rel="${rel}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = rel;
        document.head.appendChild(link);
      }
      link.href = LOGO_SRC;
    };
    ensureIcon('icon');
    ensureIcon('shortcut icon');
    ensureIcon('apple-touch-icon');
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.QUEUE, JSON.stringify(queue));
      localStorage.setItem(KEYS.RECORDS, JSON.stringify(records));
      localStorage.setItem(KEYS.BEDS, JSON.stringify(beds));
      localStorage.setItem(KEYS.LABS, JSON.stringify(labReports));
      localStorage.setItem(KEYS.BILLS, JSON.stringify(bills));
      localStorage.setItem(KEYS.AMBULANCE, JSON.stringify(ambulanceRequests));
    } catch {
      // ignore
    }
  }, [queue, records, beds, labReports, bills, ambulanceRequests]);

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleToggleHeroAudio = async () => {
    const el = heroVideoRef.current;
    const nextMuted = !heroMuted;
    setHeroMuted(nextMuted);
    if (!el) return;
    el.muted = nextMuted;
    if (!nextMuted) {
      try {
        await el.play();
      } catch {
        // ignore if browser blocks
      }
    }
  };

  const handleIntroComplete = async () => {
    setShowIntroBurst(false);
    const el = heroVideoRef.current;
    if (!el) return;
    try {
      el.muted = false;
      await el.play();
      setHeroMuted(false);
    } catch {
      el.muted = true;
      setHeroMuted(true);
      el.play().catch(() => {});
    }
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') setDeferredPrompt(null);
    } else {
      alert(
        lang === 'en'
          ? 'To install LNM Care as an app: open browser menu (⋮ or Share) and tap "Install App" or "Add to Home Screen".'
          : 'LNM Care ऐप इंस्टॉल करने के लिए: ब्राउज़र मेनू (⋮ या Share) खोलें और "Install App" या "Add to Home Screen" चुनें।'
      );
    }
  };

  const staffProtectedTabs = ['reception', 'doctor', 'ipd', 'diagnostics', 'billing'];

  const handleTabChange = (tab) => {
    if (staffProtectedTabs.includes(tab)) {
      if (loggedStaff) {
        setActiveTab(tab);
      } else {
        setStaffIdInput('');
        setPinInput('');
        setAuthError('');
        setStaffLoginModal({ open: true, targetTab: tab });
      }
      return;
    }
    setActiveTab(tab);
  };

  const handleStaffLogin = (e) => {
    e.preventDefault();
    const cleanId = staffIdInput.trim().toUpperCase();
    const cleanPin = pinInput.trim();
    const match = STAFF_ACCOUNTS.find(
      (acc) => (acc.id ? acc.id.toUpperCase() === cleanId : true) && acc.pin === cleanPin
    );
    if (!match || (match.id && match.id.toUpperCase() !== cleanId)) {
      setAuthError('Invalid Staff ID or Access PIN.');
      return;
    }
    setLoggedStaff(match);
    setStaffLoginModal({ open: false, targetTab: 'reception' });
    setActiveTab(staffLoginModal.targetTab);
    setStaffIdInput('');
    setPinInput('');
    setAuthError('');
  };

  const ambulanceWhatsappUrl = (req = null) => {
    const name = req?.callerName || ambForm.callerName || 'Patient / Attendant';
    const phone = req?.callerPhone || ambForm.callerPhone || 'N/A';
    const loc = req?.pickupLocation || ambForm.pickupLocation || 'Narsinghpur';
    const type = req?.emergencyType || ambForm.emergencyType;
    const msg = `EMERGENCY AMBULANCE REQUEST — LNM Hospital (${AMBULANCE_DESK.incharge}). Caller: ${name} (${phone}), Pickup: ${loc}, Case: ${type}.`;
    return `https://wa.me/${AMBULANCE_DESK.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  const handleAmbulanceDispatch = (e) => {
    e.preventDefault();
    const entry = {
      id: `amb-${Date.now()}`,
      dispatchId: `AMB-${Math.floor(100 + Math.random() * 899)}`,
      callerName: ambForm.callerName.trim(),
      callerPhone: ambForm.callerPhone.trim(),
      pickupLocation: ambForm.pickupLocation.trim(),
      emergencyType: ambForm.emergencyType,
      incharge: AMBULANCE_DESK.incharge,
      inchargePhone: AMBULANCE_DESK.phone,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setAmbulanceRequests((prev) => [entry, ...prev]);
    setAmbDispatched(entry);
    setAmbForm({
      callerName: '',
      callerPhone: '',
      pickupLocation: '',
      emergencyType: 'Cardiac / Trauma Emergency',
    });
  };

  const checkFollowupEligibility = (phone, bookingDate) => {
    const cleanPhone = phone.trim();
    if (!cleanPhone) return { eligible: false, reason: '' };
    const previousVisit = queue.find(
      (item) =>
        item.phone.trim() === cleanPhone &&
        daysBetween(item.date, bookingDate) <= HOSPITAL_INFO.followupWindowDays
    );
    if (previousVisit) {
      return {
        eligible: true,
        reason: `Eligible for 5-Day Free Follow-Up (Last visit token ${previousVisit.token} on ${previousVisit.date})`,
      };
    }
    return { eligible: false, reason: '' };
  };

  const liveFollowupInfo = useMemo(
    () => checkFollowupEligibility(formData.phone, formData.date),
    [formData.phone, formData.date, queue]
  );

  const deptFilters = useMemo(() => {
    const unique = Array.from(new Set(DOCTORS.map((d) => d.deptLabel)));
    return ['All', ...unique];
  }, []);

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      const matchesDept = selectedDept === 'all' || doc.deptLabel === selectedDept;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.qualification.toLowerCase().includes(q) ||
        doc.deptLabel.toLowerCase().includes(q) ||
        doc.roleEn.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [selectedDept, searchQuery]);

  const openBooking = ({ doctorName = '', deptLabel = '', packageName = '' }) => {
    setBookingSuccess(null);
    setFormData({
      patientName: '',
      phone: '',
      ageGender: '28Y / M',
      date: new Date().toISOString().split('T')[0],
      insuranceType: packageName.includes('Ayushman') ? 'Ayushman Bharat (PM-JAY)' : 'Cash / Self',
    });
    setBookingModal({ open: true, doctorName, deptLabel, packageName });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const chosenDoctor =
      DOCTORS.find((d) => d.name === bookingModal.doctorName) || DOCTORS[0];
    const followup = checkFollowupEligibility(formData.phone, formData.date);
    const token = `LNM-${Math.floor(103 + Math.random() * 890)}`;
    const uhid = `UHID-${formData.phone.slice(-4) || '2026'}`;

    const newEntry = {
      id: `q-${Date.now()}`,
      token,
      uhid,
      patientName: formData.patientName.trim(),
      phone: formData.phone.trim(),
      ageGender: formData.ageGender,
      doctorName: bookingModal.doctorName || chosenDoctor.name,
      deptLabel: bookingModal.deptLabel || chosenDoctor.deptLabel,
      date: formData.date,
      status: 'Waiting',
      isFreeFollowup: followup.eligible,
      feeCharged: followup.eligible ? 0 : chosenDoctor.feeAmount,
      insuranceType: formData.insuranceType,
      packageName: bookingModal.packageName || '',
    };

    setQueue((prev) => [newEntry, ...prev]);
    setBookingSuccess(newEntry);
  };

  const updateQueueStatus = (id, status) => {
    setQueue((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const handleSavePrescription = (e) => {
    e.preventDefault();
    const patientItem = queue.find((q) => q.id === selectedQueueId) || queue[0];
    if (!patientItem) return;

    const newRecord = {
      id: `rx-${Date.now()}`,
      uhid: patientItem.uhid,
      patientName: patientItem.patientName,
      phone: patientItem.phone,
      doctorName: loggedStaff?.role === 'Doctor' ? loggedStaff.name : patientItem.doctorName,
      date: new Date().toISOString().split('T')[0],
      vitals: rxForm.vitals,
      diagnosis: rxForm.diagnosis.trim(),
      medicines: rxForm.medicines.trim(),
      labSummary: rxForm.labSummary.trim() || 'Routine OPD evaluation',
      pacsLink: rxForm.pacsLink.trim(),
      nextFollowup:
        rxForm.nextFollowup.trim() ||
        `Free follow-up eligible within ${HOSPITAL_INFO.followupWindowDays} days`,
    };

    setRecords((prev) => [newRecord, ...prev]);
    updateQueueStatus(patientItem.id, 'Completed');
    setPrintableRecord(newRecord);
    setRxForm({
      vitals: 'BP 120/80 mmHg • Pulse 76/min • Temp 98.4°F • SpO2 99%',
      diagnosis: '',
      medicines: '',
      labSummary: '',
      pacsLink: '',
      nextFollowup: '',
    });
  };

  const wardOptions = ['All', 'Critical ICU', 'Level 3 NICU', 'VIP Suite', 'Private Room', 'General Ward'];

  const filteredBeds = useMemo(() => {
    if (wardFilter === 'All') return beds;
    return beds.filter((b) => b.ward === wardFilter);
  }, [beds, wardFilter]);

  const bedSummary = useMemo(() => {
    const available = beds.filter((b) => b.status === 'Available').length;
    const occupied = beds.filter((b) => b.status === 'Occupied').length;
    const cleaning = beds.filter((b) => b.status === 'Cleaning').length;
    return { available, occupied, cleaning, total: beds.length };
  }, [beds]);

  const handleAdmitPatient = (e) => {
    e.preventDefault();
    setBeds((prev) =>
      prev.map((b) =>
        b.code === admitModal.bedCode
          ? {
              ...b,
              status: 'Occupied',
              patientName: admitForm.patientName.trim(),
              uhid: admitForm.uhid.trim() || `UHID-${Math.floor(1000 + Math.random() * 9000)}`,
            }
          : b
      )
    );
    setAdmitModal({ open: false, bedCode: '' });
    setAdmitForm({ patientName: '', uhid: '' });
  };

  const handleDischargeBed = (bedCode) => {
    setBeds((prev) =>
      prev.map((b) =>
        b.code === bedCode ? { ...b, status: 'Cleaning', patientName: '', uhid: '' } : b
      )
    );
  };

  const handleMarkBedReady = (bedCode) => {
    setBeds((prev) =>
      prev.map((b) => (b.code === bedCode ? { ...b, status: 'Available' } : b))
    );
  };

  const handleAddLabReport = (e) => {
    e.preventDefault();
    const entry = {
      id: `lab-${Date.now()}`,
      uhid: labForm.uhid.trim() || `UHID-${labForm.phone.slice(-4) || '2026'}`,
      patientName: labForm.patientName.trim(),
      phone: labForm.phone.trim(),
      modality: labForm.modality,
      testName: labForm.testName.trim(),
      pacsCode: labForm.pacsCode.trim() || `PACS-${Math.floor(1000 + Math.random() * 8999)}`,
      summary: labForm.summary.trim(),
      date: new Date().toISOString().split('T')[0],
    };
    setLabReports((prev) => [entry, ...prev]);
    setLabForm({
      patientName: '',
      phone: '',
      uhid: '',
      modality: '64-Slice CT Scan',
      testName: '',
      pacsCode: '',
      summary: '',
    });
  };

  const handleCreateBill = (e) => {
    e.preventDefault();
    const numericAmt = Number(billForm.amount) || 0;
    const inv = {
      id: `inv-${Date.now()}`,
      invoiceNo: `INV-2026-${Math.floor(1002 + Math.random() * 8990)}`,
      uhid: billForm.uhid.trim() || `UHID-${billForm.phone.slice(-4) || '2026'}`,
      patientName: billForm.patientName.trim(),
      phone: billForm.phone.trim(),
      category: billForm.category,
      itemsSummary: billForm.itemsSummary.trim(),
      amount: numericAmt,
      paymentMode: billForm.paymentMode,
      status: billForm.status,
      date: new Date().toISOString().split('T')[0],
    };
    setBills((prev) => [inv, ...prev]);
    setPrintableBill(inv);
    setBillForm({
      patientName: '',
      phone: '',
      uhid: '',
      category: 'OPD & Diagnostics',
      itemsSummary: '',
      amount: '',
      paymentMode: 'UPI / Cash',
      status: 'Paid',
    });
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    const clean = otpPhone.replace(/\D/g, '');
    if (clean.length < 10) {
      setOtpMessage('Please enter a valid 10-digit mobile number.');
      return;
    }
    const code = String(Math.floor(1000 + Math.random() * 9000));
    setGeneratedOtp(code);
    setVerifiedPhone('');
    setEnteredOtp('');
    setOtpMessage(`OTP sent to ${clean}: ${code}`);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (enteredOtp.trim() === generatedOtp && generatedOtp) {
      setVerifiedPhone(otpPhone.replace(/\D/g, ''));
      setOtpMessage('Mobile number verified! Showing prescriptions, PACS lab reports & invoices.');
    } else {
      setOtpMessage('Invalid OTP. Please enter the 4-digit code sent above.');
    }
  };

  const patientRecords = useMemo(() => {
    if (!verifiedPhone) return [];
    const matched = records.filter((r) => r.phone.replace(/\D/g, '').includes(verifiedPhone.slice(-10)));
    return matched.length > 0 ? matched : records;
  }, [verifiedPhone, records]);

  const patientLabs = useMemo(() => {
    if (!verifiedPhone) return [];
    const matched = labReports.filter((l) => l.phone.replace(/\D/g, '').includes(verifiedPhone.slice(-10)));
    return matched.length > 0 ? matched : labReports;
  }, [verifiedPhone, labReports]);

  const patientBills = useMemo(() => {
    if (!verifiedPhone) return [];
    const matched = bills.filter((b) => b.phone.replace(/\D/g, '').includes(verifiedPhone.slice(-10)));
    return matched.length > 0 ? matched : bills;
  }, [verifiedPhone, bills]);

  const whatsappBookingUrl = (customRecord = null) => {
    const target =
      customRecord?.doctorName ||
      customRecord?.packageName ||
      bookingModal.doctorName ||
      bookingModal.packageName ||
      bookingModal.deptLabel ||
      'OPD Consultation';
    const pName = customRecord?.patientName || formData.patientName || 'Patient';
    const pPhone = customRecord?.phone || formData.phone || 'N/A';
    const pDate = customRecord?.date || formData.date;
    const tokenText = customRecord?.token ? ` [Token: ${customRecord.token}]` : '';
    const msg = `Namaste LNM Hospital, I would like to book ${target}${tokenText} for ${pName} (Phone: ${pPhone}) on ${pDate}.`;
    return `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const totalOpdCollection = useMemo(
    () => queue.reduce((sum, item) => sum + (Number(item.feeCharged) || 0), 0),
    [queue]
  );

  const totalBillingAmount = useMemo(
    () => bills.reduce((sum, item) => sum + (Number(item.amount) || 0), 0),
    [bills]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-10 print:bg-white print:pb-0">
      <StethoscopeBurstTransition
        active={showIntroBurst}
        onComplete={handleIntroComplete}
      />

      {/* Sticky Header & HMS Navigation */}
      <header className="sticky top-0 z-40 bg-[#0b2b4c] text-white shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
          <button
            onClick={() => setActiveTab('portal')}
            className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
          >
            <div className="bg-white rounded-xl px-2 py-1 flex items-center justify-center shrink-0 shadow-xs">
              <img
                src={LOGO_SRC}
                alt="LNM Hospital Logo"
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
            <div className="hidden sm:block truncate">
              <div className="font-bold text-base sm:text-lg leading-tight tracking-tight truncate">
                {HOSPITAL_INFO.nameEn}
              </div>
              <div className="text-[11px] text-teal-200 truncate">
                {HOSPITAL_INFO.fullNameEn} • {HOSPITAL_INFO.cityEn}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={`tel:${AMBULANCE_DESK.phone}`}
              className="hidden lg:inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition whitespace-nowrap"
            >
              <Ambulance className="w-3.5 h-3.5" />
              Ambulance: {AMBULANCE_DESK.phone}
            </a>

            {!isInstalled && (
              <button
                onClick={handleInstallClick}
                className="hidden sm:inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-semibold px-3 py-2 rounded-lg transition cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-teal-300" />
                <span>{t.installApp}</span>
              </button>
            )}

            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold px-2.5 py-2 rounded-lg cursor-pointer whitespace-nowrap"
            >
              {lang === 'en' ? 'EN / हिं' : 'हिं / EN'}
            </button>

            <button
              onClick={() => openBooking({ deptLabel: 'General OPD' })}
              className="bg-teal-400 hover:bg-teal-300 text-slate-950 text-xs sm:text-sm font-bold px-3 sm:px-3.5 py-2 rounded-lg transition cursor-pointer whitespace-nowrap"
            >
              {t.bookAppointment}
            </button>
          </div>
        </div>

        {/* Module Switcher Strip */}
        <div className="bg-[#081f37] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => handleTabChange('portal')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  activeTab === 'portal'
                    ? 'bg-teal-400 text-slate-950'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                Patient PWA
              </button>

              <button
                onClick={() => handleTabChange('reception')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  activeTab === 'reception'
                    ? 'bg-teal-400 text-slate-950'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                OPD Queue ({queue.length})
              </button>

              <button
                onClick={() => handleTabChange('doctor')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  activeTab === 'doctor'
                    ? 'bg-teal-400 text-slate-950'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Doctor Rx
              </button>

              <button
                onClick={() => handleTabChange('ipd')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  activeTab === 'ipd'
                    ? 'bg-teal-400 text-slate-950'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <BedDouble className="w-3.5 h-3.5" />
                IPD Beds ({bedSummary.available} Free)
              </button>

              <button
                onClick={() => handleTabChange('diagnostics')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  activeTab === 'diagnostics'
                    ? 'bg-teal-400 text-slate-950'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <FlaskConical className="w-3.5 h-3.5" />
                Lab & PACS
              </button>

              <button
                onClick={() => handleTabChange('billing')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  activeTab === 'billing'
                    ? 'bg-teal-400 text-slate-950'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <Receipt className="w-3.5 h-3.5" />
                Billing
              </button>

              <button
                onClick={() => handleTabChange('patient')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  activeTab === 'patient'
                    ? 'bg-teal-400 text-slate-950'
                    : 'bg-white/5 text-slate-200 hover:bg-white/10'
                }`}
              >
                <KeyRound className="w-3.5 h-3.5" />
                My Portal (OTP)
              </button>
            </div>

            {loggedStaff && (
              <div className="hidden sm:flex items-center gap-2 text-xs text-teal-200 shrink-0">
                <span>
                  {loggedStaff.name} ({loggedStaff.role})
                </span>
                <button
                  onClick={() => {
                    setLoggedStaff(null);
                    if (staffProtectedTabs.includes(activeTab)) {
                      setActiveTab('portal');
                    }
                  }}
                  className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-white cursor-pointer"
                >
                  <LogOut className="w-3 h-3" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ==================== 1. PUBLIC PATIENT PWA ==================== */}
      {activeTab === 'portal' && (
        <>
          {/* Top Search Bar + Clean Responsive Video Banner (No text/buttons over video) */}
          <section className="bg-[#071a2d] text-white border-b border-white/10">
            <div className="max-w-5xl mx-auto px-4 py-3.5 sm:py-4">
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-1.5 flex items-center gap-2">
                <Search className="w-5 h-5 text-slate-500 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  placeholder={t.searchDoctor}
                  className="w-full bg-transparent text-slate-900 placeholder:text-slate-500 text-sm px-2 py-2.5 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-0 sm:px-4 pb-0 sm:pb-4">
              <div className="relative w-full h-52 sm:h-72 md:h-[380px] lg:h-[440px] xl:h-[480px] bg-slate-950 overflow-hidden sm:rounded-2xl border-y sm:border border-white/15 shadow-xl">
                {!showIntroBurst && !heroVideoFailed && (
                  <video
                    ref={heroVideoRef}
                    src={HERO_VIDEO_SRC}
                    poster={HOSPITAL_IMG_SRC}
                    autoPlay
                    muted={heroMuted}
                    loop
                    playsInline
                    preload="metadata"
                    onCanPlay={() => setHeroVideoReady(true)}
                    onError={() => setHeroVideoFailed(true)}
                    className={`h-full w-full object-cover object-top sm:object-center transition-opacity duration-700 pointer-events-none ${
                      heroVideoReady ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )}
                {(!heroVideoReady || heroVideoFailed) && (
                  <img
                    src={HOSPITAL_IMG_SRC}
                    alt="Laxmi Narayan Memorial Hospital Building, Narsinghpur"
                    className="h-full w-full object-cover object-top sm:object-center pointer-events-none"
                  />
                )}

                {!showIntroBurst && !heroVideoFailed && (
                  <button
                    type="button"
                    onClick={handleToggleHeroAudio}
                    aria-label={heroMuted ? 'Unmute video' : 'Mute video'}
                    className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 bg-slate-950/80 hover:bg-slate-950 text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/25 backdrop-blur-xs cursor-pointer"
                  >
                    {heroMuted ? (
                      <>
                        <VolumeX className="w-4 h-4 text-amber-300" />
                        <span>Tap for Sound</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4 text-teal-300" />
                        <span>Sound On</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Main Hero Text, Buttons, Stats & Building Card (Below Video) */}
          <section className="bg-gradient-to-br from-[#0b2b4c] via-[#0f3d68] to-[#0d6e6e] text-white">
            <div className="max-w-7xl mx-auto px-4 py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4 animate-fade-up">
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1 text-xs font-semibold text-teal-200">
                  <ShieldCheck className="w-4 h-4 text-teal-300" />
                  {t.heroBadge}
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                  {t.heroTitle}
                </h1>

                <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
                  {t.heroSub}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    onClick={() => openBooking({ deptLabel: 'General OPD' })}
                    className="inline-flex items-center gap-2 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition cursor-pointer whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4" />
                    {t.bookConsult}
                  </button>

                  <a
                    href="#ambulance"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition whitespace-nowrap"
                  >
                    <Ambulance className="w-4 h-4" />
                    Ambulance ({AMBULANCE_DESK.phone})
                  </a>

                  <button
                    onClick={() => setTourModalOpen(true)}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4 text-teal-300" />
                    {t.virtualTour}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {HOSPITAL_INFO.stats.map((item) => (
                    <div
                      key={item.labelEn}
                      className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3"
                    >
                      <div className="text-xl sm:text-2xl font-extrabold text-teal-300">
                        {item.value}
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-100 mt-0.5 font-medium">
                        {lang === 'en' ? item.labelEn : item.labelHi}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 animate-fade-up">
                <div className="group rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl bg-slate-900">
                  <div className="overflow-hidden">
                    <img
                      src={HOSPITAL_IMG_SRC}
                      alt="Laxmi Narayan Memorial Hospital Building, Narsinghpur"
                      className="w-full h-56 sm:h-80 object-cover animate-photo-in transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="bg-[#081f37]/95 px-4 py-3 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-bold text-white">{HOSPITAL_INFO.fullNameEn}</div>
                      <div className="text-teal-200">{HOSPITAL_INFO.addressEn}</div>
                    </div>
                    <span className="shrink-0 bg-red-600 text-white font-bold px-2.5 py-1 rounded-lg">
                      24/7 Trauma
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="max-w-7xl mx-auto px-4 -mt-5 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <a
                href={`tel:${AMBULANCE_DESK.phone}`}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex items-center gap-3 hover:border-red-400 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                  <Ambulance className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-xs sm:text-sm">24/7 Ambulance</div>
                  <div className="text-[11px] text-slate-500">
                    {AMBULANCE_DESK.incharge} • {AMBULANCE_DESK.phone}
                  </div>
                </div>
              </a>

              <button
                onClick={() => openBooking({ deptLabel: 'General OPD' })}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex items-center gap-3 hover:border-teal-500 hover:-translate-y-0.5 transition-all duration-300 text-left cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-xs sm:text-sm">{t.bookOpd}</div>
                  <div className="text-[11px] text-slate-500">5-day follow-up rule</div>
                </div>
              </button>

              <button
                onClick={() => handleTabChange('ipd')}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex items-center gap-3 hover:border-blue-500 hover:-translate-y-0.5 transition-all duration-300 text-left cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <BedDouble className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-xs sm:text-sm">Bed Status</div>
                  <div className="text-[11px] text-slate-500">
                    {bedSummary.available} beds ready in wards
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleTabChange('patient')}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex items-center gap-3 hover:border-emerald-500 hover:-translate-y-0.5 transition-all duration-300 text-left cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-xs sm:text-sm">Reports & Rx</div>
                  <div className="text-[11px] text-slate-500">Login via Mobile OTP</div>
                </div>
              </button>
            </div>
          </section>

          {/* 24/7 Ambulance Emergency Feature Section */}
          <section id="ambulance" className="max-w-7xl mx-auto px-4 pt-10">
            <div className="rounded-2xl bg-white border border-rose-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-fade-up">
              <div className="lg:col-span-5 group bg-slate-900">
                <div className="overflow-hidden h-full">
                  <img
                    src={AMBULANCE_IMG_SRC}
                    alt="LNM Hospital 24/7 Emergency Ambulance"
                    className="w-full h-56 lg:h-full object-cover animate-photo-in transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200 text-xs font-bold px-3 py-1 rounded-full">
                    <Ambulance className="w-4 h-4" />
                    <span>{AMBULANCE_DESK.unitLabel}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2b4c]">
                    24/7 Ambulance & Emergency Dispatch
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Rapid patient pickup and trauma transfer across Narsinghpur & nearby areas.
                    Direct dispatch coordination handled by{' '}
                    <strong className="text-slate-900">{AMBULANCE_DESK.incharge}</strong>.
                  </p>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                    <div>
                      <span className="text-slate-500">Ambulance In-Charge: </span>
                      <strong className="text-[#0b2b4c]">{AMBULANCE_DESK.incharge}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Helpline: </span>
                      <strong className="font-mono text-red-600 font-extrabold">
                        {AMBULANCE_DESK.phone}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={`tel:${AMBULANCE_DESK.phone}`}
                    className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-xl transition whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    Call {AMBULANCE_DESK.incharge} ({AMBULANCE_DESK.phone})
                  </a>

                  <button
                    onClick={() => {
                      setAmbDispatched(null);
                      setAmbulanceModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#0b2b4c] hover:bg-teal-700 text-white text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-xl transition cursor-pointer whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4" />
                    Request Ambulance Pickup
                  </button>

                  <a
                    href={ambulanceWhatsappUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-xl transition whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Dispatch
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Saved OPD Tokens */}
          {queue.length > 0 && (
            <section className="max-w-7xl mx-auto px-4 pt-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0b2b4c] mb-3">
                  <Ticket className="w-4 h-4 text-teal-600" />
                  <span>{t.myTokens}</span>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {queue.slice(0, 6).map((item) => (
                    <div
                      key={item.id}
                      className="shrink-0 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs flex items-center gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[#0b2b4c]">{item.token}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800">
                            {item.status}
                          </span>
                          {item.isFreeFollowup && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                              Free Follow-up
                            </span>
                          )}
                        </div>
                        <div className="text-slate-700 font-semibold mt-0.5">
                          {item.patientName} • {item.doctorName}
                        </div>
                        <div className="text-[11px] text-slate-500">{item.date}</div>
                      </div>
                      <a
                        href={whatsappBookingUrl(item)}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-emerald-600 text-white font-semibold px-2.5 py-1.5 rounded-lg"
                      >
                        WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Doctors Directory */}
          <section id="doctors" className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0b2b4c]">{t.ourDoctors}</h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {HOSPITAL_INFO.opdFeeRange}
                </p>
              </div>

              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchDoctor}
                  className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
              {deptFilters.map((dept) => {
                const active =
                  (dept === 'All' && selectedDept === 'all') || selectedDept === dept;
                return (
                  <button
                    key={dept}
                    onClick={() => setSelectedDept(dept === 'All' ? 'all' : dept)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-[#0b2b4c] text-white'
                        : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {dept === 'All' ? t.allDoctors : dept}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {filteredDoctors.map((doc) => (
                <div
                  key={doc.id}
                  className="group h-full bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="mb-3">
                      <DoctorAvatar doc={doc} />
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wide truncate">
                        {doc.deptLabel}
                      </span>
                      {doc.availableToday && (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {t.availableToday}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-base text-slate-900 truncate">{doc.name}</h3>
                    <p className="text-xs font-semibold text-slate-600 mt-0.5 truncate">
                      {doc.qualification}
                    </p>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-1">
                      {lang === 'en' ? doc.roleEn : doc.roleHi}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-700">OPD: {doc.fee}</span>
                    <button
                      onClick={() =>
                        openBooking({ doctorName: doc.name, deptLabel: doc.deptLabel })
                      }
                      className="bg-[#0b2b4c] hover:bg-teal-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer"
                    >
                      {t.bookOpd}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Centres of Excellence & Maternity Package */}
          <section id="departments" className="bg-white border-y border-slate-200 py-12">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0b2b4c] mb-6">
                {t.centresTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {DEPARTMENTS.map((dept) => (
                  <div
                    key={dept.id}
                    onClick={() => setActiveDeptModal(dept)}
                    className="rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-teal-500 hover:-translate-y-0.5 transition-all duration-300 p-5 cursor-pointer"
                  >
                    <h3 className="font-bold text-lg text-[#0b2b4c]">
                      {lang === 'en' ? dept.nameEn : dept.nameHi}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {lang === 'en' ? dept.subEn : dept.subHi}
                    </p>
                    <div className="mt-3 text-xs font-semibold text-teal-700">
                      {lang === 'en' ? 'View treatments →' : 'उपचार देखें →'}
                    </div>
                  </div>
                ))}
              </div>

              <div
                id="packages"
                className="mt-8 rounded-2xl bg-gradient-to-r from-teal-50 to-sky-50 border border-teal-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 uppercase tracking-wide">
                    <Sparkles className="w-4 h-4" />
                    Maternity & Level 3 NICU Care
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0b2b4c]">
                    {t.deliveryTitle}
                  </h3>
                  <p className="text-sm text-slate-700">{t.deliveryDesc}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                    {DELIVERY_FEATURES.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 text-xs sm:text-sm text-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() =>
                    openBooking({
                      deptLabel: 'Maternity & Child',
                      packageName: 'Premium Delivery Package (₹40,000)',
                    })
                  }
                  className="bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm shrink-0 transition cursor-pointer"
                >
                  {t.enquiryBtn}
                </button>
              </div>
            </div>
          </section>

          {/* Facilities */}
          <section id="facilities" className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0b2b4c] mb-6">
              {t.techTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {FACILITIES.map((fac, idx) => (
                <div
                  key={fac.titleEn}
                  className="bg-white rounded-2xl border border-slate-200 p-5 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
                    {idx % 2 === 0 ? (
                      <Microscope className="w-5 h-5" />
                    ) : (
                      <FlaskConical className="w-5 h-5" />
                    )}
                  </div>
                  <h3 className="font-bold text-base text-[#0b2b4c]">
                    {lang === 'en' ? fac.titleEn : fac.titleHi}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {lang === 'en' ? fac.descEn : fac.descHi}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Video Gallery Section */}
          <section id="videos" className="bg-white border-t border-slate-200 py-12">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0b2b4c]">
                    {lang === 'en' ? 'Video Gallery' : 'वीडियो गैलरी'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {lang === 'en'
                      ? 'Emergency cardiac & neuro care, safe maternity & NICU, and ENT hearing care.'
                      : 'हार्ट/ब्रेन आपातकाल, सुरक्षित मातृत्व व NICU और ENT स्वास्थ्य की जानकारी।'}
                  </p>
                </div>
                <a
                  href="https://www.youtube.com/@lnmhospital"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0b2b4c] hover:text-teal-700 whitespace-nowrap"
                >
                  <span>More Videos</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {HOSPITAL_VIDEOS.map((vid) => (
                  <div
                    key={vid.id}
                    className="group bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-teal-500 hover:shadow-md transition-all duration-300"
                  >
                    <div>
                      <div className="relative aspect-video bg-slate-900 overflow-hidden">
                        <iframe
                          src={vid.embedUrl}
                          title={vid.titleEn}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>

                      <div className="p-4">
                        <h3 className="font-bold text-base text-[#0b2b4c]">
                          {lang === 'en' ? vid.titleEn : vid.titleHi}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {vid.subtitleEn}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-4 flex items-center justify-between gap-2 text-xs">
                      <button
                        onClick={() => setActiveVideoModal(vid)}
                        className="inline-flex items-center gap-1.5 bg-[#0b2b4c] hover:bg-teal-700 text-white font-semibold px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        Theater View
                      </button>
                      <a
                        href={vid.watchUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-teal-700 font-semibold hover:underline"
                      >
                        YouTube
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Location Map Section Just Above Footer */}
          <section id="location-map" className="bg-slate-100 border-t border-slate-200 py-10">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b2b4c]">
                  Location Map
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {HOSPITAL_INFO.fullNameEn} • {HOSPITAL_INFO.addressEn}
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-300 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 bg-[#0b2b4c] text-white flex flex-col justify-between">
                  <img
                    src={HOSPITAL_IMG_SRC}
                    alt="Laxmi Narayan Memorial Hospital Entrance"
                    className="w-full h-48 sm:h-52 object-cover"
                  />

                  <div className="p-6 space-y-4">
                    <div className="bg-white rounded-xl px-3 py-2 inline-flex items-center gap-2">
                      <img
                        src={LOGO_SRC}
                        alt="LNM Hospital Logo"
                        className="h-9 w-auto object-contain"
                      />
                    </div>

                    <div className="space-y-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {LOCATION_DATA.addressLines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                      <div className="pt-1 font-semibold text-teal-200">
                        {LOCATION_DATA.phoneDisplay}
                      </div>
                      <div className="text-teal-300">{LOCATION_DATA.websiteDisplay}</div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      <a
                        href={LOCATION_DATA.googleMapsSearchUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-lg transition"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        Open in Google Maps
                      </a>
                      <a
                        href={`tel:${AMBULANCE_DESK.phone}`}
                        className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Ambulance: {AMBULANCE_DESK.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] bg-slate-200 relative">
                  <iframe
                    title="Laxmi Narayan Memorial Hospital Location Map"
                    src={LOCATION_DATA.googleMapsEmbedUrl}
                    className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ==================== 2. RECEPTION OPD QUEUE ==================== */}
      {activeTab === 'reception' && (
        <section className="max-w-7xl mx-auto px-4 py-8 space-y-6 print:hidden animate-fade-up">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0b2b4c]">
                Reception & OPD Queue Desk
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Auto 5-day free follow-up detection • Live token queue • Daily OPD fee summary
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs">
                <span className="text-slate-500">OPD Collection: </span>
                <strong className="text-emerald-700 text-sm">₹{totalOpdCollection}</strong>
              </div>
              <button
                onClick={() => openBooking({ deptLabel: 'Walk-in OPD' })}
                className="bg-[#0b2b4c] hover:bg-teal-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
              >
                + New OPD Token
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-700 font-bold">
                <tr>
                  <th className="py-3 px-4">Token</th>
                  <th className="py-3 px-4">Patient</th>
                  <th className="py-3 px-4">Doctor</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Fee Rule</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {queue.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono font-bold text-[#0b2b4c]">
                      {item.token}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{item.patientName}</div>
                      <div className="text-[11px] text-slate-500">
                        {item.phone} • {item.uhid}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-700">{item.doctorName}</td>
                    <td className="py-3 px-4 text-slate-600">{item.date}</td>
                    <td className="py-3 px-4">
                      {item.isFreeFollowup ? (
                        <span className="inline-block bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                          ₹0 (5-Day Free Follow-up)
                        </span>
                      ) : (
                        <span className="font-semibold text-slate-800">₹{item.feeCharged}</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 space-x-1.5 whitespace-nowrap">
                      <button
                        onClick={() => updateQueueStatus(item.id, 'In Consultation')}
                        className="px-2.5 py-1 rounded bg-amber-100 text-amber-900 text-xs font-semibold cursor-pointer"
                      >
                        Call In
                      </button>
                      <button
                        onClick={() => {
                          setSelectedQueueId(item.id);
                          setActiveTab('doctor');
                        }}
                        className="px-2.5 py-1 rounded bg-[#0b2b4c] text-white text-xs font-semibold cursor-pointer"
                      >
                        Write Rx
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ==================== 3. DOCTOR EMR & DIGITAL PRESCRIPTION ==================== */}
      {activeTab === 'doctor' && (
        <section className="max-w-5xl mx-auto px-4 py-8 space-y-6 animate-fade-up">
          <div className="print:hidden">
            <h2 className="text-2xl font-extrabold text-[#0b2b4c]">
              Doctor EMR & Digital Prescription
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Select an OPD patient, record vitals & PACS findings, and print or save as PDF.
            </p>
          </div>

          <form
            onSubmit={handleSavePrescription}
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 print:hidden"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Select Patient from OPD Queue
              </label>
              <select
                value={selectedQueueId || queue[0]?.id || ''}
                onChange={(e) => setSelectedQueueId(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white"
              >
                {queue.map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.token} — {q.patientName} ({q.phone}) • {q.doctorName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Vitals (BP, Pulse, Temp, SpO2)
              </label>
              <input
                type="text"
                value={rxForm.vitals}
                onChange={(e) => setRxForm({ ...rxForm, vitals: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Clinical Diagnosis *
              </label>
              <input
                type="text"
                required
                value={rxForm.diagnosis}
                onChange={(e) => setRxForm({ ...rxForm, diagnosis: e.target.value })}
                placeholder="e.g., Acute Gastritis / Viral Fever / Hypertension Check"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Prescribed Medicines & Dosage *
              </label>
              <textarea
                rows={3}
                required
                value={rxForm.medicines}
                onChange={(e) => setRxForm({ ...rxForm, medicines: e.target.value })}
                placeholder="e.g., Tab. Pantoprazole 40mg (1-0-0 before breakfast x 5 days)"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Lab / Diagnostics Notes
                </label>
                <input
                  type="text"
                  value={rxForm.labSummary}
                  onChange={(e) => setRxForm({ ...rxForm, labSummary: e.target.value })}
                  placeholder="e.g., CBC normal, CT verified"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  PACS Study Reference
                </label>
                <input
                  type="text"
                  value={rxForm.pacsLink}
                  onChange={(e) => setRxForm({ ...rxForm, pacsLink: e.target.value })}
                  placeholder="e.g., PACS-8841"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Follow-up Advice
                </label>
                <input
                  type="text"
                  value={rxForm.nextFollowup}
                  onChange={(e) => setRxForm({ ...rxForm, nextFollowup: e.target.value })}
                  placeholder="e.g., Review in 4 days (Free)"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm cursor-pointer"
            >
              Save Prescription & Generate Print Sheet
            </button>
          </form>

          {(printableRecord || records[0]) && (
            <div className="bg-white border-2 border-[#0b2b4c] rounded-2xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={LOGO_SRC}
                    alt="LNM Hospital Logo"
                    className="h-10 w-auto object-contain"
                  />
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0b2b4c]">
                      {HOSPITAL_INFO.fullNameEn}
                    </h3>
                    <p className="text-xs text-slate-600">{HOSPITAL_INFO.addressEn}</p>
                  </div>
                </div>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-4 py-2 rounded-lg print:hidden cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print / Save PDF
                </button>
              </div>

              {(() => {
                const rec = printableRecord || records[0];
                return (
                  <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl text-xs">
                      <div>
                        <strong>Patient:</strong> {rec.patientName} ({rec.uhid})
                      </div>
                      <div>
                        <strong>Doctor:</strong> {rec.doctorName}
                      </div>
                      <div>
                        <strong>Date:</strong> {rec.date}
                      </div>
                    </div>
                    <div className="text-xs text-slate-700">
                      <strong>Vitals:</strong> {rec.vitals}
                    </div>
                    <div>
                      <strong className="text-[#0b2b4c]">Diagnosis:</strong>{' '}
                      <span>{rec.diagnosis}</span>
                    </div>
                    <div className="bg-teal-50/60 border border-teal-200 rounded-xl p-3.5">
                      <div className="text-xs font-bold text-teal-900 mb-1">
                        Rx / Medicines
                      </div>
                      <p className="text-slate-900 whitespace-pre-line">{rec.medicines}</p>
                    </div>
                    <div className="text-xs text-slate-700">
                      <strong>Diagnostics / PACS:</strong> {rec.labSummary}{' '}
                      {rec.pacsLink ? `• Ref: ${rec.pacsLink}` : ''}
                    </div>
                    <div className="text-xs text-emerald-800 font-semibold">
                      Follow-up: {rec.nextFollowup}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </section>
      )}

      {/* ==================== 4. IPD 100-BED LIVE TRACKER ==================== */}
      {activeTab === 'ipd' && (
        <section className="max-w-7xl mx-auto px-4 py-8 space-y-6 print:hidden animate-fade-up">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0b2b4c]">
                IPD Ward & Bed Availability ({HOSPITAL_INFO.totalBedCapacity}-Bedded Facility)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Real-time ward status for Critical ICU, Level 3 NICU, VIP Suite, Private & General
                wards.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-xl">
                Available: {bedSummary.available}
              </span>
              <span className="bg-red-100 text-red-800 px-3 py-1.5 rounded-xl">
                Occupied: {bedSummary.occupied}
              </span>
              <span className="bg-amber-100 text-amber-900 px-3 py-1.5 rounded-xl">
                Cleaning: {bedSummary.cleaning}
              </span>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {wardOptions.map((ward) => (
              <button
                key={ward}
                onClick={() => setWardFilter(ward)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer ${
                  wardFilter === ward
                    ? 'bg-[#0b2b4c] text-white'
                    : 'bg-white text-slate-700 border border-slate-300'
                }`}
              >
                {ward}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredBeds.map((bed) => (
              <div
                key={bed.code}
                className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-extrabold text-sm text-[#0b2b4c]">
                      {bed.code}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        bed.status === 'Available'
                          ? 'bg-emerald-100 text-emerald-800'
                          : bed.status === 'Occupied'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {bed.status}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-teal-700 mt-1">{bed.ward}</div>
                  <div className="text-xs text-slate-500 mt-0.5">₹{bed.ratePerDay} / day</div>

                  {bed.status === 'Occupied' && (
                    <div className="mt-2.5 bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs">
                      <div className="font-bold text-slate-900">{bed.patientName}</div>
                      <div className="text-[11px] text-slate-500">{bed.uhid}</div>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100">
                  {bed.status === 'Available' && (
                    <button
                      onClick={() => {
                        setAdmitForm({ patientName: '', uhid: '' });
                        setAdmitModal({ open: true, bedCode: bed.code });
                      }}
                      className="w-full bg-[#0b2b4c] hover:bg-teal-700 text-white text-xs font-bold py-2 rounded-lg cursor-pointer"
                    >
                      Admit Patient
                    </button>
                  )}
                  {bed.status === 'Occupied' && (
                    <button
                      onClick={() => handleDischargeBed(bed.code)}
                      className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2 rounded-lg cursor-pointer"
                    >
                      Discharge Bed
                    </button>
                  )}
                  {bed.status === 'Cleaning' && (
                    <button
                      onClick={() => handleMarkBedReady(bed.code)}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 rounded-lg cursor-pointer"
                    >
                      Mark Ready
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ==================== 5. DIAGNOSTICS & PACS ==================== */}
      {activeTab === 'diagnostics' && (
        <section className="max-w-6xl mx-auto px-4 py-8 space-y-6 print:hidden animate-fade-up">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0b2b4c]">
              Diagnostics & PACS Imaging Desk
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Publish pathology, 64-slice CT, ultrasound, 2D Echo, and PACS study references for
              doctors & patients.
            </p>
          </div>

          <form
            onSubmit={handleAddLabReport}
            className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Patient Name *
              </label>
              <input
                type="text"
                required
                value={labForm.patientName}
                onChange={(e) => setLabForm({ ...labForm, patientName: e.target.value })}
                placeholder="Patient full name"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={labForm.phone}
                onChange={(e) => setLabForm({ ...labForm, phone: e.target.value })}
                placeholder="10-digit mobile"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Modality
              </label>
              <select
                value={labForm.modality}
                onChange={(e) => setLabForm({ ...labForm, modality: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
              >
                <option>64-Slice CT Scan</option>
                <option>Ultrasound & PACS</option>
                <option>Digital X-Ray (PACS)</option>
                <option>2D Echo / TMT</option>
                <option>Pathology Lab</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Test / Scan Name *
              </label>
              <input
                type="text"
                required
                value={labForm.testName}
                onChange={(e) => setLabForm({ ...labForm, testName: e.target.value })}
                placeholder="e.g., NCCT Head / CBC & LFT"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                PACS Study ID
              </label>
              <input
                type="text"
                value={labForm.pacsCode}
                onChange={(e) => setLabForm({ ...labForm, pacsCode: e.target.value })}
                placeholder="e.g., PACS-9012"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                UHID (Optional)
              </label>
              <input
                type="text"
                value={labForm.uhid}
                onChange={(e) => setLabForm({ ...labForm, uhid: e.target.value })}
                placeholder="UHID-2026"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Report Findings / Impression *
              </label>
              <input
                type="text"
                required
                value={labForm.summary}
                onChange={(e) => setLabForm({ ...labForm, summary: e.target.value })}
                placeholder="Clinical findings & PACS availability note"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                Publish Lab / PACS Report
              </button>
            </div>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {labReports.map((lab) => (
              <div
                key={lab.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200 px-2.5 py-0.5 rounded-full">
                    {lab.pacsCode}
                  </span>
                  <span className="text-xs text-slate-500">{lab.date}</span>
                </div>
                <h3 className="font-bold text-base text-[#0b2b4c]">
                  {lab.testName} ({lab.modality})
                </h3>
                <div className="text-xs text-slate-700 font-semibold">
                  Patient: {lab.patientName} • {lab.phone} • {lab.uhid}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{lab.summary}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ==================== 6. BILLING & CASHLESS DESK ==================== */}
      {activeTab === 'billing' && (
        <section className="max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fade-up">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0b2b4c]">
                Billing, Invoices & Ayushman / TPA Desk
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Generate itemized OPD, diagnostics, maternity package, and cashless insurance bills.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs print:hidden">
              <span className="text-slate-500">Total Billed: </span>
              <strong className="text-[#0b2b4c] text-sm">
                ₹{totalBillingAmount.toLocaleString('en-IN')}
              </strong>
            </div>
          </div>

          <form
            onSubmit={handleCreateBill}
            className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 print:hidden"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Patient Name *
              </label>
              <input
                type="text"
                required
                value={billForm.patientName}
                onChange={(e) => setBillForm({ ...billForm, patientName: e.target.value })}
                placeholder="Patient name"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={billForm.phone}
                onChange={(e) => setBillForm({ ...billForm, phone: e.target.value })}
                placeholder="10-digit mobile"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Billing Category
              </label>
              <select
                value={billForm.category}
                onChange={(e) => setBillForm({ ...billForm, category: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
              >
                <option>OPD & Diagnostics</option>
                <option>Maternity Package</option>
                <option>IPD & Ward Stay</option>
                <option>Surgery & Procedure</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Particulars / Services *
              </label>
              <input
                type="text"
                required
                value={billForm.itemsSummary}
                onChange={(e) => setBillForm({ ...billForm, itemsSummary: e.target.value })}
                placeholder="e.g., Cardiology OPD + 2D Echo + ECG"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Amount (₹) *
              </label>
              <input
                type="number"
                required
                min="0"
                value={billForm.amount}
                onChange={(e) => setBillForm({ ...billForm, amount: e.target.value })}
                placeholder="e.g., 1800"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Payment / Cashless Mode
              </label>
              <select
                value={billForm.paymentMode}
                onChange={(e) => setBillForm({ ...billForm, paymentMode: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
              >
                <option>UPI / Cash</option>
                <option>Ayushman Bharat (PM-JAY)</option>
                <option>Health Insurance / TPA</option>
                <option>Card</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Settlement Status
              </label>
              <select
                value={billForm.status}
                onChange={(e) => setBillForm({ ...billForm, status: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
              >
                <option>Paid</option>
                <option>Cashless Approved</option>
                <option>Pending TPA</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
              >
                Generate Invoice
              </button>
            </div>
          </form>

          {(printableBill || bills[0]) && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              {(() => {
                const inv = printableBill || bills[0];
                return (
                  <>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <span className="font-mono font-extrabold text-[#0b2b4c] text-base">
                          {inv.invoiceNo}
                        </span>
                        <span className="ml-2 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {inv.status}
                        </span>
                      </div>
                      <button
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-950 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg print:hidden cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Print Receipt
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700">
                      <div>
                        <strong>Patient:</strong> {inv.patientName} ({inv.uhid})
                      </div>
                      <div>
                        <strong>Mode:</strong> {inv.paymentMode}
                      </div>
                      <div>
                        <strong>Date:</strong> {inv.date}
                      </div>
                    </div>
                    <div className="text-sm text-slate-800">
                      <strong>{inv.category}:</strong> {inv.itemsSummary}
                    </div>
                    <div className="text-lg font-extrabold text-[#0b2b4c]">
                      Total: ₹{Number(inv.amount).toLocaleString('en-IN')}
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </section>
      )}

      {/* ==================== 7. PATIENT PORTAL (OTP) ==================== */}
      {activeTab === 'patient' && (
        <section className="max-w-4xl mx-auto px-4 py-8 space-y-6 print:hidden animate-fade-up">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0b2b4c]">
              Patient Portal — Prescriptions, PACS Labs & Bills
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Verify your 10-digit mobile number via OTP to view prescriptions, scan reports, and
              invoices.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <form onSubmit={handleSendOtp} className="flex flex-col sm:flex-row gap-2">
              <input
                type="tel"
                required
                value={otpPhone}
                onChange={(e) => setOtpPhone(e.target.value)}
                placeholder="Enter 10-digit mobile number (e.g., 9826033344)"
                className="flex-1 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold px-4 py-2.5 rounded-xl text-sm cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Send OTP
              </button>
            </form>

            {generatedOtp && !verifiedPhone && (
              <form
                onSubmit={handleVerifyOtp}
                className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100"
              >
                <input
                  type="text"
                  required
                  value={enteredOtp}
                  onChange={(e) => setEnteredOtp(e.target.value)}
                  placeholder="Enter 4-digit OTP"
                  className="flex-1 border border-slate-300 rounded-xl px-3.5 py-2 text-sm font-mono"
                />
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-xl text-sm cursor-pointer"
                >
                  Verify & View Records
                </button>
              </form>
            )}

            {otpMessage && (
              <p className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-3.5 py-2">
                {otpMessage}
              </p>
            )}
          </div>

          {verifiedPhone && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="font-bold text-[#0b2b4c] text-base">Digital Prescriptions</h3>
                {patientRecords.map((rec) => (
                  <div
                    key={rec.id}
                    className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-[#0b2b4c]">
                        {rec.diagnosis} — {rec.doctorName}
                      </h4>
                      <span className="text-xs text-slate-500">{rec.date}</span>
                    </div>
                    <p className="text-xs text-slate-700">
                      <strong>Medicines:</strong> {rec.medicines}
                    </p>
                    <p className="text-xs text-slate-600">
                      <strong>Diagnostics:</strong> {rec.labSummary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-[#0b2b4c] text-base">Lab & PACS Imaging Reports</h3>
                {patientLabs.map((lab) => (
                  <div
                    key={lab.id}
                    className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <strong className="text-[#0b2b4c]">{lab.testName}</strong> ({lab.modality}) —{' '}
                      <span>{lab.summary}</span>
                    </div>
                    <span className="font-mono font-bold text-teal-800 shrink-0">
                      {lab.pacsCode}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-[#0b2b4c] text-base">Invoices & Cashless Summary</h3>
                {patientBills.map((inv) => (
                  <div
                    key={inv.id}
                    className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <strong className="font-mono text-[#0b2b4c]">{inv.invoiceNo}</strong> •{' '}
                      {inv.itemsSummary} ({inv.paymentMode})
                    </div>
                    <strong className="text-sm text-[#0b2b4c]">
                      ₹{Number(inv.amount).toLocaleString('en-IN')}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Footer — Reference Style with Social Links */}
      <footer id="contact" className="print:hidden">
        {/* Upper Brand Band */}
        <div className="bg-[#0066b2] text-white py-10">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4 space-y-3">
              <div className="bg-white rounded-xl px-3 py-2 inline-flex items-center gap-2">
                <img
                  src={LOGO_SRC}
                  alt="LNM Hospital Logo"
                  className="h-8 w-auto object-contain"
                />
                <span className="font-extrabold text-[#0b2b4c] text-sm">
                  {HOSPITAL_INFO.nameEn}
                </span>
              </div>
              <p className="text-xs text-sky-100 leading-relaxed">
                {HOSPITAL_INFO.fullNameEn} • {HOSPITAL_INFO.addressEn}
              </p>
              <div className="text-xs space-y-1 text-white/95">
                <div>Emergency 24/7: {HOSPITAL_INFO.phone}</div>
                <div>
                  Ambulance ({AMBULANCE_DESK.incharge}): {AMBULANCE_DESK.phone}
                </div>
                <div>Email: {HOSPITAL_INFO.email}</div>
              </div>
            </div>

            <div className="md:col-span-4 space-y-4">
              <div>
                <div className="text-sm font-bold">Subscribe to LNM Health Updates</div>
                <p className="text-xs text-sky-100 mt-1">
                  OPD camps, maternity tips & emergency alerts via WhatsApp/Email.
                </p>
                <button
                  type="button"
                  onClick={() => openBooking({ deptLabel: 'Health Camp / Updates' })}
                  className="mt-3 bg-white text-[#0066b2] hover:bg-sky-50 font-bold text-xs px-4 py-2.5 rounded cursor-pointer"
                >
                  Book OPD / Stay Updated
                </button>
              </div>

              <div className="border-t border-white/25 pt-4">
                <div className="text-sm font-bold mb-3">Follow LNM Hospital</div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://www.facebook.com/lnmhospital"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-9 h-9 rounded-full bg-white text-[#0066b2] hover:scale-105 transition flex items-center justify-center font-extrabold text-sm"
                  >
                    f
                  </a>
                  <a
                    href="https://www.instagram.com/lnmhospital"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-lg border-2 border-white text-white hover:bg-white hover:text-[#0066b2] transition flex items-center justify-center text-xs font-bold"
                  >
                    IG
                  </a>
                  <a
                    href="https://www.youtube.com/@lnmhospital"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="w-9 h-9 rounded-lg bg-white text-[#0066b2] hover:scale-105 transition flex items-center justify-center text-xs font-extrabold"
                  >
                    ▶
                  </a>
                  <a
                    href="https://x.com/lnmhospital"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                    className="w-9 h-9 rounded-lg border border-white/60 text-white hover:bg-white hover:text-[#0066b2] transition flex items-center justify-center text-sm font-bold"
                  >
                    𝕏
                  </a>
                  <a
                    href="https://www.linkedin.com/company/lnmhospital"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-9 h-9 rounded-lg text-white hover:bg-white/15 transition flex items-center justify-center text-base font-extrabold"
                  >
                    in
                  </a>
                  <a
                    href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="px-3 h-9 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition inline-flex items-center gap-1.5 text-xs font-bold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 space-y-3 text-xs">
              <div className="text-sm font-bold">Hospital Services & Portals</div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sky-100">
                <button
                  type="button"
                  onClick={() => handleTabChange('portal')}
                  className="hover:underline cursor-pointer"
                >
                  Patient PWA
                </button>
                <button
                  type="button"
                  onClick={() => handleTabChange('patient')}
                  className="hover:underline cursor-pointer"
                >
                  My Portal (OTP)
                </button>
                <button
                  type="button"
                  onClick={() => handleTabChange('ipd')}
                  className="hover:underline cursor-pointer"
                >
                  IPD Beds
                </button>
                <button
                  type="button"
                  onClick={() => handleTabChange('diagnostics')}
                  className="hover:underline cursor-pointer"
                >
                  Lab & PACS
                </button>
                <a href="#videos" className="hover:underline">
                  Video Gallery
                </a>
                <a href="#location-map" className="hover:underline">
                  Location Map
                </a>
              </div>
              <p className="text-sky-100/90 pt-2">
                Ayushman Bharat & major health insurances accepted for cashless treatment.
              </p>
            </div>
          </div>
        </div>

        {/* Lower Policies & Copyright Strip */}
        <div className="bg-[#0b2b4c] text-slate-200 py-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 space-y-3 text-xs">
            <div className="font-bold text-white">Site Information & Policies</div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sky-200">
              <a href={`mailto:${HOSPITAL_INFO.helpdeskEmail}`} className="hover:underline">
                Send Feedback
              </a>
              <a href="#departments" className="hover:underline">
                Departments
              </a>
              <a href="#packages" className="hover:underline">
                Maternity Packages
              </a>
              <a href="#contact" className="hover:underline">
                Privacy & Cashless Policy
              </a>
            </div>
            <div className="text-slate-400 pt-1">
              © 2026 {HOSPITAL_INFO.nameEn}. NABH Accredited.
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Sticky Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 grid grid-cols-3 md:hidden shadow-lg print:hidden">
        <a
          href={`tel:${AMBULANCE_DESK.phone}`}
          className="flex flex-col items-center justify-center py-2.5 text-xs font-bold text-red-600 border-r border-slate-200"
        >
          <Ambulance className="w-4 h-4 mb-0.5" />
          Ambulance
        </a>

        <a
          href={`https://wa.me/${AMBULANCE_DESK.whatsapp}?text=${encodeURIComponent(
            `Emergency Ambulance Request — Contact: ${AMBULANCE_DESK.incharge}`
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-xs font-bold text-emerald-700 border-r border-slate-200"
        >
          <MessageCircle className="w-4 h-4 mb-0.5" />
          {t.whatsapp}
        </a>

        <button
          onClick={() => openBooking({ deptLabel: 'General OPD' })}
          className="flex flex-col items-center justify-center py-2.5 text-xs font-bold bg-[#0b2b4c] text-white"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          {t.bookOpdShort}
        </button>
      </div>

      {/* Video Theater Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-slate-950 text-white border border-white/15 rounded-2xl max-w-2xl w-full p-5 relative space-y-3 animate-fade-up">
            <button
              onClick={() => setActiveVideoModal(null)}
              className="absolute top-4 right-4 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold pr-8">{activeVideoModal.titleEn}</h3>
            <div className="aspect-video rounded-xl overflow-hidden bg-black">
              <iframe
                src={activeVideoModal.embedUrl}
                title={activeVideoModal.titleEn}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="text-xs text-slate-300">{activeVideoModal.subtitleEn}</p>
          </div>
        </div>
      )}

      {/* Ambulance Pickup Request Modal */}
      {ambulanceModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative space-y-4 animate-fade-up">
            <button
              onClick={() => setAmbulanceModalOpen(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!ambDispatched ? (
              <form onSubmit={handleAmbulanceDispatch} className="space-y-3.5">
                <div>
                  <h3 className="text-xl font-bold text-[#0b2b4c]">
                    Ambulance Dispatch Request
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    In-Charge: <strong>{AMBULANCE_DESK.incharge}</strong> •{' '}
                    <strong className="text-red-600">{AMBULANCE_DESK.phone}</strong>
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Caller / Patient Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={ambForm.callerName}
                    onChange={(e) => setAmbForm({ ...ambForm, callerName: e.target.value })}
                    placeholder="Enter name"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    value={ambForm.callerPhone}
                    onChange={(e) => setAmbForm({ ...ambForm, callerPhone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pickup Address / Landmark *
                  </label>
                  <input
                    type="text"
                    required
                    value={ambForm.pickupLocation}
                    onChange={(e) => setAmbForm({ ...ambForm, pickupLocation: e.target.value })}
                    placeholder="Area, road, or landmark in Narsinghpur"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Emergency Category
                  </label>
                  <select
                    value={ambForm.emergencyType}
                    onChange={(e) => setAmbForm({ ...ambForm, emergencyType: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
                  >
                    <option>Cardiac / Trauma Emergency</option>
                    <option>Maternity / NICU Transfer</option>
                    <option>General Patient Pickup</option>
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  <button
                    type="submit"
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
                  >
                    Log Dispatch Request
                  </button>
                  <a
                    href={ambulanceWhatsappUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-sm text-center"
                  >
                    Send on WhatsApp
                  </a>
                </div>
              </form>
            ) : (
              <div className="text-center space-y-3 py-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900">
                  Dispatch Request Logged ({ambDispatched.dispatchId})
                </h4>
                <p className="text-xs text-slate-600">
                  In-Charge: <strong>{ambDispatched.incharge}</strong> ({ambDispatched.inchargePhone})
                  <br />
                  Pickup: <strong>{ambDispatched.pickupLocation}</strong>
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <a
                    href={`tel:${AMBULANCE_DESK.phone}`}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-xs sm:text-sm text-center"
                  >
                    Call {AMBULANCE_DESK.phone}
                  </a>
                  <a
                    href={ambulanceWhatsappUrl(ambDispatched)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs sm:text-sm text-center"
                  >
                    Alert on WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* IPD Admit Modal */}
      {admitModal.open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 relative space-y-4 animate-fade-up">
            <button
              onClick={() => setAdmitModal({ open: false, bedCode: '' })}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-[#0b2b4c]">
              Admit Patient — {admitModal.bedCode}
            </h3>
            <form onSubmit={handleAdmitPatient} className="space-y-3">
              <input
                type="text"
                required
                value={admitForm.patientName}
                onChange={(e) => setAdmitForm({ ...admitForm, patientName: e.target.value })}
                placeholder="Patient full name"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                value={admitForm.uhid}
                onChange={(e) => setAdmitForm({ ...admitForm, uhid: e.target.value })}
                placeholder="UHID (optional)"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
              >
                Confirm Admission
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Staff Access Modal */}
      {staffLoginModal.open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 relative space-y-4 animate-fade-up">
            <button
              onClick={() => setStaffLoginModal({ open: false, targetTab: 'reception' })}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-[#0b2b4c] font-bold text-lg">
              <Lock className="w-5 h-5 text-teal-600" />
              <span>Authorized Staff Access</span>
            </div>
            <p className="text-xs text-slate-600">
              Enter your assigned Hospital Staff ID and 4-digit Access PIN.
            </p>
            <form onSubmit={handleStaffLogin} className="space-y-3">
              <input
                type="text"
                required
                value={staffIdInput}
                onChange={(e) => setStaffIdInput(e.target.value)}
                placeholder="Staff ID (e.g., LNM-REC-01)"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-mono uppercase"
              />
              <input
                type="password"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="4-digit Access PIN"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-mono"
              />
              {authError && <p className="text-xs text-red-600 font-semibold">{authError}</p>}
              <button
                type="submit"
                className="w-full bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
              >
                Unlock Workspace
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Department Modal */}
      {activeDeptModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative animate-fade-up">
            <button
              onClick={() => setActiveDeptModal(null)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-[#0b2b4c]">
              {lang === 'en' ? activeDeptModal.nameEn : activeDeptModal.nameHi}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {lang === 'en' ? activeDeptModal.subEn : activeDeptModal.subHi}
            </p>

            <ul className="mt-4 space-y-2">
              {activeDeptModal.treatments.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-slate-800 bg-slate-50 px-3 py-2 rounded-lg"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                const deptName = activeDeptModal.nameEn;
                setActiveDeptModal(null);
                openBooking({ deptLabel: deptName });
              }}
              className="mt-5 w-full bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
            >
              {t.bookOpd}
            </button>
          </div>
        </div>
      )}

      {/* Virtual Tour Modal */}
      {tourModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative space-y-4 animate-fade-up">
            <button
              onClick={() => setTourModalOpen(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-[#0b2b4c]">{t.virtualTour}</h3>
            <img
              src={HOSPITAL_IMG_SRC}
              alt="Laxmi Narayan Memorial Hospital"
              className="w-full h-44 object-cover rounded-xl animate-photo-in"
            />
            <p className="text-xs text-slate-600 leading-relaxed">
              Explore {HOSPITAL_INFO.fullNameEn} at {HOSPITAL_INFO.addressEn} — 100+ beds,
              Level 3 NICU, PACS-enabled OPD, modular OTs, and VIP maternity suites.
            </p>
            <div className="flex gap-2 pt-2">
              <a
                href="https://www.lnmhospital.com/#"
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-xs sm:text-sm text-center"
              >
                Open Official Site
              </a>
              <button
                onClick={() => setTourModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OPD Booking Modal */}
      {bookingModal.open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative animate-fade-up">
            <button
              onClick={() => setBookingModal({ ...bookingModal, open: false })}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!bookingSuccess ? (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#0b2b4c]">{t.bookAppointment}</h3>
                  <p className="text-xs text-teal-700 font-semibold mt-0.5">
                    {bookingModal.doctorName ||
                      bookingModal.packageName ||
                      bookingModal.deptLabel}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Patient Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.patientName}
                    onChange={(e) =>
                      setFormData({ ...formData, patientName: e.target.value })
                    }
                    placeholder="Enter full name"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="10-digit mobile"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                {liveFollowupInfo.eligible && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl px-3 py-2 flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 shrink-0" />
                    <span>{liveFollowupInfo.reason}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Payment / Card
                  </label>
                  <select
                    value={formData.insuranceType}
                    onChange={(e) =>
                      setFormData({ ...formData, insuranceType: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
                  >
                    <option>Cash / Self</option>
                    <option>Ayushman Bharat (PM-JAY)</option>
                    <option>Health Insurance / TPA</option>
                  </select>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-[#0b2b4c] hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
                  >
                    Confirm Token
                  </button>
                  <a
                    href={whatsappBookingUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-sm text-center"
                  >
                    Book on WhatsApp
                  </a>
                </div>
              </form>
            ) : (
              <div className="text-center space-y-3 py-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900">OPD Token Generated</h4>
                <div className="bg-slate-100 rounded-xl py-2 px-4 inline-block font-mono font-bold text-base text-[#0b2b4c]">
                  Token: {bookingSuccess.token}
                </div>
                <p className="text-xs text-slate-600">
                  Patient: <strong>{bookingSuccess.patientName}</strong> •{' '}
                  <strong>{bookingSuccess.doctorName}</strong> ({bookingSuccess.date})
                </p>
                {bookingSuccess.isFreeFollowup && (
                  <div className="text-xs font-bold text-emerald-700">
                    5-Day Free Follow-up Applied (Fee: ₹0)
                  </div>
                )}
                <a
                  href={whatsappBookingUrl(bookingSuccess)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Token on WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}