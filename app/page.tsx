export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Health Tracking for Developers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Smart Break Reminders<br />
          <span className="text-[#58a6ff]">Based on How Hard You Code</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          DevBreak monitors your IDE activity and webcam posture in real time — alerting you before burnout hits and suggesting the right break at the right moment.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $5 / month
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">Cancel anytime. No lock-in.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {['Posture Detection', 'IDE Activity Monitor', 'Personalized Breaks', 'Focus Score', 'Streak Tracking', 'Team Dashboard'].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-xs px-3 py-1 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: '🖥️', title: 'Monitor', desc: 'Tracks keystrokes, scroll speed, and IDE events to measure coding intensity.' },
            { icon: '📷', title: 'Detect', desc: 'Webcam posture analysis flags slouching, neck strain, and eye fatigue.' },
            { icon: '🧘', title: 'Remind', desc: 'Context-aware nudges suggest stretches, walks, or micro-breaks at the perfect time.' },
          ].map((s) => (
            <div key={s.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{s.icon}</div>
              <h3 className="font-semibold text-white mb-1">{s.title}</h3>
              <p className="text-sm text-[#8b949e]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$5</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              'Real-time posture monitoring',
              'IDE activity intensity scoring',
              'Personalized break suggestions',
              'Daily & weekly health reports',
              'Team leaderboard & streaks',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Does DevBreak access my code or files?',
              a: 'No. DevBreak only tracks activity signals like keystrokes-per-minute and window focus — never your actual code content or file data.',
            },
            {
              q: 'How does posture detection work without uploading video?',
              a: 'All webcam processing runs locally on your machine using on-device ML models. No video is ever sent to our servers.',
            },
            {
              q: 'Can I use DevBreak without a webcam?',
              a: 'Yes. Posture detection is optional. You still get full IDE activity monitoring and intelligent break reminders based on coding intensity alone.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-1">{item.q}</p>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} DevBreak. Built for developers who care about longevity.
      </footer>
    </main>
  )
}
