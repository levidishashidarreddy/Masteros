import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import ProgressRing from '../components/ProgressRing';
import ExamCountdownSection from '../components/Sem/ExamCountdownSection';
import { TaskContext } from '../context/TaskContext';
import {
  SEMESTER_LIST,
  getSemesterSubjects,
  createSemesterWorkspacePayload,
  calculateUnitTodosMetrics,
  calculateSemesterMetrics,
  getPdfUnitTodosForSubject
} from '../data/semesterSyllabusData';

const SUBJECT_ACCENTS = {
  cpp:      { accent: '#00C8FF', bg: 'from-[#00243A]/80 to-[#111118]', border: 'border-cyan-500/25 hover:border-cyan-400/50', badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30', icon: 'code' },
  daa:      { accent: '#A855F7', bg: 'from-[#1B0938]/80 to-[#111118]', border: 'border-purple-500/25 hover:border-purple-400/50', badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30', icon: 'account_tree' },
  de:       { accent: '#00F0FF', bg: 'from-[#0A1828]/80 to-[#111118]', border: 'border-teal-500/25 hover:border-teal-400/50', badge: 'bg-teal-500/15 text-teal-300 border-teal-500/30', icon: 'memory' },
  dm:       { accent: '#C084FC', bg: 'from-[#1A0E2A]/80 to-[#111118]', border: 'border-fuchsia-500/25 hover:border-fuchsia-400/50', badge: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30', icon: 'functions' },
  java:     { accent: '#ED8B00', bg: 'from-[#1E0E00]/80 to-[#111118]', border: 'border-amber-500/25 hover:border-amber-400/50', badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30', icon: 'coffee' },
  aptitude: { accent: '#34D399', bg: 'from-[#0A1E24]/80 to-[#111118]', border: 'border-emerald-500/25 hover:border-emerald-400/50', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', icon: 'psychology' }
};

const SemWorkspace = () => {
  const { semesterId } = useParams();
  const navigate = useNavigate();
  const { semWorkspaces, initSemSubjectWorkspace, currentUser, isGuestMode } = useContext(TaskContext);

  const initialSem = semesterId ? decodeURIComponent(semesterId) : 'SEM 3';
  const [selectedSem, setSelectedSem] = useState(initialSem);
  const seededRef = useRef({});

  useEffect(() => {
    if (semesterId) {
      setSelectedSem(decodeURIComponent(semesterId));
    }
  }, [semesterId]);

  const subjects = useMemo(() => getSemesterSubjects(selectedSem), [selectedSem]);

  // Auto-initialize isolated SEM subject records once so progress & todos are ready immediately
  useEffect(() => {
    if (!currentUser || subjects.length === 0) return;
    subjects.forEach((subj) => {
      const key = `${selectedSem}::${subj.id}`;
      const alreadyExists = (semWorkspaces || []).some(
        (w) => w.semester === selectedSem && w.subjectId === subj.id
      );
      if (!alreadyExists && !seededRef.current[key]) {
        seededRef.current[key] = true;
        const payload = createSemesterWorkspacePayload(selectedSem, subj);
        initSemSubjectWorkspace(payload);
      }
    });
  }, [currentUser, selectedSem, subjects, semWorkspaces, initSemSubjectWorkspace]);

  const subjectCardsData = useMemo(() => {
    return subjects.map((subj) => {
      const savedWs = (semWorkspaces || []).find(
        (w) => w.semester === selectedSem && w.subjectId === subj.id
      );
      const unitTodos = savedWs?.unitTodos && savedWs.unitTodos.length > 0
        ? savedWs.unitTodos
        : getPdfUnitTodosForSubject(subj.id, subj.code, subj.title);

      const todoMetrics = unitTodos.length > 0
        ? calculateUnitTodosMetrics(unitTodos)
        : null;
      const roadmapMetrics = savedWs?.roadmaps && savedWs.roadmaps.length > 0
        ? calculateSemesterMetrics(savedWs.roadmaps)
        : {
            totalTopics: (subj.units || []).reduce((acc, u) => acc + (u.topics?.length || 0), 0),
            completedTopics: 0,
            remainingTopics: (subj.units || []).reduce((acc, u) => acc + (u.topics?.length || 0), 0),
            overallPercentage: savedWs?.progress || 0,
            unitMetrics: []
          };

      let metrics;
      if (todoMetrics && roadmapMetrics) {
        if (todoMetrics.completedTopics > 0 && roadmapMetrics.completedTopics > 0) {
          const total = todoMetrics.totalTopics + roadmapMetrics.totalTopics;
          const completed = todoMetrics.completedTopics + roadmapMetrics.completedTopics;
          metrics = {
            totalTopics: total,
            completedTopics: completed,
            remainingTopics: Math.max(0, total - completed),
            overallPercentage: total > 0 ? Math.round((completed / total) * 100) : 0
          };
        } else if (roadmapMetrics.completedTopics > 0) {
          metrics = roadmapMetrics;
        } else {
          metrics = todoMetrics;
        }
      } else {
        metrics = todoMetrics || roadmapMetrics;
      }

      const unitCount = unitTodos.length > 0 ? unitTodos.length : (subj.units?.length || 0);
      const resourceCount = savedWs?.resources?.length || 0;

      return {
        subj,
        savedWs,
        metrics,
        unitCount,
        resourceCount
      };
    });
  }, [subjects, semWorkspaces, selectedSem]);

  const overallSemesterStats = useMemo(() => {
    let totalTopics = 0;
    let completedTopics = 0;
    subjectCardsData.forEach((item) => {
      totalTopics += item.metrics.totalTopics;
      completedTopics += item.metrics.completedTopics;
    });
    const pct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    return {
      totalSubjects: subjectCardsData.length,
      totalTopics,
      completedTopics,
      remainingTopics: Math.max(0, totalTopics - completedTopics),
      percentage: pct
    };
  }, [subjectCardsData]);

  const handleOpenSubject = async (subj, savedWs) => {
    if (!savedWs) {
      const payload = createSemesterWorkspacePayload(selectedSem, subj);
      await initSemSubjectWorkspace(payload);
    }
    navigate(`/sem/${encodeURIComponent(selectedSem)}/${subj.id}`);
  };

  return (
    <div className="flex min-h-screen bg-background text-on-surface radial-glow-bg select-none">
      <Sidebar />

      <main className="flex-1 flex flex-col h-screen overflow-y-auto no-scrollbar relative z-10">
        <Header hideSearch={true} />

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-16 space-y-8">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
            <Link to="/workspaces" className="hover:text-white transition-colors flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">workspaces</span>
              Workspaces
            </Link>
            <span className="material-symbols-outlined text-xs opacity-50">chevron_right</span>
            <span className="text-primary font-bold">SEM</span>
            <span className="material-symbols-outlined text-xs opacity-50">chevron_right</span>
            <span className="text-white font-bold">{selectedSem}</span>
          </div>

          {/* Hero Banner */}
          <section className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-[#1B0B3B]/90 via-[#111118]/95 to-[#0B0B11] p-6 sm:p-8 shadow-2xl shadow-primary/10">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-widest">
                  <span className="material-symbols-outlined text-sm">school</span>
                  Isolated Academic Workspace
                </div>
                <h1 className="font-display-lg text-2xl sm:text-3xl font-black text-white tracking-tight">
                  SEM — {selectedSem} Subjects
                </h1>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Dedicated semester workspace organized strictly by your academic syllabus &amp; exam checklist PDF. Each subject maintains independent unit-wise Todos, resources, notes, and sharing.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <div className="px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
                    <span className="text-zinc-400">Subjects:</span>{' '}
                    <span className="text-white font-bold">{overallSemesterStats.totalSubjects}</span>
                  </div>
                  <div className="px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
                    <span className="text-zinc-400">Completed:</span>{' '}
                    <span className="text-emerald-400 font-bold">
                      {overallSemesterStats.completedTopics} / {overallSemesterStats.totalTopics}
                    </span>
                  </div>
                  <div className="px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
                    <span className="text-zinc-400">Remaining:</span>{' '}
                    <span className="text-amber-400 font-bold">{overallSemesterStats.remainingTopics}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center shrink-0">
                <ProgressRing
                  percentage={overallSemesterStats.percentage}
                  label={`${selectedSem} Ready`}
                  size={126}
                  color="text-primary"
                />
              </div>
            </div>
          </section>

          {/* Semester Selector Pills */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400">
                Select Semester
              </h2>
            </div>
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {SEMESTER_LIST.map((sem) => {
                const count = getSemesterSubjects(sem.id).length;
                const isActive = selectedSem === sem.id;
                return (
                  <button
                    key={sem.id}
                    type="button"
                    onClick={() => {
                      setSelectedSem(sem.id);
                      navigate(`/sem/${encodeURIComponent(sem.id)}`, { replace: true });
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer border ${
                      isActive
                        ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                        : 'bg-[#111118] text-zinc-400 border-white/5 hover:border-white/15 hover:text-white'
                    }`}
                  >
                    <span>{sem.short}</span>
                    {count > 0 && (
                      <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${
                        isActive ? 'bg-white/20 text-white' : 'bg-primary/15 text-primary'
                      }`}>
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Subjects Grid */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display-lg text-lg font-bold text-white tracking-tight">
                {selectedSem} Subject Workspaces
              </h2>
              <span className="text-xs text-zinc-400">
                Click any subject to open its Unit-wise Todos, Syllabus &amp; Resources
              </span>
            </div>

            {subjectCardsData.length === 0 ? (
              <div className="rounded-2xl border border-white/5 bg-[#111118]/90 p-10 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-3xl">menu_book</span>
                </div>
                <h3 className="text-base font-bold text-white">No Syllabus Added for {selectedSem} Yet</h3>
                <p className="text-xs text-zinc-400 max-w-md mx-auto">
                  {selectedSem} is ready in your academic structure. Select <button type="button" onClick={() => setSelectedSem('SEM 3')} className="text-primary font-bold underline cursor-pointer">SEM 3</button> to access your uploaded syllabus &amp; exam checklist subjects.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {subjectCardsData.map(({ subj, savedWs, metrics, unitCount, resourceCount }) => {
                  const theme = SUBJECT_ACCENTS[subj.id] || SUBJECT_ACCENTS.daa;
                  return (
                    <div
                      key={subj.id}
                      onClick={() => handleOpenSubject(subj, savedWs)}
                      className={`group relative rounded-2xl border ${theme.border} bg-gradient-to-br ${theme.bg} p-6 flex flex-col justify-between gap-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 bg-black/30 shrink-0"
                              style={{ color: theme.accent }}
                            >
                              <span className="material-symbols-outlined text-2xl">{subj.icon || theme.icon}</span>
                            </div>
                            <div>
                              <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${theme.badge}`}>
                                {subj.code}
                              </span>
                              <h3 className="text-base font-bold text-white mt-1 group-hover:text-primary transition-colors leading-snug">
                                {subj.title}
                              </h3>
                            </div>
                          </div>
                          <span className="material-symbols-outlined text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all text-lg shrink-0">
                            arrow_forward
                          </span>
                        </div>

                        <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                          {subj.description}
                        </p>
                      </div>

                      <div className="space-y-3 pt-2 border-t border-white/5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-zinc-400 font-medium">
                            {unitCount} Units · {metrics.completedTopics}/{metrics.totalTopics} Topics
                          </span>
                          <span className="font-black text-white">{metrics.overallPercentage}%</span>
                        </div>

                        <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden border border-white/5">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${metrics.overallPercentage}%`,
                              background: metrics.overallPercentage === 100 ? '#10B981' : theme.accent
                            }}
                          />
                        </div>

                        <div className="flex items-center justify-between text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
                          <span>{resourceCount} Resources</span>
                          <span className="text-primary group-hover:underline">Open Subject →</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* SEM 3 Exam Countdown & Status Dashboard */}
          <ExamCountdownSection
            semesterId={selectedSem}
            currentUser={currentUser}
            isGuestMode={isGuestMode}
          />
        </div>
      </main>
    </div>
  );
};

export default SemWorkspace;
