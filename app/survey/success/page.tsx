'use client'

import { useRouter } from 'next/navigation'

export default function SurveySuccessPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background text-on-surface font-body">
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-8 py-4 bg-background neo-border border-t-0 border-x-0 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="font-headline text-2xl font-black tracking-tighter uppercase">ALERTKEEP</div>
        <div className="hidden md:block font-body font-bold text-sm uppercase tracking-wider">
          SMS-Native Incident Management — 5-min Survey
        </div>
        <div className="flex items-center gap-4">
          <div className="w-32 h-4 bg-surface-container neo-border overflow-hidden">
            <div className="w-full h-full bg-primary-container" />
          </div>
          <span className="font-body font-bold text-sm">100%</span>
        </div>
      </header>

      <main className="min-h-[calc(100vh-180px)] max-w-7xl mx-auto px-8 py-16 flex items-center justify-center">
        <div className="w-full max-w-2xl flex flex-col items-center text-center animate-success">
          <div className="w-32 h-32 bg-primary-container neo-border flex items-center justify-center mb-8 neo-shadow">
            <span className="text-6xl">✓</span>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-extrabold uppercase mb-4 tracking-tight">
            ASANTE!
          </h1>
          <p className="font-body text-lg mb-12 max-w-lg leading-relaxed">
            We&apos;ve logged your interest in the alertkeep pilot. We&apos;ll be in touch via SMS/WhatsApp soon
            to help you keep your systems up and your costs down.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
            <button
              onClick={() => router.push('/survey')}
              className="px-12 py-4 bg-primary-container text-on-surface font-body font-bold uppercase tracking-widest neo-border neo-shadow neo-shadow-hover neo-shadow-active transition-all"
            >
              RETURN TO LAB
            </button>
            <a
              href="https://alertkeep.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-4 bg-surface text-on-surface font-body font-bold uppercase tracking-widest neo-border neo-shadow neo-shadow-hover neo-shadow-active transition-all inline-block text-center"
            >
              VISIT WEBSITE
            </a>
          </div>
        </div>
      </main>

      <footer className="w-full py-8 px-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-inverse-surface border-t-4 border-on-surface">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <div className="font-headline text-xl font-black text-inverse-on-surface uppercase">ALERTKEEP</div>
          <p className="font-body text-sm text-inverse-on-surface/70">© 2024 ALERTKEEP. RIGID GEOMETRY FOREVER.</p>
        </div>
        <div className="flex gap-8">
          {['Privacy', 'Terms', 'Discord', 'Github'].map((item) => (
            <span key={item} className="font-body font-bold text-sm text-inverse-on-surface/70 hover:text-primary-container-dim transition-colors uppercase cursor-pointer">
              {item}
            </span>
          ))}
        </div>
      </footer>
    </div>
  )
}
