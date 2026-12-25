import { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, X, RotateCcw, Database } from 'lucide-react';
import { tuitionService } from '../services/tuitionService';
import {
  CLASS_OPTIONS,
  LOCATION_OPTIONS,
  MODE_OPTIONS,
  STATUS_OPTIONS,
  SUBJECT_OPTIONS,
} from '../data/filterOptions';
import { TuitionCard } from '../components/ui/TuitionCard';
import { Button } from '../components/ui/Button';

export function TuitionsPage() {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('All Subjects');
  const [classLevel, setClassLevel] = useState('All Classes');
  const [location, setLocation] = useState('All Locations');
  const [mode, setMode] = useState('All Modes');
  const [status, setStatus] = useState('All Status');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const [state, setState] = useState({
    loading: true,
    items: [],
    apiConnected: tuitionService.isConnected(),
    error: null,
  });

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      tuitionService
        .getAll({ query, subject, classLevel, location, mode, status })
        .then((res) => {
          if (active) {
            setState({
              loading: false,
              items: res.items,
              apiConnected: res.apiConnected,
              error: null,
            });
          }
        })
        .catch((err) => {
          if (active) {
            setState({
              loading: false,
              items: [],
              apiConnected: true,
              error: err.message,
            });
          }
        });
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, subject, classLevel, location, mode, status]);

  const activeCount = useMemo(
    () => state.items.filter((t) => t.status === 'Active').length,
    [state.items]
  );

  const activeFilters = [
    query.trim() && { key: 'query', label: `Search: "${query.trim()}"`, clear: () => setQuery('') },
    subject !== 'All Subjects' && { key: 'subject', label: subject, clear: () => setSubject('All Subjects') },
    classLevel !== 'All Classes' && { key: 'class', label: classLevel, clear: () => setClassLevel('All Classes') },
    location !== 'All Locations' && { key: 'location', label: location, clear: () => setLocation('All Locations') },
    mode !== 'All Modes' && { key: 'mode', label: `Mode: ${mode}`, clear: () => setMode('All Modes') },
    status !== 'All Status' && { key: 'status', label: `Status: ${status}`, clear: () => setStatus('All Status') },
  ].filter(Boolean);

  const resetAll = () => {
    setQuery('');
    setSubject('All Subjects');
    setClassLevel('All Classes');
    setLocation('All Locations');
    setMode('All Modes');
    setStatus('All Status');
  };

  return (
    <main>
      <section className="bg-hero-grid border-b border-white/10 text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A3F730]" aria-hidden="true" />
                <span>Tuition Directory</span>
              </div>
              <h1 className="font-display text-3xl font-bold tracking-[-0.03em] leading-[1.08] sm:text-5xl">
                Find Tuitions
              </h1>
              <p className="mt-3.5 text-[15px] leading-relaxed text-white/70 sm:text-base">
                Search by subject and filter by class level, location, teaching mode, or status.
              </p>
            </div>

            {state.apiConnected && !state.error && (
              <div className="flex shrink-0 items-center gap-4 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3.5">
                <div>
                  <p className="font-display text-2xl font-bold text-[#A3F730] leading-none">
                    {activeCount}
                  </p>
                  <p className="mt-1 text-[11.5px] text-white/65">Active</p>
                </div>
                <div className="h-8 w-px bg-white/14" aria-hidden="true" />
                <div>
                  <p className="font-display text-2xl font-bold text-white leading-none">
                    {state.items.length}
                  </p>
                  <p className="mt-1 text-[11.5px] text-white/65">Total shown</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-12">
        {/* Search & Filter Panel */}
        <div className="rounded-2xl border border-[#DCE0D6] bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C736A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by subject, syllabus, city, or tuition code..."
                aria-label="Search tuitions by subject or keyword"
                className="h-11 w-full rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] pl-10 pr-4 text-[14px] text-[#101210] placeholder:text-[#7B8279] focus:border-[#101210] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowFiltersMobile((v) => !v)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#D4D8CE] bg-white px-4 text-[13.5px] font-medium text-[#101210] md:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>{showFiltersMobile ? 'Hide Filters' : 'Show Filters'}</span>
            </button>

            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#DCE0D6] px-4 text-[13px] font-medium text-[#4D534B] transition-colors hover:border-[#101210] hover:text-[#101210] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div
            className={`mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 ${
              showFiltersMobile ? 'grid' : 'hidden md:grid'
            }`}
          >
            <FilterSelect label="Subject" value={subject} onChange={setSubject} options={SUBJECT_OPTIONS} />
            <FilterSelect label="Class / Level" value={classLevel} onChange={setClassLevel} options={CLASS_OPTIONS} />
            <FilterSelect label="Location" value={location} onChange={setLocation} options={LOCATION_OPTIONS} />
            <FilterSelect label="Teaching Mode" value={mode} onChange={setMode} options={MODE_OPTIONS} />
            <FilterSelect label="Status" value={status} onChange={setStatus} options={STATUS_OPTIONS} />
          </div>

          {activeFilters.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#ECEFE8] pt-3.5">
              <span className="text-[11.5px] font-medium uppercase tracking-wider text-[#6C736A]">
                Active:
              </span>
              {activeFilters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={f.clear}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#101210] px-3 py-1 text-[12px] font-medium text-white transition-colors hover:bg-[#2A2F29] cursor-pointer"
                >
                  <span>{f.label}</span>
                  <X className="h-3 w-3 text-[#A3F730]" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results / Loading / Empty / DB Setup State */}
        {state.loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-xl border border-[#E2E5DD] bg-white p-6"
              />
            ))}
          </div>
        ) : state.items.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {state.items.map((tuition) => (
              <TuitionCard key={tuition._id || tuition.id} tuition={tuition} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-[#C7CCC0] bg-white px-6 py-16 text-center">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFBD4] text-[#254A05]">
              <Database className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-[#101210]">
              {state.error
                ? 'Could not load tuition listings'
                : !state.apiConnected
                  ? 'No database connected yet'
                  : activeFilters.length > 0
                    ? 'No tuitions match those filters'
                    : 'No tuition listings available yet'}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-[14.5px] leading-relaxed text-[#4D534B]">
              {state.error
                ? state.error
                : !state.apiConnected
                  ? 'All test data has been removed. Configure VITE_API_BASE_URL in your .env file to load live tuitions from your NestJS + MongoDB backend.'
                  : activeFilters.length > 0
                    ? 'Try clearing one or more filters or broadening your search term.'
                    : 'New active opportunities will appear here as soon as they are added to your database.'}
            </p>
            {activeFilters.length > 0 && state.apiConnected && (
              <div className="mt-6 flex justify-center">
                <Button onClick={resetAll} variant="primary" size="md">
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6C736A]">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] px-3 text-[13.5px] font-medium text-[#101210] focus:border-[#101210] focus:bg-white focus:outline-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
