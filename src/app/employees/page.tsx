'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

type Role = 'HR Admin' | 'Direksi' | 'Keuangan' | 'Supervisor' | 'Karyawan';
type Status = 'Aktif' | 'Cuti' | 'Nonaktif';
type Employee = {
  id: string; name: string; email: string; phone: string; position: string; division: string;
  location: string; status: Status; employeeType: 'Darat' | 'Kapal'; vessel: string; joinDate: string;
  employeeNumber: string; birthDate: string; address: string;
};

// Data contoh lokal. Saat integrasi, ganti pembacaan/penyimpanan ini dengan employee API/repository.
const seedEmployees: Employee[] = [
  { id: 'sas-001', employeeNumber: 'SAS-2020-001', name: 'Budi Hartono', email: 'budi.hartono@sas.co.id', phone: '0812-3456-7801', position: 'Master / Nakhoda', division: 'Armada', location: 'MV Samudra Jaya', status: 'Aktif', employeeType: 'Kapal', vessel: 'MV Samudra Jaya', joinDate: '2020-03-16', birthDate: '1982-05-21', address: 'Surabaya, Jawa Timur' },
  { id: 'sas-002', employeeNumber: 'SAS-2021-014', name: 'Rizky Pratama', email: 'rizky.pratama@sas.co.id', phone: '0813-4567-8202', position: 'Chief Officer', division: 'Armada', location: 'MV Arunika', status: 'Aktif', employeeType: 'Kapal', vessel: 'MV Arunika', joinDate: '2021-08-02', birthDate: '1988-10-12', address: 'Sidoarjo, Jawa Timur' },
  { id: 'sas-003', employeeNumber: 'SAS-2019-008', name: 'Agus Santoso', email: 'agus.santoso@sas.co.id', phone: '0812-2222-3003', position: 'ABK / Bosun', division: 'Armada', location: 'MV Samudra Jaya', status: 'Aktif', employeeType: 'Kapal', vessel: 'MV Samudra Jaya', joinDate: '2019-04-10', birthDate: '1985-02-08', address: 'Gresik, Jawa Timur' },
  { id: 'sas-004', employeeNumber: 'SAS-2018-003', name: 'Andi Prasetyo', email: 'andi.prasetyo@sas.co.id', phone: '0812-7788-4004', position: 'Shipping Operations Staff', division: 'Operasional', location: 'Kantor Surabaya', status: 'Aktif', employeeType: 'Darat', vessel: '—', joinDate: '2018-11-05', birthDate: '1991-07-14', address: 'Rungkut, Surabaya' },
  { id: 'sas-005', employeeNumber: 'SAS-2022-026', name: 'Siti Wulandari', email: 'siti.wulandari@sas.co.id', phone: '0813-9988-5005', position: 'HR / HCM Staff', division: 'Human Capital', location: 'Kantor Surabaya', status: 'Cuti', employeeType: 'Darat', vessel: '—', joinDate: '2022-01-17', birthDate: '1994-12-03', address: 'Wonokromo, Surabaya' },
  { id: 'sas-006', employeeNumber: 'SAS-2020-011', name: 'Rudi Mahendra', email: 'rudi.mahendra@sas.co.id', phone: '0812-3456-6006', position: 'Chief Engineer', division: 'Armada', location: 'MV Nusantara', status: 'Aktif', employeeType: 'Kapal', vessel: 'MV Nusantara', joinDate: '2020-06-22', birthDate: '1984-03-18', address: 'Malang, Jawa Timur' },
  { id: 'sas-007', employeeNumber: 'SAS-2017-005', name: 'Dewi Wulandari', email: 'dewi.wulandari@sas.co.id', phone: '0812-7654-7007', position: 'Finance & Accounting Staff', division: 'Keuangan', location: 'Kantor Surabaya', status: 'Aktif', employeeType: 'Darat', vessel: '—', joinDate: '2017-09-11', birthDate: '1989-09-25', address: 'Darmo, Surabaya' },
  { id: 'sas-008', employeeNumber: 'SAS-2023-031', name: 'Maya Kusuma', email: 'maya.kusuma@sas.co.id', phone: '0813-2468-8008', position: 'HSSE Staff', division: 'HSSE', location: 'Kantor Surabaya', status: 'Aktif', employeeType: 'Darat', vessel: '—', joinDate: '2023-02-13', birthDate: '1996-06-01', address: 'Waru, Sidoarjo' },
  { id: 'sas-009', employeeNumber: 'SAS-2021-019', name: 'Fajar Ramadhan', email: 'fajar.ramadhan@sas.co.id', phone: '0812-1234-9009', position: 'Marine Superintendent', division: 'Operasional', location: 'Kantor Surabaya', status: 'Aktif', employeeType: 'Darat', vessel: '—', joinDate: '2021-10-04', birthDate: '1987-01-30', address: 'Mulyorejo, Surabaya' },
  { id: 'sas-010', employeeNumber: 'SAS-2024-039', name: 'Nina Anggraini', email: 'nina.anggraini@sas.co.id', phone: '0812-1111-1010', position: 'Commercial Support', division: 'Komersial', location: 'Kantor Surabaya', status: 'Aktif', employeeType: 'Darat', vessel: '—', joinDate: '2024-03-01', birthDate: '1998-08-09', address: 'Tegalsari, Surabaya' },
  { id: 'sas-011', employeeNumber: 'SAS-2016-002', name: 'Hendra Wijaya', email: 'hendra.wijaya@sas.co.id', phone: '0813-3333-1111', position: 'ABK / Juru Mudi', division: 'Armada', location: 'MV Arunika', status: 'Nonaktif', employeeType: 'Kapal', vessel: 'MV Arunika', joinDate: '2016-07-18', birthDate: '1981-11-22', address: 'Banyuwangi, Jawa Timur' },
  { id: 'sas-012', employeeNumber: 'SAS-2022-029', name: 'Putri Lestari', email: 'putri.lestari@sas.co.id', phone: '0812-4444-1212', position: 'Shipping Operations Staff', division: 'Operasional', location: 'Kantor Surabaya', status: 'Aktif', employeeType: 'Darat', vessel: '—', joinDate: '2022-05-09', birthDate: '1995-04-16', address: 'Kenjeran, Surabaya' },
];
const roles: Role[] = ['HR Admin', 'Direksi', 'Keuangan', 'Supervisor', 'Karyawan'];
const divisions = ['Armada', 'Operasional', 'Human Capital', 'HSSE', 'Keuangan', 'Komersial'];
const locations = ['Kantor Surabaya', 'MV Samudra Jaya', 'MV Arunika', 'MV Nusantara', 'MV Bahari', 'MV Cakrawala', 'MV Selat'];
const inputClass = 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20';
const btnPrimary = 'inline-flex items-center justify-center rounded-lg bg-[#12364c] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1b5068] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600';

