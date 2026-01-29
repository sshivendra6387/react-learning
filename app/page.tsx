/**
 * Main Landing Page - React Learning Deep
 * 
 * A beautiful dashboard for navigating the learning resources
 */

import Link from 'next/link';

export default function Home() {
  const modules = [
    {
      title: 'Hooks Deep Dive',
      description: 'Master useState, useEffect, useReducer, useCallback, useMemo, and useRef',
      href: '/concepts/hooks',
      icon: '🪝',
      color: 'from-blue-500 to-cyan-500',
      topics: ['useState', 'useEffect', 'useReducer', 'useCallback & useMemo', 'useRef'],
    },
    {
      title: 'Performance Optimization',
      description: 'Learn React.memo, memoization patterns, and rendering optimization',
      href: '/concepts/performance',
      icon: '⚡',
      color: 'from-yellow-500 to-orange-500',
      topics: ['React.memo', 'useMemo', 'useCallback', 'Virtualization'],
    },
    {
      title: 'Design Patterns',
      description: 'Senior-level patterns: HOC, Render Props, Compound Components',
      href: '/concepts/patterns',
      icon: '🏗️',
      color: 'from-purple-500 to-pink-500',
      topics: ['Compound Components', 'Render Props', 'HOC', 'Controlled vs Uncontrolled'],
    },
    {
      title: 'React 19 Features',
      description: 'Explore the latest: useTransition, useDeferredValue, Server Components',
      href: '/concepts/react19',
      icon: '✨',
      color: 'from-green-500 to-emerald-500',
      topics: ['useTransition', 'useDeferredValue', 'useId', 'Server Components'],
    },
  ];

  const quickLinks = [
    { label: 'Learning Tree', href: '/tree', icon: '🌳' },
    { label: 'Interview Questions', href: '/interview/questions', icon: '❓' },
    { label: 'Cheatsheet', href: '/interview/cheatsheet', icon: '📝' },
    { label: 'Concepts Guide', href: '/interview/concepts', icon: '📚' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-24 text-center">
          <div className="inline-block px-4 py-2 mb-6 bg-white/10 backdrop-blur-sm rounded-full text-sm text-gray-300 border border-white/10">
            🚀 Senior React Developer Interview Prep
          </div>

          <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
            React Learning Deep
          </h1>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Master React with interactive examples, senior-level patterns, and
            comprehensive interview preparation for your Infosys interview.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              href="/tree"
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-green-500/25"
            >
              🌳 Explore Learning Tree
            </Link>
            <Link
              href="/interview"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25"
            >
              Start Interview Prep
            </Link>
            <Link
              href="/concepts/hooks"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/20 transition-colors border border-white/10"
            >
              Explore Concepts
            </Link>
          </div>
        </div>
      </header>

      {/* Quick Links */}
      <section className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        <div className="flex justify-center gap-4 flex-wrap">
          {quickLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full text-gray-300 hover:bg-white/10 transition-colors border border-white/10"
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Learning Modules */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Learning Modules
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {modules.map((module) => (
            <Link
              key={module.title}
              href={module.href}
              className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 hover:bg-white/10 transition-all hover:scale-[1.02] hover:shadow-xl"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${module.color} opacity-20 rounded-full blur-2xl group-hover:opacity-30 transition-opacity`} />

              <div className="relative">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{module.icon}</span>
                  <h3 className="text-2xl font-bold text-white">
                    {module.title}
                  </h3>
                </div>

                <p className="text-gray-400 mb-4">
                  {module.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {module.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Project Structure Section */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span>📁</span> Project Structure (Senior-Level)
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <pre className="text-sm text-gray-300 font-mono bg-black/20 rounded-lg p-4 overflow-x-auto">
                {`react-learning-deep/
├── app/                    # Next.js App Router
│   ├── concepts/          # Learning pages
│   │   ├── hooks/
│   │   ├── performance/
│   │   ├── patterns/
│   │   └── react19/
│   └── interview/         # Interview prep
├── components/
│   └── ui/
│       ├── atoms/         # Button, Input
│       ├── molecules/     # Card
│       └── organisms/     # Sidebar
├── hooks/                 # Custom hooks
├── context/               # React Context
├── types/                 # TypeScript
├── utils/                 # Helpers
├── constants/             # App constants
└── interview-prep/        # Study materials`}
              </pre>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <h3 className="font-semibold text-green-400 mb-2">✓ Atomic Design</h3>
                <p className="text-gray-400 text-sm">
                  Components organized as atoms → molecules → organisms for scalability
                </p>
              </div>
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <h3 className="font-semibold text-blue-400 mb-2">✓ Custom Hooks</h3>
                <p className="text-gray-400 text-sm">
                  Reusable logic extracted into hooks: useDebounce, useFetch, useLocalStorage
                </p>
              </div>
              <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                <h3 className="font-semibold text-purple-400 mb-2">✓ TypeScript</h3>
                <p className="text-gray-400 text-sm">
                  Strong typing with interfaces, generics, and utility types
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500">
          <p>Built for senior React developer interview preparation</p>
          <p className="mt-2 text-sm">Using React 19 + Next.js 16 + TypeScript</p>
        </div>
      </footer>
    </div>
  );
}
