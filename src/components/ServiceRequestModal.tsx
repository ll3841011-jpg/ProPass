import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Send, X } from 'lucide-react';
import { ProfessionalProfile } from '../types/propass';
import { useProPass } from '../context/ProPassContext';

interface ServiceRequestModalProps {
  professional: ProfessionalProfile | null;
  onClose: () => void;
}

export const ServiceRequestModal: React.FC<ServiceRequestModalProps> = ({
  professional,
  onClose,
}) => {
  const { session, submitServiceRequest } = useProPass();
  const [customerName, setCustomerName] = useState(
    session.role === 'customer' ? session.name : 'Ananya Mehta'
  );
  const [customerPhone, setCustomerPhone] = useState('+91 98290 77811');
  const [customerEmail, setCustomerEmail] = useState(
    session.role === 'customer' ? session.email : 'ananya.mehta@demo-client.in'
  );
  const [serviceCategory, setServiceCategory] = useState(
    professional?.specialization || 'General Service & Inspection'
  );
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState(professional ? `${professional.serviceAreas[0] || ''}, ${professional.city}` : '');
  const [preferredDate, setPreferredDate] = useState('2026-12-05');
  const [preferredTime, setPreferredTime] = useState('11:00 AM');
  const [submitted, setSubmitted] = useState(false);

  if (!professional) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitServiceRequest({
      professionalId: professional.id,
      professionalName: professional.fullName,
      professionalProfession: professional.profession,
      customerId: session.userId || 'cust-1',
      customerName,
      customerPhone,
      customerEmail,
      serviceCategory,
      title: title || `${professional.profession} Service Request`,
      description,
      location,
      preferredDate,
      preferredTime,
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#091526]/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 bg-[#F5F7FA] px-6 py-4">
          <div>
            <h3 className="text-base font-bold text-[#142B4A]">
              Request Service from {professional.fullName}
            </h3>
            <p className="text-xs text-slate-500">
              {professional.profession} • {professional.city} • {professional.hourlyRate}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E9FAF8] text-[#13B8A6]">
              <Send className="h-7 w-7" />
            </div>
            <h4 className="text-lg font-bold text-[#142B4A]">Service Request Sent!</h4>
            <p className="text-sm text-slate-600">
              Your enquiry has been dispatched to <strong>{professional.fullName}</strong>. You can
              track status updates or switch to the Professional Dashboard to accept/manage this
              request in real time.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={onClose}
                className="rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D3E6A]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Service Category
                </label>
                <select
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#2864DC] focus:outline-none bg-white"
                >
                  <option value={professional.specialization}>{professional.specialization}</option>
                  {professional.skills.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value="Inspection & Consultation">Inspection & Consultation</option>
                  <option value="Emergency Repair">Emergency Repair</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Short Issue Summary
              </label>
              <input
                required
                placeholder={`e.g. Need ${professional.profession.toLowerCase()} checkup for home/office`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Describe Your Problem
              </label>
              <textarea
                required
                rows={3}
                placeholder="Share details, equipment model, or scope of work..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                <MapPin className="inline h-3.5 w-3.5 mr-1 text-slate-400" />
                Service Address / Locality
              </label>
              <input
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  <Calendar className="inline h-3.5 w-3.5 mr-1 text-slate-400" />
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#2864DC] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  <Clock className="inline h-3.5 w-3.5 mr-1 text-slate-400" />
                  Preferred Time
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-[#2864DC] focus:outline-none bg-white"
                >
                  <option>09:00 AM</option>
                  <option>11:00 AM</option>
                  <option>02:00 PM</option>
                  <option>04:30 PM</option>
                  <option>06:00 PM</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2864DC] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1F52BD]"
              >
                <Send className="h-4 w-4" />
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
