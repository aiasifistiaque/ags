'use client';

import { useState } from 'react';
import { formatCurrency } from '@/lib/utils';
import type { Program } from '@/types/university';

type Level = 'All' | 'Bachelor' | 'Master' | 'PhD' | 'Foundation' | 'Diploma';

const LEVELS: Level[] = ['All', 'Bachelor', 'Master', 'PhD', 'Foundation', 'Diploma'];

interface ProgramsTableProps {
  programs: Program[];
  currency: string;
}

export function ProgramsTable({ programs, currency }: ProgramsTableProps) {
  const [activeLevel, setActiveLevel] = useState<Level>('All');

  const filtered = activeLevel === 'All' ? programs : programs.filter(p => p.level === activeLevel);
  const availableLevels = new Set(programs.map(p => p.level));

  return (
    <div>
      {/* Level tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {LEVELS.filter(l => l === 'All' || availableLevels.has(l as Program['level'])).map(level => (
          <button
            key={level}
            onClick={() => setActiveLevel(level)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeLevel === level
                ? 'bg-primary text-white'
                : 'bg-bg text-gray-600 hover:text-primary'
            }`}
          >
            {level}
            <span className="ml-1.5 text-xs opacity-70">
              ({level === 'All' ? programs.length : programs.filter(p => p.level === level).length})
            </span>
          </button>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-bg border-b border-border">
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Program Name</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Level</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Duration</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Tuition/Year</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Min. IELTS</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Fields</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((program, i) => (
              <tr key={i} className="border-b border-border last:border-0 hover:bg-bg/50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">{program.name}</td>
                <td className="px-4 py-3">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    program.level === 'Bachelor' ? 'bg-blue-50 text-blue-700' :
                    program.level === 'Master' ? 'bg-purple-50 text-purple-700' :
                    program.level === 'PhD' ? 'bg-red-50 text-red-700' :
                    'bg-amber-50 text-amber-700'
                  }`}>
                    {program.level}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">{program.duration}</td>
                <td className="px-4 py-3 font-semibold text-primary">
                  {formatCurrency(program.tuitionPerYear, currency)}
                </td>
                <td className="px-4 py-3 text-muted">{program.minIELTS}+</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {program.fields.slice(0, 2).map(f => (
                      <span key={f} className="text-xs bg-gray-100 text-gray-600 rounded px-1.5 py-0.5">{f}</span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="sm:hidden space-y-3">
        {filtered.map((program, i) => (
          <div key={i} className="bg-white border border-border rounded-xl p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="font-semibold text-gray-900 text-sm">{program.name}</p>
              <span className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${
                program.level === 'Bachelor' ? 'bg-blue-50 text-blue-700' :
                program.level === 'Master' ? 'bg-purple-50 text-purple-700' :
                'bg-amber-50 text-amber-700'
              }`}>
                {program.level}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <p className="text-muted">Duration</p>
                <p className="font-medium">{program.duration}</p>
              </div>
              <div>
                <p className="text-muted">Tuition</p>
                <p className="font-medium text-primary">{formatCurrency(program.tuitionPerYear, currency)}/yr</p>
              </div>
              <div>
                <p className="text-muted">IELTS</p>
                <p className="font-medium">{program.minIELTS}+</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted py-8">No programs found for this level.</p>
      )}
    </div>
  );
}
