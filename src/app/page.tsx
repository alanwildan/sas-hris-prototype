'use client';

import { useEffect, useMemo, useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { attendanceTrend, costTrend, expiringCertificates, payrollCost, payrollLabels, pendingLeaves, positions, type Role } from '@/data/mock';

const roles: Role[] = ['HR Admin', 'Direksi', 'Keuangan', 'Supervisor', 'Karyawan'];
const rupiah = (value: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
const fmtDate = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function Icon({ name, size = 19 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const };
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18m-5 5h.01M7 5V3h12"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/></>,
    learn: <><path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5m4-2v6"/></>,
    compass: <><circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3 6.3-2.1Z"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>,
    arrow: <><path d="M5 12h14m-7-7 7 7-7 7"/></>,
    ship: <><path d="M3 17h18l-2 4H6l-3-4Zm3 0V6l6-3 6 3v11M9 10h.01M15 10h.01M9 14h.01M15 14h.01"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
  };
  return <svg {...common}>{paths[name] ?? paths.grid}</svg>;
}

const nav = [
  { title: 'UTAMA', links: [{ name: 'Dashboard', icon: 'grid' }] },
  { title: 'MANAJEMEN SDM', links: [
    { name: 'Data Karyawan', icon: 'users' }, { name: 'Rekrutmen', icon: 'briefcase' },
    { name: 'Kehadiran & Cuti', icon: 'clock' }, { name: 'Penggajian', icon: 'wallet' },
    { name: 'Penilaian Kinerja', icon: 'chart' }, { name: 'Pelatihan & Sertifikasi', icon: 'learn' },
    { name: 'Manajemen Karier', icon: 'compass' }
  ] },
  { title: 'LAINNYA', links: [{ name: 'Pengaturan & Log', icon: 'settings' }] }
];
const visibleByRole: Record<Role, string[]> = {
  'HR Admin': ['Dashboard', ...nav[1].links.map(x => x.name), 'Pengaturan & Log'],
  'Direksi': ['Dashboard', 'Data Karyawan', 'Penilaian Kinerja', 'Pengaturan & Log'],
  'Keuangan': ['Dashboard', 'Data Karyawan', 'Penggajian'],
  'Supervisor': ['Dashboard', 'Data Karyawan', 'Kehadiran & Cuti', 'Penilaian Kinerja', 'Pelatihan & Sertifikasi'],
  'Karyawan': ['Dashboard', 'Kehadiran & Cuti', 'Penilaian Kinerja', 'Pelatihan & Sertifikasi']
};

export default function DashboardPage() {
  const [role, setRole] = useState<Role>('HR Admin');
  const [dark, setDark] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [leaveItems, setLeaveItems] = useState(pendingLeaves);
  const [period, setPeriod] = useState('Nov 2026');

  useEffect(() => {
    const savedRole = localStorage.getItem('sas-role') as Role | null;
    const savedTheme = localStorage.getItem('sas-theme');
    if (savedRole && roles.includes(savedRole)) setRole(savedRole);
    if (savedTheme === 'dark') setDark(true);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('sas-theme', dark ? 'dark' : 'light');
  }, [dark]);
  useEffect(() => { localStorage.setItem('sas-role', role); }, [role]);

  const totalActual = useMemo(() => positions.reduce((sum, item) => sum + item.actual, 0), []);
  const totalIdeal = useMemo(() => positions.reduce((sum, item) => sum + item.ideal, 0), []);
  const menuItems = visibleByRole[role];
  const roleLabel = role === 'Karyawan' ? 'Ruang Karyawan' : role === 'Direksi' ? 'Ringkasan Eksekutif' : role === 'Keuangan' ? 'Ruang Keuangan' : role === 'Supervisor' ? 'Ruang Supervisor' : 'Ruang Human Capital';

  function decideLeave(index: number, decision: 'disetujui' | 'ditolak') {
    const item = leaveItems[index];
    setLeaveItems(current => current.filter((_, i) => i !== index));
    window.alert(`Pengajuan ${item.name} ${decision}. (Simulasi lokal)`);
  }

  return (
    <div className="min-h-screen bg-[#f5f8fa] text-[#172b3a] dark:bg-[#0b1722] dark:text-slate-100">
      <aside className={`surface fixed inset-y-0 left-0 z-30 flex w-[258px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${mobileNav ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ocean-900 text-seafoam-100"><Icon name="ship" size={22}/></div>
          <div><p className="text-[15px] font-bold tracking-tight">SAS <span className="font-medium text-slate-400">PEOPLE</span></p><p className="mt-0.5 text-[10px] font-semibold tracking-[.17em] text-slate-400">HUMAN CAPITAL SYSTEM</p></div>
          <button onClick={() => setMobileNav(false)} className="ml-auto rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Tutup navigasi"><Icon name="menu"/></button>
        </div>
        <div className="mx-4 mt-5 flex items-center gap-3 rounded-xl bg-[#f4f8fa] p-3 dark:bg-slate-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-ocean-800 shadow-sm dark:bg-slate-700"><Icon name="ship" size={18}/></div>
          <div className="min-w-0"><p className="truncate text-xs font-semibold">PT Samudra Arunika</p><p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-300">Surabaya · 6 kapal</p></div>
          <span className="ml-auto rounded-md bg-seafoam-100 px-1.5 py-1 text-[9px] font-bold text-seafoam-600">PRO</span>
        </div>
        <nav className="mt-6 flex-1 overflow-y-auto px-3 pb-5" aria-label="Navigasi utama">
          {nav.map(group => {
            const links = group.links.filter(link => menuItems.includes(link.name));
            if (!links.length) return null;
            return <div key={group.title} className="mb-6"><p className="mb-2 px-3 text-[10px] font-bold tracking-[.13em] text-slate-400">{group.title}</p>
              {links.map(link => <button key={link.name} onClick={() => { if (link.name !== 'Dashboard') window.alert(`${link.name} akan dibangun pada tahap berikutnya.`); setMobileNav(false); }} className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition ${link.name === 'Dashboard' ? 'bg-ocean-900 font-semibold text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}><Icon name={link.icon} size={17}/><span>{link.name}</span>{link.name === 'Kehadiran & Cuti' && leaveItems.length > 0 && <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">{leaveItems.length}</span>}</button>)}
            </div>;
          })}
        </nav>
        <div className="border-t border-slate-100 p-4"><div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dcefe9] text-xs font-bold text-ocean-900">{role === 'Karyawan' ? 'AP' : role === 'Direksi' ? 'BS' : role === 'Keuangan' ? 'DW' : 'RA'}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{role === 'Karyawan' ? 'Andi Prasetyo' : role === 'Direksi' ? 'Budi Santoso' : role === 'Keuangan' ? 'Dewi Wulandari' : 'Rina Amalia'}</p><p className="truncate text-[10px] text-slate-500 dark:text-slate-300">{role}</p></div><span className="h-2 w-2 rounded-full bg-emerald-500" title="Aktif"/></div></div>
      </aside>

      {mobileNav && <button aria-label="Tutup menu" className="fixed inset-0 z-20 bg-slate-950/40 lg:hidden" onClick={() => setMobileNav(false)}/>}
      <main className="min-h-screen lg:pl-[258px]">
        <header className="surface sticky top-0 z-10 flex min-h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3"><button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Buka navigasi" onClick={() => setMobileNav(true)}><Icon name="menu"/></button><div><p className="text-[11px] text-slate-400">SAS People <span className="px-1">/</span> <span className="text-slate-600 dark:text-slate-200">Dashboard</span></p><h1 className="mt-1 text-sm font-bold md:text-base">{roleLabel}</h1></div></div>
          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 sm:flex"><Icon name="search" size={16}/><input aria-label="Cari menu atau karyawan" placeholder="Cari apa saja..." className="w-32 border-0 bg-transparent text-xs outline-none placeholder:text-slate-400 md:w-40" onKeyDown={e => { if (e.key === 'Enter' && e.currentTarget.value) window.alert(`Pencarian "${e.currentTarget.value}" akan tersedia di modul terkait.`); }}/><kbd className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] text-slate-400">⌘ K</kbd></div>
            <button onClick={() => setDark(!dark)} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:text-slate-200" aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}><Icon name={dark ? 'sun' : 'moon'} size={17}/></button>
            <button className="relative rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:text-slate-200" aria-label="Notifikasi"><Icon name="bell" size={17}/><i className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500"/></button>
            <label className="sr-only" htmlFor="role-select">Simulasi peran</label><select id="role-select" value={role} onChange={e => setRole(e.target.value as Role)} className="max-w-[116px] rounded-lg border border-slate-200 bg-white px-2 py-2 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-100 sm:max-w-none sm:px-3 sm:text-xs" title="Ganti peran simulasi">{roles.map(item => <option key={item}>{item}</option>)}</select>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] px-4 pb-10 pt-6 md:px-8 md:pt-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-medium text-slate-500 dark:text-slate-300">{fmtDate.format(new Date())}</p><h2 className="mt-1.5 text-xl font-bold tracking-tight md:text-2xl">Selamat pagi, {role === 'Karyawan' ? 'Andi' : role === 'Direksi' ? 'Pak Budi' : 'Rina'} <span aria-hidden="true">👋</span></h2><p className="mt-1 text-xs text-slate-500 dark:text-slate-300">Berikut ringkasan kondisi SDM PT Samudra Arunika Shipping.</p></div><div className="flex items-center gap-2"><span className="text-[11px] text-slate-500 dark:text-slate-300">Periode</span><select value={period} onChange={e => setPeriod(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold shadow-sm dark:bg-slate-800"><option>Nov 2026</option><option>Okt 2026</option><option>Sep 2026</option></select><button onClick={() => window.print()} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-100">Unduh laporan</button></div></div>

          {role === 'Karyawan' ? <div className="mb-5 rounded-xl border border-seafoam-100 bg-seafoam-50 p-4 text-sm text-ocean-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"><strong>Halo, Andi!</strong> Ini ringkasan personal Anda. Status simulasi absensi hari ini: <span className="font-semibold text-seafoam-600">Belum clock-in</span>.</div> : null}
          {role === 'Keuangan' ? <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"><strong>Akses Keuangan:</strong> nominal biaya ditampilkan sebagai simulasi; penggajian dapat dikelola dari menu Penggajian.</div> : null}

          <section aria-label="Ringkasan SDM" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard title={role === 'Karyawan' ? 'Kapal beroperasi' : 'Total karyawan aktif'} value={role === 'Karyawan' ? '6 kapal' : `${totalActual}`} detail={role === 'Karyawan' ? 'Armada SAS' : `${totalIdeal - totalActual} posisi belum terpenuhi`} trend={role === 'Karyawan' ? 'MV Samudra Jaya' : 'dari kebutuhan ideal 141'} icon="users" accent="blue" progress={Math.round(totalActual / totalIdeal * 100)} progressLabel="Pemenuhan formasi"/>
            <StatCard title={role === 'Karyawan' ? 'Saldo cuti tahunan' : 'Kehadiran hari ini'} value={role === 'Karyawan' ? '10 hari' : role === 'Direksi' ? '92,2%' : '118'} detail={role === 'Karyawan' ? 'dari 12 hari tersedia' : 'dari 128 karyawan terjadwal'} trend={role === 'Karyawan' ? '2 hari sedang diajukan' : 'Naik 2,4% dari kemarin'} icon="clock" accent="green" progress={role === 'Karyawan' ? 83 : 92} progressLabel={role === 'Karyawan' ? 'Hak cuti terpakai' : 'Tingkat kehadiran'}/>
            <StatCard title={role === 'Karyawan' ? 'Sertifikat aktif' : 'Persetujuan cuti'} value={role === 'Karyawan' ? '4' : `${leaveItems.length}`} detail={role === 'Karyawan' ? 'Tidak ada yang kedaluwarsa' : 'Menunggu tindakan Anda'} trend={role === 'Karyawan' ? 'Semua valid' : 'Perlu ditinjau'} icon="learn" accent="amber"/>
            <StatCard title={role === 'Karyawan' ? 'Penilaian kinerja' : 'Biaya SDM bulan ini'} value={role === 'Karyawan' ? '—' : rupiah(138_000_000)} detail={role === 'Karyawan' ? 'Periode penilaian berikutnya: Des' : 'Dari anggaran Rp150 jt'} trend={role === 'Karyawan' ? 'Periode berikutnya segera' : '92% dari anggaran'} icon={role === 'Karyawan' ? 'chart' : 'wallet'} accent="purple"/>
          </section>

          <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1.55fr_1fr]">
            <div className="surface rounded-xl border border-slate-200 bg-white p-5 shadow-card md:p-6"><div className="mb-4 flex flex-wrap items-start justify-between gap-2"><div><h3 className="text-sm font-bold">Tren kehadiran</h3><p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">Ringkasan kehadiran selama 7 hari terakhir</p></div><div className="flex gap-3 text-[10px]"><Legend color="#2aa88a" label="Hadir"/><Legend color="#f0b84c" label="Izin"/><Legend color="#e27c7c" label="Tidak hadir"/></div></div><div className="h-[220px] w-full"><ResponsiveContainer width="100%" height="100%"><AreaChart data={attendanceTrend} margin={{ top: 10, right: 4, left: -20, bottom: 0 }}><defs><linearGradient id="attend" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2aa88a" stopOpacity={0.2}/><stop offset="95%" stopColor="#2aa88a" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9eef1"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#82919d' }}/><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#82919d' }}/><Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e8eef1', fontSize: 12 }}/><Area type="monotone" dataKey="hadir" name="Hadir" stroke="#2aa88a" fill="url(#attend)" strokeWidth={2.5}/><Area type="monotone" dataKey="izin" name="Izin" stroke="#f0b84c" fill="transparent" strokeWidth={1.5}/><Area type="monotone" dataKey="alpa" name="Tidak hadir" stroke="#e27c7c" fill="transparent" strokeWidth={1.5}/></AreaChart></ResponsiveContainer></div></div>
            <div className="surface rounded-xl border border-slate-200 bg-white p-5 shadow-card md:p-6"><div className="flex items-start justify-between"><div><h3 className="text-sm font-bold">Komposisi biaya SDM</h3><p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">Realisasi periode {period}</p></div><button className="rounded-md px-2 py-1 text-[11px] font-semibold text-ocean-700 hover:bg-slate-50 dark:text-seafoam-100" onClick={() => window.alert('Laporan biaya akan tersedia di modul Penggajian.')}>Rincian <Icon name="arrow" size={13}/></button></div><div className="relative mx-auto h-[182px] max-w-[280px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={payrollLabels.map((name, i) => ({ name, value: payrollCost[i] }))} dataKey="value" nameKey="name" innerRadius={56} outerRadius={78} paddingAngle={3} stroke="none">{payrollCost.map((_, i) => <Cell key={i} fill={['#20536a','#2aa88a','#f0b84c','#7889bd','#bb82a8','#8ca7b4'][i]}/>)}</Pie><Tooltip formatter={(value) => `${value}%`} contentStyle={{ borderRadius: 10, border: '1px solid #e8eef1', fontSize: 12 }}/></PieChart></ResponsiveContainer><div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="text-[10px] text-slate-500 dark:text-slate-300">Total biaya</span><strong className="mt-1 text-sm">Rp138 jt</strong><span className="text-[10px] text-emerald-600">92% anggaran</span></div></div><div className="grid grid-cols-2 gap-x-3 gap-y-2">{payrollLabels.map((label, i) => <div key={label} className="flex items-center gap-2 text-[10px] text-slate-600 dark:text-slate-300"><i className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: ['#20536a','#2aa88a','#f0b84c','#7889bd','#bb82a8','#8ca7b4'][i] }}/><span className="truncate">{label}</span><b className="ml-auto">{payrollCost[i]}%</b></div>)}</div></div>
          </section>

          <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1.55fr_1fr]">
            <div className="surface overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card"><div className="flex flex-wrap items-center justify-between gap-2 px-5 pb-3 pt-5 md:px-6"><div><h3 className="text-sm font-bold">Formasi karyawan per posisi</h3><p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">Realisasi {totalActual} dari kebutuhan ideal {totalIdeal} orang</p></div><button onClick={() => window.alert('Daftar karyawan akan dibuka pada tahap berikutnya.')} className="flex items-center gap-1 text-[11px] font-semibold text-ocean-700 hover:underline dark:text-seafoam-100">Lihat semua <Icon name="arrow" size={13}/></button></div><div className="h-[225px] px-3 pb-3"><ResponsiveContainer width="100%" height="100%"><BarChart data={positions.slice(0, 7)} layout="vertical" margin={{ top: 2, right: 12, left: 8, bottom: 0 }} barCategoryGap={8}><CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e9eef1"/><XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#82919d' }}/><YAxis dataKey="name" type="category" width={132} axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#62727d' }}/><Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e8eef1', fontSize: 12 }}/><Bar dataKey="ideal" name="Kebutuhan ideal" fill="#dce7eb" radius={[0,4,4,0]} barSize={8}/><Bar dataKey="actual" name="Karyawan aktif" fill="#2aa88a" radius={[0,4,4,0]} barSize={8}/></BarChart></ResponsiveContainer></div></div>
            <div className="surface rounded-xl border border-slate-200 bg-white p-5 shadow-card md:p-6"><div className="mb-4 flex items-start justify-between"><div><h3 className="text-sm font-bold">Biaya SDM 6 bulan</h3><p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">Dalam juta Rupiah</p></div><span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">+4,2%</span></div><div className="h-[190px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={costTrend} margin={{ top: 6, right: 0, left: -22, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9eef1"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#82919d' }}/><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#82919d' }}/><Tooltip formatter={(value) => `Rp${value} jt`} contentStyle={{ borderRadius: 10, border: '1px solid #e8eef1', fontSize: 12 }}/><Bar dataKey="biaya" name="Biaya SDM" fill="#20536a" radius={[4,4,0,0]} barSize={22}/></BarChart></ResponsiveContainer></div></div>
          </section>

          <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">
            <div className="surface rounded-xl border border-slate-200 bg-white shadow-card"><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h3 className="text-sm font-bold">Persetujuan cuti</h3><p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">Pengajuan yang memerlukan tindakan</p></div><span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-800">{leaveItems.length} menunggu</span></div><div className="divide-y divide-slate-100">{leaveItems.length ? leaveItems.map((item, index) => <div key={item.name} className="flex flex-wrap items-center gap-3 px-5 py-3.5"><div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${item.color}`}>{item.initials}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{item.name}</p><p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-300">{item.department} · {item.dates}</p></div><span className="hidden rounded-md bg-slate-100 px-2 py-1 text-[9px] text-slate-600 dark:bg-slate-700 dark:text-slate-200 sm:block">{item.type}</span><div className="flex gap-1.5"><button onClick={() => decideLeave(index, 'ditolak')} className="rounded-md border border-slate-200 px-2 py-1.5 text-[10px] font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-700 dark:text-slate-200">Tolak</button><button onClick={() => decideLeave(index, 'disetujui')} className="rounded-md bg-ocean-900 px-2 py-1.5 text-[10px] font-semibold text-white hover:bg-ocean-800">Setujui</button></div></div>) : <div className="p-8 text-center"><div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Icon name="check"/></div><p className="mt-2 text-xs font-semibold">Semua pengajuan sudah ditinjau</p><p className="mt-1 text-[10px] text-slate-500 dark:text-slate-300">Tidak ada persetujuan yang menunggu.</p></div>}</div><div className="border-t border-slate-100 px-5 py-3"><button onClick={() => window.alert('Modul persetujuan cuti akan dibangun pada tahap berikutnya.')} className="text-[11px] font-semibold text-ocean-700 hover:underline dark:text-seafoam-100">Buka semua pengajuan →</button></div></div>
            <div className="surface rounded-xl border border-slate-200 bg-white shadow-card"><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h3 className="text-sm font-bold">Sertifikat segera kedaluwarsa</h3><p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">Perlu diperpanjang dalam 30 hari</p></div><span className="rounded-full bg-rose-50 px-2.5 py-1 text-[10px] font-bold text-rose-700">{expiringCertificates.length} sertifikat</span></div><div className="divide-y divide-slate-100">{expiringCertificates.map(cert => <div key={cert.employee} className="flex items-center gap-3 px-5 py-3.5"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700"><Icon name="learn" size={17}/></div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{cert.name}</p><p className="mt-0.5 truncate text-[10px] text-slate-500 dark:text-slate-300">{cert.employee} · {cert.role}</p></div><div className="text-right"><span className="block rounded-md bg-amber-50 px-2 py-1 text-[9px] font-semibold text-amber-800">{cert.status}</span><span className="mt-1 block text-[9px] text-slate-500 dark:text-slate-300">{cert.due}</span></div></div>)}</div><div className="border-t border-slate-100 px-5 py-3"><button onClick={() => window.alert('Daftar sertifikasi akan dibangun pada tahap berikutnya.')} className="text-[11px] font-semibold text-ocean-700 hover:underline dark:text-seafoam-100">Lihat daftar sertifikat →</button></div></div>
          </section>

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 py-4 text-[10px] text-slate-400"><span>© 2026 PT Samudra Arunika Shipping · Prototype HRIS</span><span>Data simulasi · Peran aktif: {role}</span></footer>
        </div>
      </main>
      <div className="fixed bottom-0 left-0 right-0 z-10 grid grid-cols-4 border-t border-slate-200 bg-white/95 px-2 pb-safe pt-2 backdrop-blur dark:border-slate-700 dark:bg-[#132330] lg:hidden">{[{ name: 'Beranda', icon: 'grid' }, { name: 'Tim', icon: 'users' }, { name: 'Cuti', icon: 'clock' }, { name: 'Lainnya', icon: 'menu' }].map((item, i) => <button key={item.name} onClick={() => i === 3 ? setMobileNav(true) : i === 0 ? window.scrollTo({ top: 0, behavior: 'smooth' }) : window.alert(`${item.name} akan tersedia di halaman berikutnya.`)} className={`flex flex-col items-center gap-1 pb-2 text-[9px] ${i === 0 ? 'font-bold text-ocean-800 dark:text-seafoam-100' : 'text-slate-500'}`}><Icon name={item.icon} size={17}/>{item.name}</button>)}</div>
    </div>
  );
}

