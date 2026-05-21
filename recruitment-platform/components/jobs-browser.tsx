'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

export interface JobItem {
  id: number;
  title: string;
  slug: string;
  country: string;
  category: string;
  experience: string;
  salary: string;
  location: string;
  status: string;
  postedAt: string;
}

interface Props {
  jobs: JobItem[];
}

export default function JobsBrowser({ jobs }: Props) {
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('الكل');
  const [category, setCategory] = useState('الكل');
  const [experience, setExperience] = useState('الكل');
  const [salary, setSalary] = useState('الكل');

  const countries = useMemo(() => Array.from(new Set(jobs.map((job) => job.country))), [jobs]);
  const categories = useMemo(() => Array.from(new Set(jobs.map((job) => job.category))), [jobs]);
  const experiences = useMemo(() => Array.from(new Set(jobs.map((job) => job.experience))), [jobs]);
  const salaries = useMemo(() => Array.from(new Set(jobs.map((job) => job.salary))), [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesQuery = [job.title, job.country, job.category, job.location].some((value) =>
        value.toLowerCase().includes(query.toLowerCase())
      );
      const matchesCountry = country === 'الكل' || job.country === country;
      const matchesCategory = category === 'الكل' || job.category === category;
      const matchesExperience = experience === 'الكل' || job.experience === experience;
      const matchesSalary = salary === 'الكل' || job.salary === salary;
      return matchesQuery && matchesCountry && matchesCategory && matchesExperience && matchesSalary;
    });
  }, [query, country, category, experience, salary, jobs]);

  return (
    <section className="space-y-10 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr] xl:grid-cols-[1.2fr_0.8fr]">
        <div>
          <label className="block text-sm font-semibold text-slate-200">بحث سريع</label>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث عن دولة، تخصص، أو موقع"
            className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <select value={country} onChange={(event) => setCountry(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400">
            <option>الكل</option>
            {countries.map((item) => (<option key={item}>{item}</option>))}
          </select>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400">
            <option>الكل</option>
            {categories.map((item) => (<option key={item}>{item}</option>))}
          </select>
          <select value={experience} onChange={(event) => setExperience(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400">
            <option>الكل</option>
            {experiences.map((item) => (<option key={item}>{item}</option>))}
          </select>
          <select value={salary} onChange={(event) => setSalary(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none focus:border-brand-400">
            <option>الكل</option>
            {salaries.map((item) => (<option key={item}>{item}</option>))}
          </select>
        </div>
      </div>

      <div className="rounded-3xl border border-brand-500/10 bg-brand-500/5 p-6 text-sm text-slate-300">
        النتائج: <span className="font-semibold text-white">{filteredJobs.length}</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredJobs.map((job) => (
          <Link key={job.id} href={`/jobs/${job.slug}`} className="card p-6 transition hover:-translate-y-1 hover:border-brand-400/50">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">{job.title}</h2>
                <p className="mt-2 text-slate-400">{job.country} · {job.location}</p>
              </div>
              <span className="rounded-full bg-brand-600/10 px-4 py-2 text-sm text-brand-100">{job.experience}</span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <span className="rounded-full bg-white/5 px-3 py-2">{job.category}</span>
              <span className="rounded-full bg-white/5 px-3 py-2">{job.salary}</span>
              <span className="rounded-full bg-white/5 px-3 py-2">منشور {new Date(job.postedAt).toLocaleDateString('ar-EG')}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
