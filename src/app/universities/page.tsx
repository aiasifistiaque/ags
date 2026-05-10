'use client';

import { useState, useMemo, useCallback } from 'react';
import { Grid, List, GitCompare, X } from 'lucide-react';
import { UniversityCard } from '@/components/university/UniversityCard';
import { UNIVERSITIES } from '@/data/universities';

type Level = 'All' | 'Bachelor' | 'Master' | 'PhD' | 'Foundation' | 'Diploma';

interface Filters {
  country: string;
  level: Level;
  maxBudget: number;
  minIELTS: string;
  partnerOnly: boolean;
}

const LEVELS: Level[] = ['All', 'Bachelor', 'Master', 'PhD', 'Foundation', 'Diploma'];
const IELTS_OPTIONS = ['Any', '5.0', '5.5', '6.0', '6.5', '7.0'];
const MAX_COMPARE = 3;

export default function UniversitiesPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [comparedSlugs, setComparedSlugs] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    country: 'All',
    level: 'All',
    maxBudget: 50000,
    minIELTS: 'Any',
    partnerOnly: false,
  });

  const countryOptions = useMemo(() => {
    const seen = new Set<string>();
    const countries = UNIVERSITIES.map(u => u.country).filter(c => { if (seen.has(c)) return false; seen.add(c); return true; }).sort();
    return ['All', ...countries];
  }, []);

  const filtered = useMemo(() => {
    return UNIVERSITIES.filter(u => {
      if (filters.country !== 'All' && u.country !== filters.country) return false;
      if (filters.level !== 'All' && !u.programs.some(p => p.level === filters.level)) return false;
      if (u.tuitionMin > filters.maxBudget) return false;
      if (filters.minIELTS !== 'Any' && u.minIELTS > parseFloat(filters.minIELTS)) return false;
      if (filters.partnerOnly && !u.isPartner) return false;
      return true;
    });
  }, [filters]);

  const handleCompareToggle = useCallback((slug: string) => {
    setComparedSlugs(prev => {
      if (prev.includes(slug)) return prev.filter(s => s !== slug);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, slug];
    });
  }, []);

  const comparedUniversities = UNIVERSITIES.filter(u => comparedSlugs.includes(u.slug));

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm text-white/90 font-medium mb-6">
            <span className="w-2 h-2 bg-accent rounded-full" />
            40+ Partner & Non-Partner Universities
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            Find Your University
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Browse 40+ universities across 12 countries. Filter by country, program level, budget, and IELTS score.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto container-padding section-padding">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-border p-5 sticky top-24">
              <h2 className="font-heading font-bold text-base mb-5">Filter Universities</h2>

              {/* Country */}
              <div className="mb-5">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-2">Country</label>
                <select
                  value={filters.country}
                  onChange={e => setFilters(prev => ({ ...prev, country: e.target.value }))}
                  className="w-full rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {countryOptions.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Level */}
              <div className="mb-5">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-2">Study Level</label>
                <div className="flex flex-wrap gap-1.5">
                  {LEVELS.map(level => (
                    <button
                      key={level}
                      onClick={() => setFilters(prev => ({ ...prev, level }))}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        filters.level === level
                          ? 'bg-primary text-white'
                          : 'bg-bg text-gray-600 hover:text-primary'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div className="mb-5">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-2">
                  Max Budget: ${filters.maxBudget.toLocaleString()}/yr
                </label>
                <input
                  type="range"
                  min={2000}
                  max={50000}
                  step={1000}
                  value={filters.maxBudget}
                  onChange={e => setFilters(prev => ({ ...prev, maxBudget: parseInt(e.target.value) }))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted mt-1">
                  <span>$2k</span>
                  <span>$50k</span>
                </div>
              </div>

              {/* IELTS */}
              <div className="mb-5">
                <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-2">My IELTS Score</label>
                <div className="flex flex-wrap gap-1.5">
                  {IELTS_OPTIONS.map(score => (
                    <button
                      key={score}
                      onClick={() => setFilters(prev => ({ ...prev, minIELTS: score }))}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                        filters.minIELTS === score
                          ? 'bg-primary text-white'
                          : 'bg-bg text-gray-600 hover:text-primary'
                      }`}
                    >
                      {score}
                    </button>
                  ))}
                </div>
              </div>

              {/* Partner only */}
              <div className="mb-5">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.partnerOnly}
                    onChange={e => setFilters(prev => ({ ...prev, partnerOnly: e.target.checked }))}
                    className="w-4 h-4 accent-primary rounded"
                  />
                  <span className="text-sm text-gray-700">AGS Partners only</span>
                </label>
              </div>

              <button
                onClick={() => setFilters({ country: 'All', level: 'All', maxBudget: 50000, minIELTS: 'Any', partnerOnly: false })}
                className="text-xs text-muted hover:text-primary transition-colors"
              >
                Reset filters
              </button>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted">
                <span className="font-semibold text-gray-900">{filtered.length}</span> universities found
              </p>
              <div className="flex items-center gap-3">
                {comparedSlugs.length > 0 && (
                  <button
                    onClick={() => setShowCompareModal(true)}
                    className="flex items-center gap-1.5 text-sm font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-lg hover:bg-primary/20 transition-colors"
                  >
                    <GitCompare className="w-4 h-4" />
                    Compare ({comparedSlugs.length})
                  </button>
                )}
                <div className="flex items-center gap-1 bg-bg rounded-lg p-1">
                  <button
                    onClick={() => setView('grid')}
                    className={`p-1.5 rounded-md transition-colors ${view === 'grid' ? 'bg-white shadow-sm text-primary' : 'text-muted hover:text-primary'}`}
                    aria-label="Grid view"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    className={`p-1.5 rounded-md transition-colors ${view === 'list' ? 'bg-white shadow-sm text-primary' : 'text-muted hover:text-primary'}`}
                    aria-label="List view"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Grid / List */}
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted text-lg mb-2">No universities match your filters.</p>
                <p className="text-sm text-muted">Try adjusting your criteria.</p>
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map(uni => (
                  <UniversityCard
                    key={uni.slug}
                    university={uni}
                    view="grid"
                    showCompare={comparedSlugs.length < MAX_COMPARE || comparedSlugs.includes(uni.slug)}
                    isCompared={comparedSlugs.includes(uni.slug)}
                    onCompareToggle={handleCompareToggle}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map(uni => (
                  <UniversityCard
                    key={uni.slug}
                    university={uni}
                    view="list"
                    showCompare={comparedSlugs.length < MAX_COMPARE || comparedSlugs.includes(uni.slug)}
                    isCompared={comparedSlugs.includes(uni.slug)}
                    onCompareToggle={handleCompareToggle}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compare modal */}
      {showCompareModal && comparedUniversities.length >= 2 && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowCompareModal(false)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="font-heading font-bold text-xl">University Comparison</h2>
              <button onClick={() => setShowCompareModal(false)} className="p-2 hover:bg-bg rounded-lg transition-colors">
                <X className="w-5 h-5 text-muted" />
              </button>
            </div>
            <div className="overflow-x-auto p-6">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left py-2 pr-4 font-semibold text-muted w-36">Criteria</th>
                    {comparedUniversities.map(uni => (
                      <th key={uni.slug} className="text-left py-2 px-4 font-heading font-bold text-gray-900">
                        {uni.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { label: 'Country', getValue: (u: typeof comparedUniversities[0]) => u.country },
                    { label: 'Type', getValue: (u: typeof comparedUniversities[0]) => u.type },
                    { label: 'Founded', getValue: (u: typeof comparedUniversities[0]) => u.founded.toString() },
                    { label: 'Min IELTS', getValue: (u: typeof comparedUniversities[0]) => `${u.minIELTS}+` },
                    { label: 'Tuition Range', getValue: (u: typeof comparedUniversities[0]) => `${u.currency} ${u.tuitionMin.toLocaleString()} – ${u.tuitionMax.toLocaleString()}/yr` },
                    { label: 'AGS Success', getValue: (u: typeof comparedUniversities[0]) => `${u.agsSuccessRate}%` },
                    { label: 'AGS Placements', getValue: (u: typeof comparedUniversities[0]) => `${u.agsSuccessCount}+` },
                    { label: 'Intakes', getValue: (u: typeof comparedUniversities[0]) => u.intakes.join(', ') },
                    { label: 'Programs', getValue: (u: typeof comparedUniversities[0]) => `${u.programs.length} programs` },
                    { label: 'QS Ranking', getValue: (u: typeof comparedUniversities[0]) => u.qsRanking ? `#${u.qsRanking}` : 'N/A' },
                    { label: 'AGS Partner', getValue: (u: typeof comparedUniversities[0]) => u.isPartner ? 'Yes' : 'No' },
                  ].map(row => (
                    <tr key={row.label}>
                      <td className="py-3 pr-4 font-medium text-muted">{row.label}</td>
                      {comparedUniversities.map(uni => (
                        <td key={uni.slug} className="py-3 px-4 text-gray-700">{row.getValue(uni)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex gap-3 mt-6 justify-center">
                {comparedUniversities.map(uni => (
                  <a
                    key={uni.slug}
                    href={`/universities/${uni.slug}`}
                    className="flex-1 max-w-xs text-center px-4 py-2.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-hover transition-colors text-sm"
                  >
                    View {uni.name.split(' ')[0]}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