function StatCard({ title, value, detail, trend, icon, accent, progress, progressLabel }: { title: string; value: string; detail: string; trend: string; icon: string; accent: string; progress?: number; progressLabel?: string }) {
  const colors: Record<string, string> = { blue: 'bg-blue-50 text-blue-700', green: 'bg-emerald-50 text-emerald-700', amber: 'bg-amber-50 text-amber-800', purple: 'bg-violet-50 text-violet-700' };
  return <article className="surface rounded-xl border border-slate-200 bg-white p-4 shadow-card md:p-5"><div className="flex items-start justify-between"><div><p className="text-[11px] font-medium text-slate-500 dark:text-slate-300">{title}</p><p className="mt-2 text-xl font-bold tracking-tight md:text-2xl">{value}</p></div><span className={`flex h-9 w-9 items-center justify-center rounded-lg ${colors[accent]}`}><Icon name={icon} size={18}/></span></div><p className="mt-1 text-[10px] text-slate-500 dark:text-slate-300">{detail}</p>{progress !== undefined ? <div className="mt-4"><div className="mb-1.5 flex justify-between text-[9px]"><span className="text-slate-500 dark:text-slate-300">{progressLabel}</span><b>{progress}%</b></div><div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700"><div className="h-full rounded-full bg-seafoam-500" style={{ width: `${progress}%` }}/></div></div> : <p className="mt-3 text-[9px] font-semibold text-emerald-700">↗ {trend}</p>}</article>;
}
function Legend({ color, label }: { color: string; label: string }) { return <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-300"><i className="h-2 w-2 rounded-full" style={{ backgroundColor: color }}/>{label}</span>; }