function emptyForm(): Omit<Employee, 'id'> {
  return { employeeNumber: '', name: '', email: '', phone: '', position: '', division: 'Armada', location: 'Kantor Surabaya', status: 'Aktif', employeeType: 'Darat', vessel: '—', joinDate: '', birthDate: '', address: '' };
}
function formatDate(value: string) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${value}T00:00:00`));
}
function initials(name: string) { return name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase(); }

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(seedEmployees);
  const [role, setRole] = useState<Role>('HR Admin');
  const [query, setQuery] = useState('');
  const [division, setDivision] = useState('Semua divisi');
  const [status, setStatus] = useState('Semua status');
  const [location, setLocation] = useState('Semua lokasi');
  const [sortBy, setSortBy] = useState<'name' | 'position' | 'joinDate'>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [form, setForm] = useState<Omit<Employee, 'id'>>(emptyForm());
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Employee | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    // Simulasi pemuatan data. Nantinya ganti dengan pemanggilan API dan penanganan respons.
    const timer = window.setTimeout(() => {
      try {
        const rawEmployees = localStorage.getItem('sas-employees');
        const savedRole = localStorage.getItem('sas-role') as Role | null;
        if (rawEmployees) setEmployees(JSON.parse(rawEmployees) as Employee[]);
        if (savedRole && roles.includes(savedRole)) setRole(savedRole);
      } catch {
        setLoadError('Data karyawan lokal tidak dapat dibaca. Coba muat ulang atau reset data browser.');
      } finally { setLoading(false); }
    }, 250);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!loading) {
      // TODO(API): ganti localStorage dengan endpoint employee CRUD; jangan simpan PII di browser produksi.
      localStorage.setItem('sas-employees', JSON.stringify(employees));
    }
  }, [employees, loading]);
  useEffect(() => { localStorage.setItem('sas-role', role); }, [role]);

  const permitted = useMemo(() => {
    if (role === 'Karyawan') return employees.filter(person => person.id === 'sas-004');
    if (role === 'Supervisor') return employees.filter(person => ['Operasional', 'Armada'].includes(person.division));
    return employees;
  }, [employees, role]);
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('id-ID');
    return permitted.filter(person => {
      const matchesQuery = !normalized || [person.name, person.employeeNumber, person.position, person.email].some(value => value.toLocaleLowerCase('id-ID').includes(normalized));
      return matchesQuery && (division === 'Semua divisi' || person.division === division) && (status === 'Semua status' || person.status === status) && (location === 'Semua lokasi' || person.location === location);
    }).sort((a, b) => {
      const result = a[sortBy].localeCompare(b[sortBy], 'id-ID');
      return sortDirection === 'asc' ? result : -result;
    });
  }, [permitted, query, division, status, location, sortBy, sortDirection]);
  const canEdit = role === 'HR Admin';

  function openCreate() { setForm(emptyForm()); setEditingId(null); setFormErrors({}); setShowForm(true); }
  function openEdit(person: Employee) {
    if (!canEdit) return;
    const { id: _id, ...data } = person;
    setForm(data); setEditingId(person.id); setFormErrors({}); setShowForm(true);
  }
  function validate(): boolean {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Nama lengkap wajib diisi.';
    if (!form.employeeNumber.trim()) errors.employeeNumber = 'Nomor karyawan wajib diisi.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Masukkan alamat email yang valid, contoh: nama@sas.co.id.';
    if (!/^[0-9+()\-\s]{8,18}$/.test(form.phone)) errors.phone = 'Masukkan nomor telepon yang valid (8–18 karakter).';
    if (!form.position.trim()) errors.position = 'Jabatan wajib diisi.';
    if (!form.joinDate) errors.joinDate = 'Tanggal bergabung wajib diisi.';
    if (form.joinDate && form.joinDate > new Date().toISOString().slice(0, 10)) errors.joinDate = 'Tanggal bergabung tidak boleh di masa depan.';
    if (employees.some(person => person.employeeNumber.toLowerCase() === form.employeeNumber.trim().toLowerCase() && person.id !== editingId)) errors.employeeNumber = 'Nomor karyawan sudah digunakan.';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }
  function saveEmployee(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    if (editingId) {
      setEmployees(current => current.map(person => person.id === editingId ? { ...form, id: editingId } : person));
      setNotice(`Data ${form.name} berhasil diperbarui.`);
    } else {
      const newEmployee: Employee = { ...form, id: `sas-${Date.now()}` };
      setEmployees(current => [newEmployee, ...current]);
      setNotice(`Data ${form.name} berhasil ditambahkan.`);
    }
    setShowForm(false);
  }
  function deleteEmployee(person: Employee) {
    if (!canEdit || !window.confirm(`Hapus data ${person.name}? Tindakan ini hanya menghapus data simulasi lokal.`)) return;
    setEmployees(current => current.filter(item => item.id !== person.id));
    setSelected(null);
    setNotice(`Data ${person.name} dihapus dari simulasi.`);
  }
  function exportCsv() {
    const header = ['No. Karyawan', 'Nama', 'Email', 'Telepon', 'Jabatan', 'Divisi', 'Lokasi Kerja', 'Status', 'Tipe Karyawan', 'Tanggal Bergabung'];
    const rows = filtered.map(person => [person.employeeNumber, person.name, person.email, person.phone, person.position, person.division, person.location, person.status, person.employeeType, person.joinDate]);
    const csv = [header, ...rows].map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'data-karyawan-sas.csv'; anchor.click(); URL.revokeObjectURL(url);
  }
  function sort(field: 'name' | 'position' | 'joinDate') {
    if (sortBy === field) setSortDirection(direction => direction === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setSortDirection('asc'); }
  }

  return <main className="min-h-screen bg-[#f5f8fa] text-slate-800">
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-[1440px] items-center justify-between gap-3 px-4 md:px-8">
        <div className="flex items-center gap-3"><Link href="/" className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#12364c] text-sm font-bold text-white" aria-label="Kembali ke Dashboard">S</Link><div><p className="text-[10px] text-slate-500"><Link href="/" className="hover:underline">SAS People</Link> / Data Karyawan</p><h1 className="text-sm font-bold">Data Karyawan</h1></div></div>
        <div className="flex items-center gap-2"><label htmlFor="role" className="sr-only">Pilih simulasi peran</label><select id="role" value={role} onChange={event => setRole(event.target.value as Role)} className="max-w-[145px] rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs font-semibold sm:px-3">{roles.map(item => <option key={item}>{item}</option>)}</select><Link href="/" className="hidden rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold hover:bg-slate-50 sm:inline-flex">Dashboard</Link></div>
      </div>
    </header>
    <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-6 md:px-8 md:pt-8">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-medium text-slate-500">Human Capital / Direktori</p><h2 className="mt-1 text-2xl font-bold tracking-tight">Direktori karyawan</h2><p className="mt-1 text-sm text-slate-500">Kelola informasi karyawan darat dan awak kapal SAS.</p></div><div className="flex flex-wrap gap-2"><button onClick={exportCsv} className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Ekspor CSV</button>{canEdit && <button onClick={openCreate} className={btnPrimary}>＋ <span className="ml-1">Tambah karyawan</span></button>}</div></div>
      {notice && <div role="status" className="mb-4 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"><span>{notice}</span><button onClick={() => setNotice('')} className="ml-3 font-bold" aria-label="Tutup pemberitahuan">×</button></div>}
      <section className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Ringkasan karyawan">
        <SummaryCard label="Total kebutuhan ideal" value="141" detail="102 awak kapal · 39 staf darat" />
        <SummaryCard label="Data dalam prototipe" value={`${employees.length}`} detail="Sampel karyawan lokal" />
        <SummaryCard label="Karyawan aktif (sampel)" value={`${employees.filter(item => item.status === 'Aktif').length}`} detail={`${employees.filter(item => item.employeeType === 'Kapal').length} awak kapal · ${employees.filter(item => item.employeeType === 'Darat').length} staf darat`} />
      </section>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-4 md:p-5"><div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(220px,1.5fr)_repeat(3,minmax(150px,1fr))]">
          <label className="relative"><span className="sr-only">Cari karyawan</span><span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Cari nama, nomor, jabatan, email..." className={`${inputClass} mt-0 pl-9`} /></label>
          <FilterSelect label="Divisi" value={division} onChange={setDivision} options={['Semua divisi', ...divisions]} />
          <FilterSelect label="Status" value={status} onChange={setStatus} options={['Semua status', 'Aktif', 'Cuti', 'Nonaktif']} />
          <FilterSelect label="Lokasi kerja" value={location} onChange={setLocation} options={['Semua lokasi', ...locations]} />
        </div><div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-500"><span>Menampilkan <strong className="text-slate-800">{filtered.length}</strong> dari {permitted.length} data yang dapat dilihat</span><button onClick={() => { setQuery(''); setDivision('Semua divisi'); setStatus('Semua status'); setLocation('Semua lokasi'); }} className="font-semibold text-teal-800 hover:underline">Reset filter</button></div></div>
        {loading ? <div className="space-y-3 p-5" aria-label="Memuat data karyawan"><div className="h-10 animate-pulse rounded bg-slate-100"/><div className="h-12 animate-pulse rounded bg-slate-100"/><div className="h-12 animate-pulse rounded bg-slate-100"/><p className="text-center text-xs text-slate-500">Memuat data karyawan…</p></div> : loadError ? <div role="alert" className="m-5 rounded-lg border border-rose-200 bg-rose-50 p-5 text-sm text-rose-900"><strong>Data gagal dimuat</strong><p className="mt-1">{loadError}</p><button onClick={() => window.location.reload()} className="mt-3 rounded border border-rose-300 px-3 py-2 text-xs font-semibold">Coba lagi</button></div> : filtered.length === 0 ? <div className="p-12 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xl">⌕</div><h3 className="mt-3 text-sm font-bold">Tidak ada karyawan ditemukan</h3><p className="mt-1 text-xs text-slate-500">Coba ubah kata kunci atau filter yang dipilih.</p><button onClick={() => { setQuery(''); setDivision('Semua divisi'); setStatus('Semua status'); setLocation('Semua lokasi'); }} className="mt-3 text-xs font-semibold text-teal-800 hover:underline">Hapus semua filter</button></div> : <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm"><thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3 font-semibold">Karyawan</th><th className="px-4 py-3 font-semibold"><SortButton label="Jabatan" active={sortBy === 'position'} direction={sortDirection} onClick={() => sort('position')} /></th><th className="px-4 py-3 font-semibold">Divisi</th><th className="px-4 py-3 font-semibold">Lokasi</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold"><SortButton label="Bergabung" active={sortBy === 'joinDate'} direction={sortDirection} onClick={() => sort('joinDate')} /></th><th className="px-4 py-3 font-semibold">Aksi</th></tr></thead><tbody className="divide-y divide-slate-100">{filtered.map(person => <tr key={person.id} className="hover:bg-slate-50/80"><td className="px-5 py-3.5"><button onClick={() => setSelected(person)} className="flex items-center gap-3 text-left"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e1f1ec] text-[11px] font-bold text-[#174d51]">{initials(person.name)}</span><span><span className="block font-semibold text-slate-800 hover:text-teal-800">{person.name}</span><span className="mt-0.5 block text-[11px] text-slate-500">{person.employeeNumber} · {person.email}</span></span></button></td><td className="px-4 py-3.5"><span className="font-medium">{person.position}</span><span className="mt-0.5 block text-[11px] text-slate-500">{person.employeeType}</span></td><td className="px-4 py-3.5 text-slate-600">{person.division}</td><td className="px-4 py-3.5 text-slate-600">{person.location}</td><td className="px-4 py-3.5"><StatusBadge status={person.status}/></td><td className="px-4 py-3.5 text-slate-600">{formatDate(person.joinDate)}</td><td className="px-4 py-3.5"><div className="flex items-center gap-2"><button onClick={() => setSelected(person)} className="rounded-md px-2 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-50">Profil</button>{canEdit && <button onClick={() => openEdit(person)} className="rounded-md px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100">Edit</button>}</div></td></tr>)}</tbody></table>
        </div>}
        {!loading && !loadError && filtered.length > 0 && <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-5 py-3 text-xs text-slate-500"><span>Data mock · Perubahan tersimpan di browser ini</span><span>Urut: {sortBy === 'joinDate' ? 'tanggal bergabung' : sortBy === 'position' ? 'jabatan' : 'nama'} ({sortDirection === 'asc' ? 'A–Z' : 'Z–A'})</span></div>}
      </section>
      <p className="mt-4 text-[11px] text-slate-400">Data contoh bukan data karyawan aktual. Akses peran pada prototipe hanya simulasi antarmuka, bukan kontrol keamanan.</p>
    </div>

    {showForm && <div className="fixed inset-0 z-40 flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-4" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setShowForm(false); }}><section role="dialog" aria-modal="true" aria-labelledby="form-title" className="max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-7"><div className="mb-5 flex items-start justify-between"><div><p className="text-xs font-semibold text-teal-800">Human Capital / Direktori</p><h2 id="form-title" className="mt-1 text-xl font-bold">{editingId ? 'Edit data karyawan' : 'Tambah karyawan'}</h2><p className="mt-1 text-xs text-slate-500">Lengkapi informasi dasar karyawan.</p></div><button onClick={() => setShowForm(false)} aria-label="Tutup formulir" className="rounded-lg px-2 py-1 text-xl text-slate-500 hover:bg-slate-100">×</button></div><form onSubmit={saveEmployee} noValidate><div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <FormField label="Nama lengkap" error={formErrors.name}><input className={inputClass} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Nama sesuai identitas" /></FormField>
      <FormField label="Nomor karyawan" error={formErrors.employeeNumber}><input className={inputClass} value={form.employeeNumber} onChange={e => setForm({ ...form, employeeNumber: e.target.value })} placeholder="SAS-2026-001" /></FormField>
      <FormField label="Email" error={formErrors.email}><input type="email" className={inputClass} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="nama@sas.co.id" /></FormField>
      <FormField label="Nomor telepon" error={formErrors.phone}><input className={inputClass} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="08xx-xxxx-xxxx" /></FormField>
      <FormField label="Jabatan" error={formErrors.position}><input className={inputClass} value={form.position} onChange={e => setForm({ ...form, position: e.target.value })} placeholder="Contoh: Marine Superintendent" /></FormField>
      <FormField label="Divisi"><select className={inputClass} value={form.division} onChange={e => setForm({ ...form, division: e.target.value })}>{divisions.map(item => <option key={item}>{item}</option>)}</select></FormField>
      <FormField label="Tipe karyawan"><select className={inputClass} value={form.employeeType} onChange={e => setForm({ ...form, employeeType: e.target.value as Employee['employeeType'] })}><option>Darat</option><option>Kapal</option></select></FormField>
      <FormField label="Lokasi kerja"><select className={inputClass} value={form.location} onChange={e => setForm({ ...form, location: e.target.value, vessel: e.target.value.startsWith('MV ') ? e.target.value : '—' })}>{locations.map(item => <option key={item}>{item}</option>)}</select></FormField>
      <FormField label="Status"><select className={inputClass} value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Status })}><option>Aktif</option><option>Cuti</option><option>Nonaktif</option></select></FormField>
      <FormField label="Tanggal bergabung" error={formErrors.joinDate}><input type="date" className={inputClass} value={form.joinDate} onChange={e => setForm({ ...form, joinDate: e.target.value })} /></FormField>
      <FormField label="Tanggal lahir"><input type="date" className={inputClass} value={form.birthDate} onChange={e => setForm({ ...form, birthDate: e.target.value })} /></FormField>
      <FormField label="Alamat" className="sm:col-span-2"><textarea rows={2} className={inputClass} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Kota, provinsi" /></FormField>
      </div><div className="mt-6 flex flex-col-reverse justify-end gap-2 border-t border-slate-100 pt-4 sm:flex-row"><button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Batal</button><button type="submit" className={btnPrimary}>{editingId ? 'Simpan perubahan' : 'Tambah karyawan'}</button></div></form></section></div>}

    {selected && <div className="fixed inset-0 z-40 flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-4" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelected(null); }}><section role="dialog" aria-modal="true" aria-labelledby="profile-title" className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-7"><div className="flex items-start justify-between"><div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e1f1ec] font-bold text-[#174d51]">{initials(selected.name)}</span><div><h2 id="profile-title" className="text-lg font-bold">{selected.name}</h2><p className="text-xs text-slate-500">{selected.employeeNumber} · {selected.position}</p></div></div><button onClick={() => setSelected(null)} aria-label="Tutup profil" className="rounded-lg px-2 py-1 text-xl text-slate-500 hover:bg-slate-100">×</button></div><div className="mt-5 flex flex-wrap items-center gap-2"><StatusBadge status={selected.status}/><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">{selected.division}</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">{selected.location}</span></div><div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2"><Detail label="Email" value={selected.email}/><Detail label="Telepon" value={selected.phone}/><Detail label="Tanggal lahir" value={formatDate(selected.birthDate)}/><Detail label="Tanggal bergabung" value={formatDate(selected.joinDate)}/><Detail label="Tipe karyawan" value={selected.employeeType}/><Detail label="Kapal" value={selected.vessel}/><Detail label="Alamat" value={selected.address}/></div><div className="mt-6 rounded-xl border border-slate-200 p-4"><h3 className="text-sm font-bold">Riwayat jabatan</h3><div className="mt-3 border-l-2 border-teal-200 pl-4"><p className="text-sm font-semibold">{selected.position}</p><p className="mt-1 text-xs text-slate-500">{selected.division} · sejak {formatDate(selected.joinDate)}</p></div></div><div className="mt-4 rounded-xl border border-slate-200 p-4"><h3 className="text-sm font-bold">Dokumen</h3><p className="mt-2 text-xs text-slate-500">Belum ada dokumen pada data simulasi. Modul unggah dokumen dapat ditambahkan saat API tersedia.</p></div><div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4">{canEdit && <><button onClick={() => deleteEmployee(selected)} className="mr-auto rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50">Hapus</button><button onClick={() => { const person = selected; setSelected(null); openEdit(person); }} className={btnPrimary}>Edit profil</button></>}<button onClick={() => setSelected(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold">Tutup</button></div></section></div>}
  </main>;
}

function SummaryCard({ label, value, detail }: { label: string; value: string; detail: string }) { return <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs font-medium text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold text-slate-800">{value}</p><p className="mt-1 text-[11px] text-slate-500">{detail}</p></article>; }
function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) { return <label><span className="sr-only">Filter {label}</span><select value={value} onChange={e => onChange(e.target.value)} className={`${inputClass} mt-0`} aria-label={`Filter ${label}`}>{options.map(option => <option key={option}>{option}</option>)}</select></label>; }
function StatusBadge({ status }: { status: Status }) { const style = status === 'Aktif' ? 'bg-emerald-50 text-emerald-800' : status === 'Cuti' ? 'bg-amber-50 text-amber-800' : 'bg-slate-100 text-slate-600'; return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${style}`}><i className={`h-1.5 w-1.5 rounded-full ${status === 'Aktif' ? 'bg-emerald-600' : status === 'Cuti' ? 'bg-amber-600' : 'bg-slate-500'}`}/>{status}</span>; }
function SortButton({ label, active, direction, onClick }: { label: string; active: boolean; direction: 'asc' | 'desc'; onClick: () => void }) { return <button onClick={onClick} className="inline-flex items-center gap-1 hover:text-slate-900">{label}<span aria-hidden="true">{active ? direction === 'asc' ? '↑' : '↓' : '↕'}</span><span className="sr-only">urutkan</span></button>; }
function FormField({ label, error, className = '', children }: { label: string; error?: string; className?: string; children: React.ReactNode }) { return <label className={`block text-xs font-semibold text-slate-700 ${className}`}>{label}{children}{error && <span role="alert" className="mt-1 block text-[11px] font-medium text-rose-700">{error}</span>}</label>; }
function Detail({ label, value }: { label: string; value: string }) { return <div><p className="text-[11px] font-medium text-slate-500">{label}</p><p className="mt-1 break-words text-sm font-medium text-slate-800">{value || '—'}</p></div>; }
