'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

type Stage = 'Company Session' | 'Psikotes' | 'TIU' | 'TKB' | 'Final Interview' | 'Keputusan';
type Candidate = {
  id: string; name: string; position: string; stage: Stage; initials: string;
  source: string; score: number | null; age: number; experience: string;
};
type Opening = { id: string; title: string; division: string; location: string; openings: number; applicants: number; status: 'Aktif' | 'Ditutup' };

const stages: Stage[] = ['Company Session', 'Psikotes', 'TIU', 'TKB', 'Final Interview', 'Keputusan'];
const stageColors: Record<Stage, string> = {
  'Company Session': 'bg-sky-50 border-sky-200', Psikotes: 'bg-violet-50 border-violet-200', TIU: 'bg-amber-50 border-amber-200',
  TKB: 'bg-teal-50 border-teal-200', 'Final Interview': 'bg-indigo-50 border-indigo-200', Keputusan: 'bg-emerald-50 border-emerald-200'
};
const openingsSeed: Opening[] = [
  { id: 'JOB-001', title: 'Master / Nakhoda', division: 'Armada', location: 'MV Samudra Jaya', openings: 1, applicants: 8, status: 'Aktif' },
  { id: 'JOB-002', title: 'Chief Officer', division: 'Armada', location: 'Multi-vessel', openings: 2, applicants: 14, status: 'Aktif' },
  { id: 'JOB-003', title: 'Shipping Operations Staff', division: 'Operasional', location: 'Kantor Surabaya', openings: 3, applicants: 21, status: 'Aktif' },
  { id: 'JOB-004', title: 'HSSE Officer', division: 'HSSE', location: 'Kantor Surabaya', openings: 1, applicants: 9, status: 'Aktif' },
];
const candidatesSeed: Candidate[] = [
  { id: 'C-001', name: 'Arif Nugroho', position: 'Chief Officer', stage: 'Company Session', initials: 'AN', source: 'LinkedIn', score: null, age: 32, experience: '8 tahun' },
  { id: 'C-002', name: 'Maya Pratiwi', position: 'Shipping Operations Staff', stage: 'Company Session', initials: 'MP', source: 'Website SAS', score: null, age: 27, experience: '4 tahun' },
  { id: 'C-003', name: 'Dimas Raharja', position: 'Master / Nakhoda', stage: 'Psikotes', initials: 'DR', source: 'Referral', score: 78, age: 38, experience: '14 tahun' },
  { id: 'C-004', name: 'Nabila Putri', position: 'HSSE Officer', stage: 'Psikotes', initials: 'NP', source: 'LinkedIn', score: 82, age: 29, experience: '5 tahun' },
  { id: 'C-005', name: 'Raka Firmansyah', position: 'Chief Officer', stage: 'TIU', initials: 'RF', source: 'Website SAS', score: 84, age: 30, experience: '7 tahun' },
  { id: 'C-006', name: 'Sinta Maharani', position: 'Shipping Operations Staff', stage: 'TIU', initials: 'SM', source: 'Job Fair', score: 76, age: 26, experience: '3 tahun' },
  { id: 'C-007', name: 'Eko Saputra', position: 'Master / Nakhoda', stage: 'TKB', initials: 'ES', source: 'Referral', score: 88, age: 40, experience: '16 tahun' },
  { id: 'C-008', name: 'Lina Oktavia', position: 'HSSE Officer', stage: 'TKB', initials: 'LO', source: 'LinkedIn', score: 85, age: 31, experience: '6 tahun' },
  { id: 'C-009', name: 'Bagus Aditya', position: 'Chief Officer', stage: 'Final Interview', initials: 'BA', source: 'Website SAS', score: 91, age: 33, experience: '9 tahun' },
  { id: 'C-010', name: 'Rina Kusuma', position: 'Shipping Operations Staff', stage: 'Final Interview', initials: 'RK', source: 'LinkedIn', score: 87, age: 28, experience: '5 tahun' },
  { id: 'C-011', name: 'Yusuf Hidayat', position: 'Master / Nakhoda', stage: 'Keputusan', initials: 'YH', source: 'Referral', score: 93, age: 39, experience: '15 tahun' },
  { id: 'C-012', name: 'Wulan Sari', position: 'HSSE Officer', stage: 'Keputusan', initials: 'WS', source: 'Website SAS', score: 89, age: 30, experience: '7 tahun' },
];

