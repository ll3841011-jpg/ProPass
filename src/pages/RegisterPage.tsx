import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  FileCheck2,
  ImagePlus,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  AvailabilityStatus,
  CertificationItem,
  PortfolioItem,
  ProfessionCategory,
  ProfessionalProfile,
  SkillItem,
  SkillLevel,
  WorkExperienceItem,
} from '../types/propass';
import { useProPass } from '../context/ProPassContext';
import {
  generateAvatarSvg,
  generateCertificatePreviewSvg,
  generatePortfolioSvg,
  readFileAsDataUrl,
} from '../utils/visuals';

const STEPS = [
  'Personal Details',
  'Professional Details',
  'Skills',
  'Certifications',
  'Portfolio & Experience',
  'Review & Submit',
];

const PROFESSIONS: ProfessionCategory[] = [
  'Electrician',
  'Plumber',
  'Mechanic',
  'AC Technician',
  'Carpenter',
  'Painter',
  'Welder',
  'Appliance Repair',
  'Construction',
  'Solar Technician',
];

const SUGGESTED_SKILLS: Record<string, string[]> = {
  Electrician: ['3-Phase Wiring', 'MCB/RCCB Panel Setup', 'Inverter & Backup', 'Earthing Audit', 'Smart Switches'],
  Plumber: ['CPVC/PPR Piping', 'Bathroom Fittings', 'Leak Detection', 'Pressure Pumps', 'Drain Cleaning'],
  Mechanic: ['OBD-II Diagnostics', 'Engine Tune-Up', 'Brake & Clutch Overhaul', 'AC Gas Refill', 'Battery Service'],
  'AC Technician': ['Split AC Installation', 'Inverter PCB Repair', 'R32/R410A Charging', 'Jet Foam Wash', 'VRF Service'],
  Carpenter: ['Modular Kitchen', 'Wardrobe Joinery', 'Smart Lock Fitting', 'Door & Hinges', 'Polishing'],
  Painter: ['Interior Emulsion', 'Exterior Elastomeric', 'Waterproofing', 'Texture Finish', 'Wood Polish'],
  Welder: ['TIG Welding', 'MIG Welding', 'MS Gate Fabrication', 'SS Railing', 'Structural Truss'],
  'Appliance Repair': ['Washing Machine', 'Inverter Refrigerator', 'Microwave Oven', 'RO Purifier', 'Geyser'],
  Construction: ['Tile & Marble Laying', 'Plaster & Masonry', 'Epoxy Grouting', 'Waterproofing', 'Renovation'],
  'Solar Technician': ['On-Grid Solar PV', 'Hybrid Inverter Setup', 'DC Stringing', 'Net Metering', 'Panel Cleaning'],
};

