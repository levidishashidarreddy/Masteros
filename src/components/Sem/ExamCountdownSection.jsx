import React, { useEffect, useMemo, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import Modal from '../Modal';
import Button from '../Button';

export const DEFAULT_SEM3_EXAMS = [
  { id: 'exam-dm', subject: 'DM', fullName: 'Discrete Mathematics', date: '2026-12-07', startTime: '09:30', endTime: '11:30' },
  { id: 'exam-daa', subject: 'DAA', fullName: 'Design & Analysis of Algorithms', date: '2026-12-09', startTime: '09:30', endTime: '11:30' },
  { id: 'exam-de', subject: 'DE', fullName: 'Digital Electronics', date: '2026-12-11', startTime: '09:30', endTime: '11:30' },
  { id: 'exam-cpp', subject: 'C++', fullName: 'OOPs with C++', date: '2026-12-14', startTime: '14:00', endTime: '16:00' },
  { id: 'exam-java', subject: 'Java', fullName: 'Advanced Java Programming', date: '2026-12-16', startTime: '09:30', endTime: '11:30' },
  { id: 'exam-aptitude', subject: 'Aptitude', fullName: 'Aptitude 2nd Year End Term', date: '', startTime: '09:30', endTime: '11:30' }
];

const MONTHS_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const formatDisplayDate = (dateStr) => {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return 'Date Not Set';
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${MONTHS_FULL[m - 1]} ${d}, ${y}`;
};

export const formatTime12h = (time24) => {
  if (!time24 || !/^\d{2}:\d{2}$/.test(time24)) return '--:--';
  const [hRaw, m] = time24.split(':').map(Number);
  const period = hRaw >= 12 ? 'PM' : 'AM';
  const h12 = hRaw % 12 === 0 ? 12 : hRaw % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
};

export const splitDuration = (ms) => {
  const safe = Math.max(0, ms);
  const totalSec = Math.floor(safe / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0')
  };
};

/**
 * Compute exam status and millisecond delta strictly in IST (Asia/Kolkata, +05:30).
 */
export const getExamStatusAndTiming = (exam, nowMs) => {
  if (!exam?.date || !exam?.startTime || !exam?.endTime) {
    return { status: 'UNSCHEDULED', startMs: Infinity, endMs: Infinity, remainingMs: 0 };
  }
  const startMs = new Date(`${exam.date}T${exam.startTime}:00+05:30`).getTime();
  const endMs = new Date(`${exam.date}T${exam.endTime}:00+05:30`).getTime();

  if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
    return { status: 'UNSCHEDULED', startMs: Infinity, endMs: Infinity, remainingMs: 0 };
  }

  if (nowMs < startMs) {
    return { status: 'UPCOMING', startMs, endMs, remainingMs: startMs - nowMs };
  }
  if (nowMs >= startMs && nowMs <= endMs) {
    return { status: 'LIVE', startMs, endMs, remainingMs: endMs - nowMs };
  }
  return { status: 'COMPLETED', startMs, endMs, remainingMs: 0 };
};

const ExamCountdownSection = ({ semesterId = 'SEM 3', currentUser, isGuestMode }) => {
  const uid = currentUser?.uid || 'guest';
  const semSlug = semesterId.toLowerCase().replace(/\s+/g, '');
  const storageKey = `masteros_sem_exams_${uid}_${semSlug}`;

  const [exams, setExams] = useState(() => {
    try {
      const cached = localStorage.getItem(storageKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return semesterId === 'SEM 3' ? DEFAULT_SEM3_EXAMS : [];
  });

  const [nowMs, setNowMs] = useState(() => Date.now());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExam, setEditingExam] = useState(null);
  const [formSubject, setFormSubject] = useState('');
  const [formFullName, setFormFullName] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formStartTime, setFormStartTime] = useState('09:30');
  const [formEndTime, setFormEndTime] = useState('11:30');
  const [formError, setFormError] = useState('');

  // Tick every second for live countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Load persisted exam schedule from Firestore (if authenticated)
  useEffect(() => {
    if (!currentUser || isGuestMode || semesterId !== 'SEM 3') return;
    let active = true;
    const loadSchedule = async () => {
      try {
        const ref = doc(db, 'semExamSchedules', `${currentUser.uid}_${semSlug}`);
        const snap = await getDoc(ref);
        if (active && snap.exists() && Array.isArray(snap.data()?.exams) && snap.data().exams.length > 0) {
          const remoteExams = snap.data().exams;
          setExams(remoteExams);
          localStorage.setItem(storageKey, JSON.stringify(remoteExams));
        }
      } catch (err) {
        console.error('Error loading exam schedule:', err);
      }
    };
    loadSchedule();
    return () => { active = false; };
  }, [currentUser, isGuestMode, semesterId, semSlug, storageKey]);

  const persistExams = async (nextExams) => {
    setExams(nextExams);
    localStorage.setItem(storageKey, JSON.stringify(nextExams));
    if (currentUser && !isGuestMode) {
      try {
        await setDoc(
          doc(db, 'semExamSchedules', `${currentUser.uid}_${semSlug}`),
          {
            userId: currentUser.uid,
            semester: semesterId,
            exams: nextExams,
            updatedAt: new Date().toISOString()
          },
          { merge: true }
        );
      } catch (err) {
        console.error('Error saving exam schedule:', err);
      }
    }
  };

  // Enrich & sort exams chronologically
  const enrichedExams = useMemo(() => {
    return exams
      .map((exam) => ({
        ...exam,
        ...getExamStatusAndTiming(exam, nowMs)
      }))
      .sort((a, b) => {
        if (a.startMs === b.startMs) return (a.subject || '').localeCompare(b.subject || '');
        return a.startMs - b.startMs;
      });
  }, [exams, nowMs]);

  // Dynamically select active/next exam: LIVE takes priority, otherwise earliest UPCOMING
  const nextExam = useMemo(() => {
    const live = enrichedExams.find((e) => e.status === 'LIVE');
    if (live) return live;
    return enrichedExams.find((e) => e.status === 'UPCOMING') || null;
  }, [enrichedExams]);

  const completedCount = useMemo(
    () => enrichedExams.filter((e) => e.status === 'COMPLETED').length,
    [enrichedExams]
  );

  const openAddModal = () => {
    setEditingExam(null);
    setFormSubject('');
    setFormFullName('');
    setFormDate('2026-12-18');
    setFormStartTime('09:30');
    setFormEndTime('11:30');
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (exam) => {
    setEditingExam(exam);
    setFormSubject(exam.subject || '');
    setFormFullName(exam.fullName || '');
    setFormDate(exam.date || '');
    setFormStartTime(exam.startTime || '09:30');
    setFormEndTime(exam.endTime || '11:30');
    setFormError('');
    setIsModalOpen(true);
  };

  const handleSaveExam = async (e) => {
    e.preventDefault();
    const trimmedSubj = formSubject.trim();
    if (!trimmedSubj) {
      setFormError('Subject name is required.');
      return;
    }
    if (formDate && formStartTime >= formEndTime) {
      setFormError('End time must be after start time.');
      return;
    }

    // Prevent duplicate subject names
    const duplicate = exams.some(
      (ex) =>
        ex.id !== editingExam?.id &&
        ex.subject.trim().toLowerCase() === trimmedSubj.toLowerCase()
    );
    if (duplicate) {
      setFormError(`"${trimmedSubj}" already exists in the exam schedule.`);
      return;
    }

    let nextExams;
    if (editingExam) {
      nextExams = exams.map((ex) =>
        ex.id === editingExam.id
          ? {
              ...ex,
              subject: trimmedSubj,
              fullName: formFullName.trim() || trimmedSubj,
              date: formDate,
              startTime: formStartTime,
              endTime: formEndTime
            }
          : ex
      );
    } else {
      nextExams = [
        ...exams,
        {
          id: `exam-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          subject: trimmedSubj,
          fullName: formFullName.trim() || trimmedSubj,
          date: formDate,
          startTime: formStartTime,
          endTime: formEndTime
        }
      ];
    }

    await persistExams(nextExams);
    setIsModalOpen(false);
  };

  const handleDeleteExam = async (examId) => {
    const nextExams = exams.filter((ex) => ex.id !== examId);
    await persistExams(nextExams);
  };

  if (semesterId !== 'SEM 3') return null;

  const nextParts = nextExam ? splitDuration(nextExam.remainingMs) : null;

  return (
    <section className="space-y-6 pt-2">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-lg">timer</span>
            <h2 className="font-display-lg text-lg font-bold text-white tracking-tight">
              SEM 3 Exam Countdown &amp; Schedule
            </h2>
            <span className="px-2 py-0.5 rounded-md bg-primary/15 border border-primary/30 text-[10px] font-black uppercase tracking-wider text-primary">
              IST
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">
            Live examination tracker in Asia/Kolkata (IST) · {completedCount} of {enrichedExams.length} completed
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/15 hover:bg-primary text-primary hover:text-white border border-primary/30 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Add Exam
        </button>
      </div>

      {/* Prominent NEXT EXAM Highlight Card */}
      {nextExam ? (
        <div
          className={`relative overflow-hidden rounded-2xl border p-5 sm:p-7 transition-all duration-300 ${
            nextExam.status === 'LIVE'
              ? 'border-emerald-500/40 bg-gradient-to-br from-emerald-950/50 via-[#111118] to-[#0B0B11] shadow-xl shadow-emerald-500/10'
              : 'border-primary/35 bg-gradient-to-br from-[#1C0C3A]/85 via-[#111118] to-[#0B0B11] shadow-xl shadow-primary/10'
          }`}
        >
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {nextExam.status === 'LIVE' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px] font-black uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    EXAM LIVE NOW
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/20 border border-primary/35 text-primary text-[10px] font-black uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    NEXT EXAM
                  </span>
                )}
                <span className="text-xs font-semibold text-zinc-400">
                  {nextExam.fullName && nextExam.fullName !== nextExam.subject ? nextExam.fullName : ''}
                </span>
              </div>

              <h3 className="font-display-lg text-2xl sm:text-3xl font-black text-white tracking-tight">
                {nextExam.status === 'LIVE' ? 'LIVE' : 'NEXT EXAM'} — {nextExam.subject}
              </h3>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm text-zinc-300 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-primary">calendar_today</span>
                  {formatDisplayDate(nextExam.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-primary">schedule</span>
                  {formatTime12h(nextExam.startTime)} – {formatTime12h(nextExam.endTime)} IST
                </span>
              </div>
            </div>

            {/* Live Countdown Digits */}
            <div className="flex flex-col items-start lg:items-end gap-1.5 shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                {nextExam.status === 'LIVE' ? 'Time Remaining in Exam' : 'Countdown to Start'}
              </span>
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {[
                  { val: nextParts.days, label: 'DAYS' },
                  { val: nextParts.hours, label: 'HOURS' },
                  { val: nextParts.minutes, label: 'MINUTES' },
                  { val: nextParts.seconds, label: 'SECONDS' }
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="min-w-[62px] sm:min-w-[74px] px-2.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-center"
                  >
                    <div className="font-mono text-xl sm:text-2xl font-black text-white tracking-tight tabular-nums">
                      {unit.val}
                    </div>
                    <div className="text-[9px] font-bold tracking-widest text-zinc-400 mt-0.5">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-[#0A0A0E] p-6 text-center space-y-2">
          <span className="material-symbols-outlined text-3xl text-emerald-400">task_alt</span>
          <h3 className="text-base font-bold text-white">All Scheduled SEM 3 Examinations Completed</h3>
          <p className="text-xs text-zinc-400">
            Every scheduled exam has concluded. You can still configure pending dates or add new exams anytime.
          </p>
        </div>
      )}

      {/* Individual Exam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {enrichedExams.map((exam) => {
          const isCompleted = exam.status === 'COMPLETED';
          const isLive = exam.status === 'LIVE';
          const isUnscheduled = exam.status === 'UNSCHEDULED';
          const parts = splitDuration(exam.remainingMs);

          return (
            <div
              key={exam.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all duration-300 ${
                isCompleted
                  ? 'bg-[#050507] border-white/[0.05] text-zinc-500'
                  : isLive
                  ? 'bg-[#0F1B17] border-emerald-500/40 shadow-lg shadow-emerald-500/5'
                  : 'bg-[#111118]/95 border-white/10 hover:border-primary/35'
              }`}
            >
              {/* Top Row: Subject + Status Badge + Actions */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className={`text-base font-black tracking-tight ${isCompleted ? 'text-zinc-400' : 'text-white'}`}>
                      {exam.subject}
                    </h4>

                    {isLive && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[9px] font-black uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        EXAM LIVE
                      </span>
                    )}
                    {exam.status === 'UPCOMING' && (
                      <span className="px-2 py-0.5 rounded-md bg-primary/15 border border-primary/30 text-primary text-[9px] font-black uppercase tracking-wider">
                        UPCOMING
                      </span>
                    )}
                    {isCompleted && (
                      <span className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-zinc-400 text-[9px] font-black uppercase tracking-wider">
                        EXAM COMPLETED
                      </span>
                    )}
                    {isUnscheduled && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[9px] font-black uppercase tracking-wider">
                        DATE PENDING
                      </span>
                    )}
                  </div>
                  {exam.fullName && exam.fullName !== exam.subject && (
                    <p className={`text-[11px] mt-0.5 truncate ${isCompleted ? 'text-zinc-600' : 'text-zinc-400'}`}>
                      {exam.fullName}
                    </p>
                  )}
                </div>

                {/* Edit & Delete Controls */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(exam)}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-white transition-colors cursor-pointer"
                    title="Edit exam schedule"
                  >
                    <span className="material-symbols-outlined text-[15px]">edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteExam(exam.id)}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                    title="Delete exam"
                  >
                    <span className="material-symbols-outlined text-[15px]">delete</span>
                  </button>
                </div>
              </div>

              {/* Date & Time */}
              <div className={`space-y-1 text-xs ${isCompleted ? 'text-zinc-500' : 'text-zinc-300'}`}>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[14px] text-zinc-500">event</span>
                  <span>{formatDisplayDate(exam.date)}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[14px] text-zinc-500">schedule</span>
                  <span>{formatTime12h(exam.startTime)} – {formatTime12h(exam.endTime)} IST</span>
                </div>
              </div>

              {/* Bottom Status / Countdown */}
              <div className="pt-3 border-t border-white/[0.06]">
                {isCompleted ? (
                  <div className="flex items-center justify-between text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
                    <span>EXAM COMPLETED</span>
                    <span className="material-symbols-outlined text-base text-zinc-600">check_circle</span>
                  </div>
                ) : isUnscheduled ? (
                  <button
                    type="button"
                    onClick={() => openEditModal(exam)}
                    className="w-full py-2 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-sm">edit_calendar</span>
                    Set {exam.subject} Exam Date
                  </button>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      {isLive ? 'Ends in' : 'Starts in'}
                    </span>
                    <span className={`font-mono text-xs sm:text-sm font-black tabular-nums ${isLive ? 'text-emerald-300' : 'text-white'}`}>
                      {parts.days}d : {parts.hours}h : {parts.minutes}m : {parts.seconds}s
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Exam Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingExam ? `Edit Exam — ${editingExam.subject}` : 'Add SEM 3 Exam'}
      >
        <form onSubmit={handleSaveExam} className="space-y-4">
          {formError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 font-semibold">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Subject Code / Short Name
              </label>
              <input
                type="text"
                value={formSubject}
                onChange={(e) => setFormSubject(e.target.value)}
                placeholder="e.g. Aptitude"
                className="w-full bg-[#111118] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Full Subject Title (Optional)
              </label>
              <input
                type="text"
                value={formFullName}
                onChange={(e) => setFormFullName(e.target.value)}
                placeholder="e.g. Aptitude 2nd Year End Term"
                className="w-full bg-[#111118] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Exam Date (IST)
            </label>
            <input
              type="date"
              value={formDate}
              onChange={(e) => setFormDate(e.target.value)}
              className="w-full bg-[#111118] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Start Time (IST)
              </label>
              <input
                type="time"
                value={formStartTime}
                onChange={(e) => setFormStartTime(e.target.value)}
                className="w-full bg-[#111118] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                End Time (IST)
              </label>
              <input
                type="time"
                value={formEndTime}
                onChange={(e) => setFormEndTime(e.target.value)}
                className="w-full bg-[#111118] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-primary"
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-white/5">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingExam ? 'Save Changes' : 'Add Exam'}
            </Button>
          </div>
        </form>
      </Modal>
    </section>
  );
};

export default ExamCountdownSection;