export default function RecruitmentPage() {
  const [openings, setOpenings] = useState(openingsSeed);
  const [candidates, setCandidates] = useState<Candidate[]>(candidatesSeed);
  const [filterPosition, setFilterPosition] = useState('Semua posisi');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [scoreDraft, setScoreDraft] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const c = localStorage.getItem('sas-candidates');
        const o = localStorage.getItem('sas-openings');
        if (c) setCandidates(JSON.parse(c));
        if (o) setOpenings(JSON.parse(o));
      } catch { setError('Data rekrutmen tidak dapat dimuat dari penyimpanan lokal.'); }
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!loading) {
      // TODO(API): ganti localStorage dengan recruitment API (lowongan, pelamar, stage & scoring).
      localStorage.setItem('sas-candidates', JSON.stringify(candidates));
      localStorage.setItem('sas-openings', JSON.stringify(openings));
    }
  }, [candidates, openings, loading]);

  const positions = useMemo(() => ['Semua posisi', ...Array.from(new Set(candidates.map(c => c.position)))], [candidates]);
  const visibleCandidates = useMemo(() => candidates.filter(c =>
    (filterPosition === 'Semua posisi' || c.position === filterPosition) &&
    (!search || `${c.name} ${c.position} ${c.source}`.toLowerCase().includes(search.toLowerCase()))
  ), [candidates, filterPosition, search]);

  function openCandidate(candidate: Candidate) { setSelected(candidate); setScoreDraft(candidate.score?.toString() ?? ''); }
  function saveScore() {
    if (!selected) return;
    const score = Number(scoreDraft);
    if (!scoreDraft || !Number.isInteger(score) || score < 0 || score > 100) { setNotice('Skor harus berupa angka bulat dari 0 sampai 100.'); return; }
    setCandidates(current => current.map(c => c.id === selected.id ? { ...c, score } : c));
    setSelected({ ...selected, score });
    setNotice(`Skor ${selected.name} pada tahap ${selected.stage} berhasil disimpan.`);
  }
  function moveStage(direction: -1 | 1) {
    if (!selected) return;
    const index = stages.indexOf(selected.stage);
    const nextIndex = Math.max(0, Math.min(stages.length - 1, index + direction));
    if (nextIndex === index) return;
    const updated = { ...selected, stage: stages[nextIndex] };
    setCandidates(current => current.map(c => c.id === selected.id ? updated : c));
    setSelected(updated);
    setNotice(`Kandidat dipindahkan ke ${updated.stage}.`);
  }
  function convertCandidate() {
    if (!selected) return;
    if (selected.stage !== 'Keputusan' || (selected.score !== null && selected.score < 70)) {
      setNotice('Konversi hanya tersedia untuk kandidat pada tahap Keputusan dan skor minimal 70.');
      return;
    }
    try {
      const raw = localStorage.getItem('sas-employees');
      const employees = raw ? JSON.parse(raw) : [];
      employees.unshift({
        id: `recruit-${selected.id}`, employeeNumber: `SAS-2026-${selected.id.replace('C-', '')}`,
        name: selected.name, email: `${selected.name.toLower.toLowerCase().replace(/[^a-z]/g, '.')}@sas.co.id`,
        phone: '0812-0000-0000', position: selected.position,
        division: selected.position.includes('HSSE') ? 'HSSE' : selected.position.includes('Operations') ? 'Operasional' : 'Armada',
        location: 'Kantor Surabaya', status: 'Aktif', employeeType: 'Darat', vessel: '—',
        joinDate: new Date().toISOString().slice(0, 10), birthDate: '1995-01-01', address: 'Surabaya, Jawa Timur'
      });
      localStorage.setItem('sas-employees', JSON.stringify(employees));
      setCandidates(current => current.filter(c => c.id !== selected.id));
      setSelected(null);
      setNotice(`${selected.name} berhasil dikonversi menjadi data karyawan mock.`);
    } catch { setNotice('Konversi gagal. Periksa penyimpanan browser dan coba kembali.'); }
  }

  return <main className="min-h-screen bg-[#f4f7f8] text-slate-800">
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur"><div className="mx-auto flex min-h-16 max-w-[1600px] items-center justify-between px-4 md:px-8"><div className="flex items-center gap-3"><Link href="/" className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#12364c] text-sm font-bold text-white" aria-label="Dashboard">S</Link><div><p className="text-[10px] text-slate-500"><Link href="/">SAS People</Link> / Rekrutmen</p><h1 className="text-sm font-bold">Rekrutmen</h1></div></div><Link href="/employees" className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold hover:bg-slate-50">Data karyawan</Link></div></header>
    <div className="mx-auto max-w-[1600px] px-4 pb-10 pt-6 md:px-8">
      <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="text-xs font-medium text-slate-500">Human Capital / Talent Acquisition</p><h2 className="mt-1 text-2xl font-bold">Proses rekrutmen</h2></div><button onClick={() => setNotice('Form lowongan baru tersedia pada versi lanjutan.')} className="rounded-lg bg-[#12364c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1b5068]">＋ Buat lowongan</button></div>
      {notice && <div role="status" className="mb-4 flex items-center justify-between rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Tutup pemberitahuan" className="ml-3 font-bold">×</button></div>}

      <section className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4"><Summary label="Lowongan aktif" value={openings.filter(o => o.status === 'Aktif').length.toString()} /><Summary label="Total pelamar" value={candidates.length.toString()} /><Summary label="Tahap wawancara" value={candidates.filter(c => c.stage === 'Final Interview').length.toString()} /><Summary label="Menunggu keputusan" value={candidates.filter(c => c.stage === 'Keputusan').length.toString()} /></section>

      <section className="mb-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="mb-3 flex items-center justify-between"><div><h3 className="text-sm font-bold">Lowongan pekerjaan</h3><p className="mt-1 text-[11px] text-slate-500">Posisi yang sedang aktif direkrut</p></div></div><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{openings.map(opening => <article key={opening.id} className="rounded-xl border border-slate-200 p-4"><div className="flex items-start justify-between"><span className="text-[10px] font-bold text-slate-400">{opening.id}</span><span className={`rounded-full px-2 py-1 text-[10px] font-bold ${opening.status === 'Aktif' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{opening.status}</span></div><h4 className="mt-2 text-sm font-bold">{opening.title}</h4><p className="mt-1 text-[11px] text-slate-500">{opening.division} · {opening.location}</p><div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs"><span className="text-slate-500">{opening.openings} kebutuhan</span><strong>{opening.applicants} pelamar</strong></div></article>)}</div></section>

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm"><div className="flex flex-col gap-3 border-b border-slate-200 p-4 md:flex-row md:items-center md:justify-between"><div><h3 className="text-sm font-bold">Kanban kandidat</h3><p className="mt-1 text-[11px] text-slate-500">Pindahkan kandidat antar tahap melalui panel detail</p></div><div className="flex flex-col gap-2 sm:flex-row"><label className="sr-only" htmlFor="candidate-search">Cari kandidat</label><input id="candidate-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari kandidat..." className="rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-teal-600"/><label className="sr-only" htmlFor="position-filter">Filter posisi</label><select id="position-filter" value={filterPosition} onChange={e => setFilterPosition(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-xs">{positions.map(p => <option key={p}>{p}</option>)}</select></div></div>
        {loading ? <div className="grid grid-cols-6 gap-3 overflow-x-auto p-4">{stages.map(s => <div key={s} className="h-48 min-w-[220px] animate-pulse rounded-lg bg-slate-100" />)}</div> : error ? <div role="alert" className="m-4 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">{error}</div> : <div className="overflow-x-auto"><div className="grid min-w-[1320px] grid-cols-6 gap-3 p-4">{stages.map(stage => { const cards = visibleCandidates.filter(c => c.stage === stage); return <div key={stage} className={`rounded-xl border p-3 ${stageColors[stage]}`}><div className="mb-3 flex items-center justify-between"><h4 className="text-[11px] font-bold">{stage}</h4><span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600">{cards.length}</span></div><div className="space-y-2">{cards.map(candidate => <button key={candidate.id} onClick={() => openCandidate(candidate)} className="w-full rounded-lg border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#dcefe9] text-[10px] font-bold text-[#174d51]">{candidate.initials}</span><div className="min-w-0"><p className="truncate text-xs font-bold">{candidate.name}</p><p className="mt-0.5 truncate text-[10px] text-slate-500">{candidate.position}</p></div></div><div className="mt-3 flex items-center justify-between text-[10px] text-slate-500"><span>{candidate.source}</span><span className="font-bold text-slate-700">{candidate.score ?? '—'} <span className="font-normal">skor</span></span></div></button>)}{cards.length === 0 && <div className="py-8 text-center text-[10px] text-slate-400">Tidak ada kandidat</div>}</div></div>; })}</div></div>}</section>
    </div>

    {selected && <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 sm:items-center sm:p-4" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setSelected(null); }}><section role="dialog" aria-modal="true" aria-labelledby="candidate-title" className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 shadow-xl sm:rounded-2xl"><div className="flex items-start justify-between"><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dcefe9] text-xs font-bold text-[#174d51]">{selected.initials}</span><div><p className="text-[10px] text-slate-500">{selected.id} · {selected.source}</p><h2 id="candidate-title" className="mt-0.5 text-lg font-bold">{selected.name}</h2></div></div><button onClick={() => setSelected(null)} aria-label="Tutup detail" className="rounded-lg px-2 text-xl text-slate-500 hover:bg-slate-100">×</button></div><div className="mt-5 grid grid-cols-3 gap-2"><Detail label="Posisi" value={selected.position}/><Detail label="Usia" value={`${selected.age} tahun`}/><Detail label="Pengalaman" value={selected.experience}/></div><div className="mt-5"><label className="text-xs font-bold" htmlFor="stage-score">Skor tahap {selected.stage}</label><div className="mt-2 flex gap-2"><input id="stage-score" type="number" min="0" max="100" value={scoreDraft} onChange={e => setScoreDraft(e.target.value)} placeholder="0–100" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"/><button onClick={saveScore} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-50">Simpan skor</button></div><p className="mt-1 text-[10px] text-slate-500">Skor saat ini: {selected.score ?? 'belum dinilai'} / 100</p></div><div className="mt-5 rounded-xl border border-slate-200 p-4"><p className="text-xs font-bold">Tahap seleksi saat ini</p><p className="mt-1 text-sm text-teal-800">{selected.stage}</p><div className="mt-3 flex gap-2"><button onClick={() => moveStage(-1)} disabled={stages.indexOf(selected.stage) === 0} class="hidden">←</button><button onClick={() => moveStage(-1)} disabled={stages.indexOf(selected.stage) === 0} className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40">← Tahap sebelumnya</button><button onClick={() => moveStage(1)} disabled={stages.indexOf(selected.stage) === stages.length - 1} className="flex-1 rounded-lg bg-[#12364c] px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">Tahap berikutnya →</button></div></div>{selected.stage === 'Keputusan' && <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4"><p className="text-xs font-bold text-emerald-900">Keputusan kandidat</p><p className="mt-1 text-[11px] text-emerald-800">Kandidat dapat dikonversi jika telah mencapai tahap keputusan dengan skor minimal 70.</p><button onClick={convertCandidate} className="mt-3 w-full rounded-lg bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white hover:bg-emerald-800">Konversi menjadi karyawan</button></div>}<div className="mt-5 flex justify-end"><button onClick={() => setSelected(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold">Tutup</button></div></section></div>}
  </main>;
}

function Summary({ label, value }: { label: string; value: string }) { return <article className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-[11px] text-slate-500">{label}</p><p class="mt-1 text-2xl font-bold">{value}</p></article>; }
function Detail({ label, value }: { label: string; value: string }) { return <div className="rounded-lg bg-slate-50 p-3"><p className="text-[10px] text-slate-500">{label}</p><p className="mt-1 break-words text-xs font-bold">{value}</p></div>; }
