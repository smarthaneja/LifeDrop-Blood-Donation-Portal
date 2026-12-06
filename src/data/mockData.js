// All data below is FICTIONAL sample data. There is no backend in this project.
export const stats = [
  { value: "12,480+", label: "Registered Donors" },
  { value: "24/7", label: "Emergency Support" },
  { value: "8,920+", label: "Lives Supported" },
  { value: "150+", label: "Donation Drives" },
];
export const features = [
  { icon: "🔎", title: "Emergency Blood Search", description: "Find blood requirements quickly by group and city.", to: "/find-blood", cta: "Search" },
  { icon: "📝", title: "Donor Registration", description: "Create a donor profile in a few minutes.", to: "/register", cta: "Register" },
  { icon: "✅", title: "Eligibility Information", description: "General guidelines to understand who may donate.", to: "/register", cta: "Learn more" },
  { icon: "📊", title: "Personal Dashboard", description: "See your donor stats and impact at a glance.", to: "/dashboard", cta: "Open" },
  { icon: "🗂️", title: "Donation History", description: "Keep a record of your past donations.", to: "/dashboard", cta: "View" },
  { icon: "🧬", title: "Blood Compatibility", description: "Educational reference of who can donate to whom.", to: "/#compatibility", cta: "See chart" },
  { icon: "📣", title: "Donation Campaigns", description: "Join nearby drives and community camps.", to: "/#campaigns", cta: "Browse" },
  { icon: "🚑", title: "Emergency Support", description: "Reach our (demo) support team any time.", to: "/contact", cta: "Contact" },
];
export const steps = [
  { no: "01", title: "REGISTER", text: "Create a donor profile and provide relevant information." },
  { no: "02", title: "FIND A NEED", text: "Discover blood requirements and emergency requests." },
  { no: "03", title: "DONATE", text: "Visit a verified hospital, blood bank or donation drive." },
  { no: "04", title: "SAVE LIVES", text: "Your donation becomes a resource for someone who needs it." },
];
export const compatibility = [
  { group: "A+", donateTo: ["A+", "AB+"], receiveFrom: ["A+", "A-", "O+", "O-"] },
  { group: "A-", donateTo: ["A+", "A-", "AB+", "AB-"], receiveFrom: ["A-", "O-"] },
  { group: "B+", donateTo: ["B+", "AB+"], receiveFrom: ["B+", "B-", "O+", "O-"] },
  { group: "B-", donateTo: ["B+", "B-", "AB+", "AB-"], receiveFrom: ["B-", "O-"] },
  { group: "AB+", donateTo: ["AB+"], receiveFrom: ["All groups"] },
  { group: "AB-", donateTo: ["AB+", "AB-"], receiveFrom: ["A-", "B-", "AB-", "O-"] },
  { group: "O+", donateTo: ["O+", "A+", "B+", "AB+"], receiveFrom: ["O+", "O-"] },
  { group: "O-", donateTo: ["All groups"], receiveFrom: ["O-"], universalDonor: true },
];
export const campaigns = [
  { id: 1, title: "Emergency Pediatric Drive", location: "City Care Hospital, Chandigarh", date: "12 Oct 2026", bloodGroup: "O-", status: "URGENT", needed: 50, collected: 34 },
  { id: 2, title: "Children's Cancer Care Camp", location: "Sunrise Hospital, Delhi", date: "18 Oct 2026", bloodGroup: "A+", status: "ACTIVE", needed: 80, collected: 52 },
  { id: 3, title: "Campus Donation Day", location: "Green Valley University, Mohali", date: "25 Oct 2026", bloodGroup: "All", status: "UPCOMING", needed: 100, collected: 8 },
  { id: 4, title: "Platelet Support Week", location: "Metro Blood Bank, Jaipur", date: "05 Nov 2026", bloodGroup: "B+", status: "UPCOMING", needed: 40, collected: 5 },
  { id: 5, title: "Surgery Reserve Drive", location: "Lifeline Hospital, Hisar", date: "08 Oct 2026", bloodGroup: "AB-", status: "URGENT", needed: 20, collected: 6 },
  { id: 6, title: "Community Health Mela", location: "Town Hall, Hansi", date: "20 Oct 2026", bloodGroup: "O+", status: "ACTIVE", needed: 60, collected: 41 },
];
export const impact = [
  { icon: "🎗️", title: "Cancer Care", text: "Regular transfusions support children through treatment." },
  { icon: "🚨", title: "Emergency Care", text: "Accident and trauma patients need blood immediately." },
  { icon: "🏥", title: "Surgery", text: "Planned operations rely on a steady blood supply." },
  { icon: "🤝", title: "Community Care", text: "Drives build a stronger network of donors." },
];
export const testimonials = [
  { id: 1, quote: "Registering took five minutes. Knowing it may help a child feels amazing.", initials: "AS", name: "Aman S.", role: "Donor" },
  { id: 2, quote: "We found a matching donor group quickly during a stressful night.", initials: "PK", name: "Priya K.", role: "Patient Family" },
  { id: 3, quote: "Organising drives is easier when donors can find them in one place.", initials: "RM", name: "Rahul M.", role: "Volunteer" },
  { id: 4, quote: "The dashboard keeps my donation dates organised.", initials: "SG", name: "Simran G.", role: "Donor" },
  { id: 5, quote: "Clear information helped us prepare for my father's surgery.", initials: "VT", name: "Vikram T.", role: "Patient Family" },
  { id: 6, quote: "Our college camp doubled its turnout after sharing it here.", initials: "NB", name: "Neha B.", role: "Volunteer" },
];
export const trust = [
  { icon: "🛡️", title: "Verified Donors", text: "Designed for donor verification workflows." },
  { icon: "🔒", title: "Secure Information", text: "Designed to respect donor privacy." },
  { icon: "🩺", title: "Medical Screening", text: "Designed to point donors to professional screening." },
  { icon: "🏥", title: "Hospital Connections", text: "Designed to connect with hospitals and blood banks." },
  { icon: "⚖️", title: "Responsible Matching", text: "Designed for careful, human-checked matching." },
];
export const bloodRequests = [
  { id: 1, bloodGroup: "O+", city: "Chandigarh", hospital: "City Care Hospital", units: 3, urgency: "URGENT", distance: "2.4 km" },
  { id: 2, bloodGroup: "A+", city: "Delhi", hospital: "Sunrise Hospital", units: 2, urgency: "ACTIVE", distance: "5.1 km" },
  { id: 3, bloodGroup: "B-", city: "Mohali", hospital: "Green Cross Clinic", units: 1, urgency: "URGENT", distance: "3.8 km" },
  { id: 4, bloodGroup: "O-", city: "Chandigarh", hospital: "Metro Blood Bank", units: 4, urgency: "URGENT", distance: "6.2 km" },
  { id: 5, bloodGroup: "AB+", city: "Jaipur", hospital: "Lifeline Hospital", units: 2, urgency: "ACTIVE", distance: "1.9 km" },
  { id: 6, bloodGroup: "A-", city: "Hisar", hospital: "Hope Memorial Hospital", units: 1, urgency: "ACTIVE", distance: "4.4 km" },
  { id: 7, bloodGroup: "B+", city: "Delhi", hospital: "Aarogya Medical Centre", units: 5, urgency: "URGENT", distance: "7.0 km" },
  { id: 8, bloodGroup: "O+", city: "Mohali", hospital: "Valley View Hospital", units: 2, urgency: "ACTIVE", distance: "2.0 km" },
  { id: 9, bloodGroup: "A+", city: "Sonipat", hospital: "Civil Hospital Sonipat", units: 2, urgency: "URGENT", distance: "1.2 km" },
  { id: 10, bloodGroup: "B+", city: "Sonipat", hospital: "Shanti Care Hospital", units: 3, urgency: "ACTIVE", distance: "3.1 km" },
  { id: 11, bloodGroup: "O-", city: "Rohtak", hospital: "Pt. B.D. Sharma Medical Centre", units: 4, urgency: "URGENT", distance: "5.6 km" },
  { id: 12, bloodGroup: "AB+", city: "Rohtak", hospital: "Vardhman Nursing Home", units: 1, urgency: "ACTIVE", distance: "2.7 km" },
  { id: 13, bloodGroup: "A-", city: "Karnal", hospital: "Kalpana Memorial Hospital", units: 2, urgency: "URGENT", distance: "4.0 km" },
  { id: 14, bloodGroup: "O+", city: "Karnal", hospital: "Karnal Blood Bank", units: 6, urgency: "ACTIVE", distance: "1.5 km" },
  { id: 15, bloodGroup: "B-", city: "Ambala", hospital: "Cantonment Civil Hospital", units: 2, urgency: "URGENT", distance: "6.8 km" },
  { id: 16, bloodGroup: "A+", city: "Ambala", hospital: "Sunrise Heart Clinic", units: 1, urgency: "ACTIVE", distance: "3.3 km" },
  { id: 17, bloodGroup: "O+", city: "Panipat", hospital: "Panipat Care Hospital", units: 3, urgency: "ACTIVE", distance: "2.2 km" },
  { id: 18, bloodGroup: "AB-", city: "Panipat", hospital: "Lifeline Blood Centre", units: 1, urgency: "URGENT", distance: "4.9 km" },
  { id: 19, bloodGroup: "B+", city: "Gurugram", hospital: "Medicity Hospital", units: 4, urgency: "URGENT", distance: "8.1 km" },
  { id: 20, bloodGroup: "A+", city: "Gurugram", hospital: "Cloudline Medical Institute", units: 2, urgency: "ACTIVE", distance: "5.5 km" },
  { id: 21, bloodGroup: "O-", city: "Delhi", hospital: "Rajdhani Trauma Centre", units: 5, urgency: "URGENT", distance: "3.6 km" },
  { id: 22, bloodGroup: "AB+", city: "Delhi", hospital: "Saket Care Hospital", units: 2, urgency: "ACTIVE", distance: "6.4 km" },
  { id: 23, bloodGroup: "A-", city: "Delhi", hospital: "Yamuna Blood Bank", units: 3, urgency: "ACTIVE", distance: "9.2 km" },
  { id: 24, bloodGroup: "O+", city: "Jaipur", hospital: "Pink City Hospital", units: 4, urgency: "URGENT", distance: "2.8 km" },
  { id: 25, bloodGroup: "B-", city: "Jaipur", hospital: "Aravali Medical College", units: 1, urgency: "ACTIVE", distance: "7.3 km" },
  { id: 26, bloodGroup: "A+", city: "Jaipur", hospital: "Metro Blood Bank", units: 2, urgency: "ACTIVE", distance: "4.1 km" },
  { id: 27, bloodGroup: "B+", city: "Chandigarh", hospital: "Sector 32 Government Hospital", units: 3, urgency: "URGENT", distance: "1.8 km" },
  { id: 28, bloodGroup: "AB+", city: "Chandigarh", hospital: "Elante Health Clinic", units: 1, urgency: "ACTIVE", distance: "5.0 km" },
  { id: 29, bloodGroup: "A-", city: "Chandigarh", hospital: "PGI Satellite Centre", units: 2, urgency: "URGENT", distance: "3.0 km" },
  { id: 30, bloodGroup: "O-", city: "Mohali", hospital: "Phase 6 Civil Hospital", units: 3, urgency: "URGENT", distance: "2.5 km" },
  { id: 31, bloodGroup: "AB-", city: "Mohali", hospital: "Fortune Care Hospital", units: 1, urgency: "ACTIVE", distance: "4.7 km" },
  { id: 32, bloodGroup: "B+", city: "Hisar", hospital: "Hisar Multispeciality Hospital", units: 2, urgency: "ACTIVE", distance: "3.9 km" },
  { id: 33, bloodGroup: "O+", city: "Hisar", hospital: "Agro City Blood Bank", units: 5, urgency: "URGENT", distance: "1.4 km" },
  { id: 34, bloodGroup: "A+", city: "Hansi", hospital: "Hansi Civil Hospital", units: 2, urgency: "ACTIVE", distance: "0.9 km" },
  { id: 35, bloodGroup: "O-", city: "Hansi", hospital: "Sant Nirankari Health Centre", units: 2, urgency: "URGENT", distance: "2.1 km" },
  { id: 36, bloodGroup: "B-", city: "Sonipat", hospital: "Rai Medical Centre", units: 1, urgency: "URGENT", distance: "4.3 km" },
  { id: 37, bloodGroup: "O+", city: "Sonipat", hospital: "Aashirwad Hospital", units: 2, urgency: "ACTIVE", distance: "2.6 km" },
  { id: 38, bloodGroup: "AB+", city: "Karnal", hospital: "Sri Ram Memorial Hospital", units: 3, urgency: "URGENT", distance: "3.4 km" },
  { id: 39, bloodGroup: "A+", city: "Rohtak", hospital: "Rohtak Red Cross Blood Bank", units: 4, urgency: "ACTIVE", distance: "1.1 km" },
  { id: 40, bloodGroup: "B+", city: "Panipat", hospital: "Haryana Trauma Care Centre", units: 2, urgency: "URGENT", distance: "5.2 km" },
];
export const donationHistory = [
  { id: 1, date: "12 Sep 2026", location: "City Care Hospital", bloodGroup: "O+", units: "1 unit", status: "Completed" },
  { id: 2, date: "05 Jun 2026", location: "Metro Blood Bank", bloodGroup: "O+", units: "1 unit", status: "Completed" },
  { id: 3, date: "20 Mar 2026", location: "Campus Donation Day", bloodGroup: "O+", units: "1 unit", status: "Completed" },
  { id: 4, date: "11 Dec 2025", location: "Sunrise Hospital", bloodGroup: "O+", units: "1 unit", status: "Completed" },
  { id: 5, date: "30 Aug 2025", location: "Community Health Mela", bloodGroup: "O+", units: "1 unit", status: "Completed" },
  { id: 6, date: "14 May 2025", location: "Lifeline Hospital", bloodGroup: "O+", units: "1 unit", status: "Completed" },
  { id: 7, date: "02 Feb 2025", location: "Green Cross Clinic", bloodGroup: "O+", units: "1 unit", status: "Deferred" },
  { id: 8, date: "10 Nov 2024", location: "Hope Memorial", bloodGroup: "O+", units: "1 unit", status: "Completed" },
];
export const demoDonor = { name: "Demo Donor", bloodGroup: "O+", totalDonations: 6, livesSupported: 18, status: "Active Donor", nextEligibleDays: 42 };
export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
export const DISCLAIMER = "This is a frontend demonstration. Blood availability, donor eligibility, compatibility and medical decisions must always be verified by qualified healthcare professionals and authorized blood centers.";

// Images are kept in an array and rendered with .map() (files live in /public/images).
export const galleryImages = [
  { id: 1, src: "/images/drive.svg", alt: "Community blood donation drive", caption: "Community Drives" },
  { id: 2, src: "/images/hospital.svg", alt: "Hospital blood support", caption: "Hospital Support" },
  { id: 3, src: "/images/volunteers.svg", alt: "Volunteers helping donors", caption: "Our Volunteers" },
  { id: 4, src: "/images/campus.svg", alt: "College donation camp", caption: "Campus Camps" },
];
