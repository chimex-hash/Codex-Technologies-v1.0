import { ClientInquiry, InquiryStatus } from '../types';

const STORAGE_KEY = 'codex_client_inquiries_v1';

export const INITIAL_INQUIRIES: ClientInquiry[] = [
  {
    id: 'CX-2026-8419',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    name: 'Emeka Nwosu',
    email: 'emeka@swiftpaylogistics.ng',
    company: 'SwiftPay Logistics Ltd',
    serviceType: 'Full Web App & E-Commerce',
    budget: '₦1,450,000 – ₦2,500,000',
    timeline: 'Within 1 month',
    message:
      'We want a clean internal portal for tracking dispatch orders, generating PDF invoices, and verifying Paystack transfers. Saw your PayTrack Invoice Portal case study and would love to discuss scope this week.',
    status: 'new',
    internalNotes: ''
  },
  {
    id: 'CX-2026-8102',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(), // 22 hours ago
    name: 'Aisha Bello',
    email: 'aisha@zariahomegoods.com',
    company: 'Zaria Home & Craft',
    serviceType: 'Multi-Page Business Website',
    budget: '₦550,000 – ₦850,000',
    timeline: 'Immediate (Next 2 weeks)',
    message:
      'Looking for a fast online storefront with Paystack checkout. Our current theme takes over 4 seconds to load on mobile data and customers keep dropping off before payment.',
    status: 'in_review',
    internalNotes: 'Reviewed product catalog size. Recommended Multi-Page + Paystack package.'
  },
  {
    id: 'CX-2026-7934',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    name: 'Dr. Kunle Adebayo',
    email: 'k.adebayo@carepointclinics.ng',
    company: 'CarePoint Medical Centre',
    serviceType: 'Cross-Platform Mobile App (iOS & Android)',
    budget: '₦2,800,000 – ₦5,000,000',
    timeline: '1–3 months',
    message:
      'We want to expand our ClinicDesk-style web booking system into a patient mobile app across our two Abuja branches with appointment reminders and lab result notifications.',
    status: 'responded',
    internalNotes: 'Initial discovery call held. Proposal sent. Follow-up meeting scheduled.'
  }
];

export function getStoredInquiries(): ClientInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_INQUIRIES));
      return INITIAL_INQUIRIES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_INQUIRIES;
  } catch (err) {
    console.error('Failed to load inquiries from localStorage', err);
    return INITIAL_INQUIRIES;
  }
}

export function saveStoredInquiries(inquiries: ClientInquiry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
  } catch (err) {
    console.error('Failed to save inquiries to localStorage', err);
  }
}

export function addNewInquiry(inquiryData: Omit<ClientInquiry, 'id' | 'createdAt' | 'status'>): ClientInquiry {
  const existing = getStoredInquiries();
  const newId = `CX-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const newInquiry: ClientInquiry = {
    ...inquiryData,
    id: newId,
    createdAt: new Date().toISOString(),
    status: 'new',
    internalNotes: ''
  };

  const updated = [newInquiry, ...existing];
  saveStoredInquiries(updated);
  return newInquiry;
}