export const RegisterPage: React.FC = () => {
  const { registerProfessional } = useProPass();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);

  // Step 1: Personal
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  // Step 2: Professional
  const [profession, setProfession] = useState<ProfessionCategory>('Electrician');
  const [specialization, setSpecialization] = useState('');
  const [yearsExperience, setYearsExperience] = useState(4);
  const [city, setCity] = useState('Jaipur');
  const [serviceAreasText, setServiceAreasText] = useState('Vaishali Nagar, C-Scheme');
  const [availability, setAvailability] = useState<AvailabilityStatus>('Available Now');
  const [hourlyRate, setHourlyRate] = useState('₹450 / visit');
  const [about, setAbout] = useState('');

  // Step 3: Skills
  const [skills, setSkills] = useState<SkillItem[]>([
    { id: 'sk-init-1', name: '3-Phase Wiring', level: 'Advanced' },
  ]);
  const [customSkill, setCustomSkill] = useState('');
  const [customSkillLevel, setCustomSkillLevel] = useState<SkillLevel>('Advanced');

  // Step 4: Certifications
  const [certifications, setCertifications] = useState<CertificationItem[]>([]);
  const [certName, setCertName] = useState('');
  const [certAuthority, setCertAuthority] = useState('');
  const [certIssueDate, setCertIssueDate] = useState('2023-06-01');
  const [certExpiryDate, setCertExpiryDate] = useState('');
  const [certDocName, setCertDocName] = useState('');
  const [certPreviewUrl, setCertPreviewUrl] = useState('');

  // Step 5: Portfolio & Experience
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [projTitle, setProjTitle] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projImageUrl, setProjImageUrl] = useState('');

  const [experience, setExperience] = useState<WorkExperienceItem[]>([]);
  const [expRole, setExpRole] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expDuration, setExpDuration] = useState('2021 – Present');
  const [expDesc, setExpDesc] = useState('');

  const [error, setError] = useState('');

  const handlePhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void,
    fileNameSetter?: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (fileNameSetter) fileNameSetter(file.name);
    if (file.type.startsWith('image/')) {
      const data = await readFileAsDataUrl(file);
      setter(data);
    } else {
      setter(generateCertificatePreviewSvg(certName || file.name, certAuthority || 'Uploaded Document'));
    }
  };

  const toggleSuggestedSkill = (name: string) => {
    const exists = skills.find((s) => s.name === name);
    if (exists) {
      setSkills(skills.filter((s) => s.name !== name));
    } else {
      setSkills([...skills, { id: `sk-${Date.now()}-${name}`, name, level: 'Advanced' }]);
    }
  };

  const addCustomSkill = () => {
    if (!customSkill.trim()) return;
    setSkills([
      ...skills,
      { id: `sk-${Date.now()}`, name: customSkill.trim(), level: customSkillLevel },
    ]);
    setCustomSkill('');
  };

  const addCertificationItem = () => {
    if (!certName.trim() || !certAuthority.trim()) return;
    const item: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: certName.trim(),
      issuingAuthority: certAuthority.trim(),
      issueDate: certIssueDate,
      expiryDate: certExpiryDate || undefined,
      documentName: certDocName || `${certName.toLowerCase().replace(/\s+/g, '-')}.pdf`,
      documentPreviewUrl:
        certPreviewUrl || generateCertificatePreviewSvg(certName.trim(), certAuthority.trim()),
      status: 'pending',
    };
    setCertifications([...certifications, item]);
    setCertName('');
    setCertAuthority('');
    setCertDocName('');
    setCertPreviewUrl('');
  };

  const addPortfolioWork = () => {
    if (!projTitle.trim()) return;
    const item: PortfolioItem = {
      id: `port-${Date.now()}`,
      title: projTitle.trim(),
      category: profession,
      description: projDesc.trim() || 'Completed installation & testing.',
      imageUrl: projImageUrl || generatePortfolioSvg(projTitle.trim(), profession, '#2864DC', portfolio.length),
      completedAt: new Date().toISOString().slice(0, 10),
      location: city,
    };
    setPortfolio([...portfolio, item]);
    setProjTitle('');
    setProjDesc('');
    setProjImageUrl('');
  };

  const addExperienceItem = () => {
    if (!expRole.trim() || !expOrg.trim()) return;
    setExperience([
      ...experience,
      {
        id: `exp-${Date.now()}`,
        role: expRole.trim(),
        organization: expOrg.trim(),
        duration: expDuration.trim(),
        description: expDesc.trim() || 'Field execution and customer support.',
      },
    ]);
    setExpRole('');
    setExpOrg('');
    setExpDesc('');
  };

  const validateStep = (): boolean => {
    setError('');
    if (step === 0) {
      if (!fullName.trim() || !phone.trim() || !email.trim() || !password.trim()) {
        setError('Please complete all required personal details before continuing.');
        return false;
      }
    }
    if (step === 1) {
      if (!specialization.trim() || !city.trim()) {
        setError('Please enter your specialization and city.');
        return false;
      }
    }
    if (step === 2 && skills.length === 0) {
      setError('Please select or add at least one skill.');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const handleSubmit = () => {
    const slugBase = fullName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const username = `${slugBase}-${profession.toLowerCase().replace(/\s+/g, '-')}`;
    const hasDocs = certifications.length > 0;

    const newProfile: ProfessionalProfile = {
      id: `pro-${Date.now()}`,
      username,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      profession,
      specialization: specialization.trim(),
      tagline: `${profession} • ${specialization.trim()}`,
      about:
        about.trim() ||
        `Skilled ${profession} based in ${city} with ${yearsExperience} years of practical experience.`,
      yearsExperience: Number(yearsExperience) || 1,
      city: city.trim(),
      serviceAreas: serviceAreasText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      availability,
      hourlyRate,
      avatar: avatarUrl || generateAvatarSvg(fullName.trim(), 2),
      verificationLevel: hasDocs ? 2 : 1,
      verificationStatus: 'pending',
      verificationNote: 'Newly submitted ProPass profile awaiting admin verification review.',
      completedProjects: portfolio.length,
      profileViews: 1,
      rating: 5.0,
      reviewCount: 0,
      joinedDate: new Date().toISOString().slice(0, 10),
      accountStatus: 'active',
      skills,
      certifications,
      portfolio:
        portfolio.length > 0
          ? portfolio
          : [
              {
                id: `port-default-${Date.now()}`,
                title: `${profession} Sample Work Record`,
                category: profession,
                description: specialization.trim(),
                imageUrl: generatePortfolioSvg(`${profession} Sample Work`, profession, '#13B8A6', 0),
                completedAt: new Date().toISOString().slice(0, 10),
                location: city,
              },
            ],
      experience,
      checklist: {
        identitySubmitted: true,
        documentsSubmitted: hasDocs,
        skillsReviewed: false,
        adminApproved: false,
      },
      isDemoData: true,
    };

    registerProfessional(newProfile);
    navigate('/dashboard');
  };

  const suggested = SUGGESTED_SKILLS[profession] || SUGGESTED_SKILLS.Electrician;

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9FAF8] px-3 py-1 text-xs font-semibold text-[#0B7469]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#13B8A6]" />
            ProPass Onboarding
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
            Create Your Verified Professional Identity
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Complete the 6-step profile builder to receive your unique ProPass URL and verification
            status.
          </p>
        </div>

        {/* Stepper Progress Indicator */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-3">
            <span>
              Step {step + 1} of {STEPS.length}: <strong className="text-[#142B4A]">{STEPS[step]}</strong>
            </span>
            <span>{Math.round(((step + 1) / STEPS.length) * 100)}%</span>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {STEPS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => idx <= step && setStep(idx)}
                className="text-left group"
              >
                <div
                  className={`h-2 rounded-full transition-colors ${
                    idx < step
                      ? 'bg-[#13B8A6]'
                      : idx === step
                      ? 'bg-[#2864DC]'
                      : 'bg-slate-200'
                  }`}
                />
                <span
                  className={`hidden sm:block mt-1.5 text-[11px] truncate ${
                    idx === step ? 'font-bold text-[#142B4A]' : 'text-slate-400'
                  }`}
                >
                  {idx + 1}. {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card">
          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          {/* STEP 1: PERSONAL DETAILS */}
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-[#142B4A]">Step 1: Personal Details</h2>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-xl bg-[#F5F7FA] p-4 border border-slate-200/80">
                <img
                  src={avatarUrl || generateAvatarSvg(fullName || 'Pro Pass', 2)}
                  alt="Avatar Preview"
                  className="h-16 w-16 rounded-2xl border border-slate-200 bg-white object-cover"
                />
                <div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#142B4A] hover:bg-slate-50">
                    <Upload className="h-3.5 w-3.5 text-[#2864DC]" />
                    Upload Profile Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(e, setAvatarUrl)}
                    />
                  </label>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Optional — a crisp professional avatar is auto-generated if left blank.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    required
                    placeholder="e.g. Mahesh Saini"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    required
                    placeholder="+91 98290 12345"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="mahesh@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Password *</label>
                  <input
                    type="password"
                    required
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PROFESSIONAL DETAILS */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#142B4A]">Step 2: Professional Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Profession</label>
                  <select
                    value={profession}
                    onChange={(e) => setProfession(e.target.value as ProfessionCategory)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-[#2864DC] focus:outline-none"
                  >
                    {PROFESSIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={yearsExperience}
                    onChange={(e) => setYearsExperience(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Specialization *
                  </label>
                  <input
                    placeholder="e.g. Industrial Control Panels, Smart Home Wiring & Inverter Setup"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">City *</label>
                  <input
                    placeholder="e.g. Jaipur"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Service Areas (comma separated)
                  </label>
                  <input
                    value={serviceAreasText}
                    onChange={(e) => setServiceAreasText(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Availability</label>
                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-[#2864DC] focus:outline-none"
                  >
                    <option>Available Now</option>
                    <option>Available This Week</option>
                    <option>Booked Until Next Week</option>
                    <option>Emergency Only</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Standard Visit / Inspection Rate
                  </label>
                  <input
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Professional Bio / About
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe your tools, safety practices, and project experience..."
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: SKILLS */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-[#142B4A]">Step 3: Skills & Proficiency</h2>

              <div>
                <p className="text-xs font-semibold text-slate-600 mb-2">
                  Suggested Skills for {profession} (Click to toggle)
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggested.map((name) => {
                    const selected = skills.some((s) => s.name === name);
                    return (
                      <button
                        key={name}
                        type="button"
                        onClick={() => toggleSuggestedSkill(name)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors ${
                          selected
                            ? 'bg-[#142B4A] text-white border-[#142B4A]'
                            : 'bg-[#F5F7FA] text-slate-700 border-slate-200 hover:border-[#2864DC]'
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5 text-[#13B8A6]" />}
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4">
                <p className="text-xs font-semibold text-[#142B4A] mb-2">Add Custom Skill</p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    placeholder="Enter custom skill name..."
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                  <select
                    value={customSkillLevel}
                    onChange={(e) => setCustomSkillLevel(e.target.value as SkillLevel)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Master</option>
                  </select>
                  <button
                    type="button"
                    onClick={addCustomSkill}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#2864DC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F52BD]"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-600 mb-2">
                  Selected Skills ({skills.length})
                </p>
                <div className="space-y-2">
                  {skills.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5"
                    >
                      <span className="text-sm font-semibold text-[#142B4A]">{s.name}</span>
                      <div className="flex items-center gap-2">
                        <select
                          value={s.level}
                          onChange={(e) =>
                            setSkills(
                              skills.map((item) =>
                                item.id === s.id
                                  ? { ...item, level: e.target.value as SkillLevel }
                                  : item
                              )
                            )
                          }
                          className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium bg-white"
                        >
                          <option>Beginner</option>
                          <option>Intermediate</option>
                          <option>Advanced</option>
                          <option>Master</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => setSkills(skills.filter((item) => item.id !== s.id))}
                          className="text-slate-400 hover:text-red-500 p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: CERTIFICATIONS */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-[#142B4A]">
                Step 4: Certifications & Trade Licenses
              </h2>
              <p className="text-xs text-slate-500">
                Upload ITI, NSDC, state wireman permits, or industry certificates to accelerate
                Level 2 & Level 4 verification.
              </p>

              <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    placeholder="Certification Name (e.g. Wireman License)"
                    value={certName}
                    onChange={(e) => setCertName(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                  <input
                    placeholder="Issuing Authority (e.g. NCVT / Skill India)"
                    value={certAuthority}
                    onChange={(e) => setCertAuthority(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
                  />
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Issue Date
                    </label>
                    <input
                      type="date"
                      value={certIssueDate}
                      onChange={(e) => setCertIssueDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Expiry Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={certExpiryDate}
                      onChange={(e) => setCertExpiryDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#142B4A] hover:bg-slate-50">
                    <Upload className="h-3.5 w-3.5 text-[#2864DC]" />
                    {certDocName || 'Upload Certificate (Image/PDF)'}
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(e, setCertPreviewUrl, setCertDocName)}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={addCertificationItem}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D3E6A]"
                  >
                    <Plus className="h-4 w-4" />
                    Add Certificate
                  </button>
                </div>
              </div>

              {certifications.length > 0 && (
                <div className="space-y-2.5">
                  {certifications.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDF3FD] text-[#2864DC]">
                          <FileCheck2 className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#142B4A]">{c.name}</p>
                          <p className="text-xs text-slate-500">
                            {c.issuingAuthority} • {c.documentName}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setCertifications(certifications.filter((item) => item.id !== c.id))
                        }
                        className="text-slate-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STEP 5: PORTFOLIO & EXPERIENCE */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-[#142B4A]">
                Step 5: Work Portfolio & Experience
              </h2>

              {/* Portfolio Add */}
              <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Add Work Photograph & Project
                </p>
                <input
                  placeholder="Project Title (e.g. 3-Phase Showroom Panel Setup)"
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Project scope, tools used, and outcome..."
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#142B4A]">
                    <ImagePlus className="h-3.5 w-3.5 text-[#2864DC]" />
                    {projImageUrl ? 'Photo Attached ✓' : 'Upload Work Photo (Optional)'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(e, setProjImageUrl)}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={addPortfolioWork}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#2864DC] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Plus className="h-4 w-4" />
                    Add Project
                  </button>
                </div>
              </div>

              {portfolio.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {portfolio.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-slate-200 overflow-hidden bg-white"
                    >
                      <img src={p.imageUrl} alt={p.title} className="h-28 w-full object-cover" />
                      <div className="p-3 flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-[#142B4A]">{p.title}</p>
                          <p className="text-[11px] text-slate-500 line-clamp-1">{p.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPortfolio(portfolio.filter((x) => x.id !== p.id))}
                          className="text-slate-400 hover:text-red-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Previous Experience Add */}
              <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Add Previous Work Experience
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    placeholder="Role / Title"
                    value={expRole}
                    onChange={(e) => setExpRole(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Company / Self-Employed"
                    value={expOrg}
                    onChange={(e) => setExpOrg(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Duration (e.g. 2020–2024)"
                    value={expDuration}
                    onChange={(e) => setExpDuration(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    placeholder="Brief responsibilities..."
                    value={expDesc}
                    onChange={(e) => setExpDesc(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={addExperienceItem}
                    className="rounded-xl bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Add Role
                  </button>
                </div>
              </div>

              {experience.length > 0 && (
                <div className="space-y-2">
                  {experience.map((ex) => (
                    <div
                      key={ex.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#142B4A]">
                          {ex.role} — <span className="font-medium text-slate-600">{ex.organization}</span>
                        </p>
                        <p className="text-xs text-slate-500">{ex.duration}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setExperience(experience.filter((x) => x.id !== ex.id))}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STEP 6: REVIEW & SUBMIT */}
          {step === 5 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-[#142B4A]">Step 6: Review & Submit ProPass</h2>
              <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5 space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={avatarUrl || generateAvatarSvg(fullName || 'Pro', 2)}
                    alt={fullName}
                    className="h-16 w-16 rounded-2xl border border-slate-200 bg-white object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-[#142B4A]">{fullName}</h3>
                    <p className="text-sm font-semibold text-[#2864DC]">
                      {profession} • {yearsExperience} yrs experience
                    </p>
                    <p className="text-xs text-slate-500">
                      {city} • {phone} • {email}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="rounded-xl bg-white p-3 border border-slate-200">
                    <span className="text-slate-400 font-semibold">Skills Added</span>
                    <p className="mt-1 text-base font-bold text-[#142B4A]">{skills.length}</p>
                  </div>
                  <div className="rounded-xl bg-white p-3 border border-slate-200">
                    <span className="text-slate-400 font-semibold">Certificates</span>
                    <p className="mt-1 text-base font-bold text-[#142B4A]">
                      {certifications.length}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3 border border-slate-200">
                    <span className="text-slate-400 font-semibold">Initial Status</span>
                    <p className="mt-1 text-sm font-bold text-amber-600">Pending Verification</p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#EDF3FD] border border-[#2864DC]/20 p-3.5 text-xs text-[#184096] flex items-start gap-2.5">
                  <Award className="h-4 w-4 shrink-0 mt-0.5 text-[#2864DC]" />
                  <span>
                    After submitting, you will be signed in to your Professional Dashboard with{' '}
                    <strong>Pending Verification</strong> status. You can also switch to Admin
                    Panel to approve your application live.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(s - 1, 0))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1F52BD]"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 rounded-xl bg-[#13B8A6] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0E9486]"
              >
                <ShieldCheck className="h-4 w-4" />
                Submit & Open Dashboard
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
