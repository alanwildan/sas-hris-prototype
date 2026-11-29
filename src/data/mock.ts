export type Role = 'HR Admin' | 'Direksi' | 'Keuangan' | 'Supervisor' | 'Karyawan';

export const positions = [
  { name: 'Master / Nakhoda', division: 'Armada', actual: 6, ideal: 6 },
  { name: 'Chief Officer', division: 'Armada', actual: 5, ideal: 6 },
  { name: 'Chief Engineer', division: 'Armada', actual: 6, ideal: 6 },
  { name: 'ABK & Rating', division: 'Armada', actual: 72, ideal: 78 },
  { name: 'Marine Superintendent', division: 'Operasional', actual: 3, ideal: 4 },
  { name: 'Shipping Operations Staff', division: 'Operasional', actual: 11, ideal: 12 },
  { name: 'HR / HCM Staff', division: 'Human Capital', actual: 5, ideal: 6 },
  { name: 'HSSE Staff', division: 'HSSE', actual: 4, ideal: 5 },
  { name: 'Finance & Accounting', division: 'Keuangan', actual: 7, ideal: 8 },
  { name: 'Commercial & Support', division: 'Lainnya', actual: 7, ideal: 10 }
];

export const attendanceTrend = [
  { day: 'Sen', hadir: 124, izin: 7, alpa: 2 }, { day: 'Sel', hadir: 127, izin: 5, alpa: 1 },
  { day: 'Rab', hadir: 122, izin: 9, alpa: 2 }, { day: 'Kam', hadir: 126, izin: 6, alpa: 1 },
  { day: 'Jum', hadir: 119, izin: 11, alpa: 3 }, { day: 'Sab', hadir: 87, izin: 3, alpa: 0 },
  { day: 'Min', hadir: 64, izin: 2, alpa: 0 }
];

export const costTrend = [
  { month: 'Jun', biaya: 124 }, { month: 'Jul', biaya: 129 }, { month: 'Agu', biaya: 127 },
  { month: 'Sep', biaya: 134 }, { month: 'Okt', biaya: 131 }, { month: 'Nov', biaya: 138 }
];

export const expiringCertificates = [
  { name: 'Basic Safety Training', employee: 'Agus Santoso', role: 'ABK — MV Samudra Jaya', due: '05 Des 2026', status: 'Segera habis' },
  { name: 'ANT II', employee: 'Rizky Pratama', role: 'Chief Officer — MV Arunika', due: '12 Des 2026', status: 'Segera habis' },
  { name: 'Medical Certificate', employee: 'Budi Hartono', role: 'Master — MV Samudra Jaya', due: '18 Des 2026', status: 'Segera habis' }
];

export const pendingLeaves = [
  { initials: 'AP', name: 'Andi Prasetyo', department: 'Operasional', dates: '2–4 Des 2026', type: 'Cuti tahunan', color: 'bg-blue-100 text-blue-700' },
  { initials: 'SW', name: 'Siti Wulandari', department: 'Human Capital', dates: '7–8 Des 2026', type: 'Cuti tahunan', color: 'bg-rose-100 text-rose-700' },
  { initials: 'RM', name: 'Rudi Mahendra', department: 'Armada', dates: '10–14 Des 2026', type: 'Cuti rotasi', color: 'bg-amber-100 text-amber-800' }
];

export const payrollCost = [82, 9, 18, 8, 6, 15];
export const payrollLabels = ['Gaji pokok', 'Tunjangan tetap', 'Uang layar', 'Transport & makan', 'Lembur', 'Insentif'];
