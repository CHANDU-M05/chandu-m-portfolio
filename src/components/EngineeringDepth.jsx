import { useState } from 'react';
import { Cloud, ExternalLink, ShieldCheck, Terminal, Workflow } from 'lucide-react';

const tabs = [
  { id: 'cloud', label: 'Cloud & CI/CD', icon: Cloud },
  { id: 'qa', label: 'QA & Testing', icon: ShieldCheck },
  { id: 'automation', label: 'Automation', icon: Workflow },
  { id: 'rca', label: 'Problem Solving', icon: Terminal },
];

const qaSuites = [
  {
    project: 'Supply Chain Control Tower',
    count: '369 pytest tests',
    repoUrl: 'https://github.com/CHANDU-M05/Supply-Chain-Control-Tower-Agent/tree/main/tests',
    coverage: ['Unit & Core Ranking', 'FastAPI REST API (/docs)', 'CLI & Batch Pipeline', 'Multi-format Data Loaders', 'Streamlit Web Console'],
    files: ['test_api.py', 'test_cli.py', 'test_pipeline.py', 'test_loader_formats.py', 'test_options_ranking.py', 'test_web_console.py'],
  },
  {
    project: 'KisanMitra',
    count: '25/25 live E2E + backend suites',
    repoUrl: 'https://github.com/CHANDU-M05/kisanmitra/tree/main/tests',
    coverage: ['CORS Fail-Closed Checks', 'Webhook Deduplication', 'DB Migration Safety', 'Forecast Pipeline & Leakage', 'Load & Anomaly Gates'],
    files: ['test_cors_fail_closed.py', 'test_dedup.py', 'test_db_safety.py', 'test_forecast_pipeline.py', 'test_anomaly_gate.py', 'tests/load/'],
  },
  {
    project: 'Agentic Sidecar',
    count: '18/18 guardrail tests',
    repoUrl: 'https://github.com/CHANDU-M05/agentic-sidecar/tree/main/tests',
    coverage: ['Policy Enforcement', 'Risk & Intent Scoring', 'Budget & Refund Limits', 'Escalation & Approval', 'LangGraph Adapter'],
    files: ['test_policy.py', 'test_risk.py', 'test_budget.py', 'test_escalation.py', 'test_langgraph_adapter.py'],
  },
];

const rcaCases = [
  {
    title: 'Incident 01 — Temporal Leakage in 60-Day Crop Price Forecasting (KisanMitra)',
    steps: [
      { label: '1. Problem', text: 'Offline validation metrics looked unrealistically optimistic compared to live out-of-sample crop price behavior.' },
      { label: '2. Symptoms', text: 'Validation accuracy degraded when evaluated on strict forward time splits across Karnataka mandi series.' },
      { label: '3. Root Cause', text: 'Future window statistics leaked into feature generation before the train/test temporal boundary split.' },
      { label: '4. Investigation', text: 'Audited feature engineering transformations and isolated lag/rolling calculations across time-ordered splits.' },
      { label: '5. Fix', text: 'Enforced strict past-only rolling windows and time-aware cross-validation, then benchmarked 7 algorithms.' },
      { label: '6. Validation', text: 'Verified via test_forecast_pipeline.py; MAPE improved 19.19% → 13.90%, MAE ₹371 → ₹268/qtl, R² 0.4029 → 0.6853.' },
      { label: '7. Prevention', text: 'Separated deterministic model predictions from LLM advisory explanations and locked pipeline checks in CI.' },
    ],
  },
  {
    title: 'Incident 02 — Fail-Closed CORS & Webhook Deduplication (KisanMitra)',
    steps: [
      { label: '1. Problem', text: 'Cross-origin requests from Cloudflare Pages and repeated webhook deliveries risked API failures or duplicate writes.' },
      { label: '2. Symptoms', text: 'Frontend API calls blocked on mismatched origins and duplicate Telegram/webhook events triggered redundant handling.' },
      { label: '3. Root Cause', text: 'Permissive/misaligned origin configuration and missing idempotency key checks on incoming webhook payloads.' },
      { label: '4. Investigation', text: 'Inspected FastAPI middleware headers, Render environment variables, and webhook handler execution paths.' },
      { label: '5. Fix', text: 'Implemented fail-closed CORS allowlists tied to environment config and added idempotent webhook deduplication.' },
      { label: '6. Validation', text: 'Covered by test_cors_fail_closed.py, test_dedup.py, and 25/25 live end-to-end deployment checks.' },
      { label: '7. Prevention', text: 'Added regression tests in tests/ and automated CI checks on every push and pull request.' },
    ],
  },
];

const EngineeringDepth = () => {
  const [activeTab, setActiveTab] = useState('cloud');

  return (
    <section
      id="engineering"
      className="bg-bgPrimary text-textPrimary py-28 px-6 md:px-12 relative overflow-hidden w-full border-t border-borderSubtle transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-12 max-w-3xl" data-aos="fade-up">
          <div className="inline-block border border-borderSubtle rounded-full px-4 py-1.5 text-xs font-bold text-textSecondary mb-5 bg-bgSurface/50 uppercase tracking-widest">
            Engineering Case Studies
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-textPrimary tracking-tighter leading-[1.05]">
            Cloud, QA, Automation &amp; Root-Cause Analysis
          </h2>
          <p className="text-textSecondary text-base md:text-lg font-medium leading-relaxed mt-5">
            Verifiable production deployment architecture, test suites, workflow automation, and documented incident fixes.
          </p>
        </div>

        {/* Interactive Track Tabs */}
        <div role="tablist" aria-label="Engineering tracks" className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary border-primary text-white shadow-[0_0_20px_rgba(217,4,41,0.3)]'
                    : 'bg-bgSurface border-borderSubtle text-textSecondary hover:text-white hover:border-primary/40'
                }`}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Cloud Deployment & CI/CD Engineering */}
        {activeTab === 'cloud' && (
          <div className="glass-card rounded-3xl p-7 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#FF4D6A] font-bold">
                  Cloud Deployment &amp; CI/CD Engineering
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-textPrimary mt-1">
                  KisanMitra Production &amp; CI/CD Architecture
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://kisanmitra.pages.dev/farmer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-bgPrimary border border-emerald-400/40 text-emerald-300 text-xs font-bold hover:border-emerald-300"
                >
                  <span>Live App</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/CHANDU-M05/kisanmitra/tree/main/.github/workflows"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-bgPrimary border border-borderSubtle text-textPrimary text-xs font-bold hover:border-primary/50"
                >
                  <span>GitHub Workflows</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Architecture Flow Diagram */}
            <div className="rounded-2xl bg-[#050505] border border-white/10 p-6">
              <p className="text-[11px] font-mono uppercase tracking-widest text-textSecondary/70 mb-4">
                Verified System Topology
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
                <div className="rounded-xl border border-white/10 bg-bgSurface p-4">
                  <p className="text-[#FF4D6A] font-bold mb-1">1. Edge Frontend</p>
                  <p className="text-textPrimary font-semibold">Cloudflare Pages</p>
                  <p className="text-textSecondary/75 mt-1">React UI · kisanmitra.pages.dev</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-bgSurface p-4">
                  <p className="text-[#FF4D6A] font-bold mb-1">2. API &amp; ML Service</p>
                  <p className="text-textPrimary font-semibold">Render (render.yaml)</p>
                  <p className="text-textSecondary/75 mt-1">FastAPI + requirements-lock.txt</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-bgSurface p-4">
                  <p className="text-[#FF4D6A] font-bold mb-1">3. Managed Database</p>
                  <p className="text-textPrimary font-semibold">Neon PostgreSQL</p>
                  <p className="text-textSecondary/75 mt-1">neon.ts + db_safety.py checks</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-bgSurface p-4">
                  <p className="text-[#FF4D6A] font-bold mb-1">4. GitHub Actions CI/CD</p>
                  <p className="text-textPrimary font-semibold">4 Automated Workflows</p>
                  <p className="text-textSecondary/75 mt-1">ci.yml · cd.yml · daily-price-refresh · load-test</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-textSecondary leading-relaxed">
              <div className="space-y-2">
                <h4 className="text-textPrimary font-bold">Deployment &amp; Safety Practices</h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Pinned Python dependencies via <code className="text-textPrimary">requirements-lock.txt</code> and <code className="text-textPrimary">render.yaml</code>.</li>
                  <li>Environment-scoped secrets and fail-closed CORS allowlists (<code className="text-textPrimary">test_cors_fail_closed.py</code>).</li>
                  <li>Database safety verification via <code className="text-textPrimary">db_safety.py</code> and <code className="text-textPrimary">test_db_safety.py</code> before schema changes.</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-textPrimary font-bold">Verification &amp; Rollback Readiness</h4>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Automated CI/CD gates in <code className="text-textPrimary">ci.yml</code> and <code className="text-textPrimary">cd.yml</code> plus scheduled <code className="text-textPrimary">daily-price-refresh.yml</code> and <code className="text-textPrimary">load-test.yml</code>.</li>
                  <li>25/25 live end-to-end checks validating health, API responses, and Telegram bot retry handling.</li>
                  <li>This portfolio also runs ESLint + Vite production build + critical asset checks via <code className="text-textPrimary">.github/workflows/ci.yml</code>.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: QA & Testing */}
        {activeTab === 'qa' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {qaSuites.map((suite) => (
              <div key={suite.project} className="glass-card rounded-3xl p-7 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#FF4D6A] font-bold">
                    {suite.count}
                  </span>
                  <h3 className="text-xl font-black text-textPrimary mt-1 mb-4">
                    {suite.project}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-textSecondary mb-5 list-disc pl-4">
                    {suite.coverage.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {suite.files.map((file) => (
                      <span
                        key={file}
                        className="px-2 py-0.5 rounded bg-bgPrimary border border-borderSubtle font-mono text-[10px] text-textSecondary"
                      >
                        {file}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={suite.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-textPrimary hover:text-[#FF4D6A] inline-flex items-center gap-1.5 pt-3 border-t border-borderSubtle"
                >
                  <span>Inspect tests/ on GitHub</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Automation Engineering */}
        {activeTab === 'automation' && (
          <div className="glass-card rounded-3xl p-7 sm:p-10 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF4D6A] font-bold">
                Automation Case Study
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-textPrimary mt-1">
                Rotaract Operations Workflow (n8n · Google Workspace · Telegram)
              </h3>
            </div>

            {/* Workflow Diagram */}
            <div className="rounded-2xl bg-[#050505] border border-white/10 p-6">
              <p className="text-[11px] font-mono uppercase tracking-widest text-textSecondary/70 mb-4">
                Orchestration Flow
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
                <div className="rounded-xl border border-white/10 bg-bgSurface p-4">
                  <p className="text-[#FF4D6A] font-bold mb-1">1. Trigger</p>
                  <p className="text-textPrimary font-semibold">Onboarding / Attendance</p>
                  <p className="text-textSecondary/75 mt-1">Member &amp; session submissions</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-bgSurface p-4">
                  <p className="text-[#FF4D6A] font-bold mb-1">2. Orchestrator</p>
                  <p className="text-textPrimary font-semibold">n8n Workflow</p>
                  <p className="text-textSecondary/75 mt-1">Validation, routing &amp; retry</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-bgSurface p-4">
                  <p className="text-[#FF4D6A] font-bold mb-1">3. System of Record</p>
                  <p className="text-textPrimary font-semibold">Google Workspace</p>
                  <p className="text-textSecondary/75 mt-1">Records, MoMs &amp; compliance docs</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-bgSurface p-4">
                  <p className="text-[#FF4D6A] font-bold mb-1">4. Team Alerts</p>
                  <p className="text-textPrimary font-semibold">Telegram Bot API</p>
                  <p className="text-textSecondary/75 mt-1">10+ teams · 200+ members</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-textSecondary leading-relaxed">
              <div className="space-y-3">
                <p><strong className="text-textPrimary">Manual Problem:</strong> Tracking onboarding, attendance, MoMs, and District/RI compliance across 10+ teams and 200+ members manually caused delays and inconsistent records.</p>
                <p><strong className="text-textPrimary">Automation Design:</strong> Built an n8n workflow connecting Google Workspace records with Telegram Bot API updates so submissions validate, log, and notify coordinators automatically.</p>
              </div>
              <div className="space-y-3">
                <p><strong className="text-textPrimary">Error Handling:</strong> Schema checks before writing records and structured alert routing when required fields or API calls fail.</p>
                <p><strong className="text-textPrimary">Benefit &amp; Measurement:</strong> Eliminated repetitive manual copy-paste across 8+ sessions and 200+ members. Future measurement: log execution timestamps before/after workflow runs to quantify exact coordinator minutes saved per event.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Engineering Problem Solving (RCA) */}
        {activeTab === 'rca' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {rcaCases.map((rca) => (
              <div key={rca.title} className="glass-card rounded-3xl p-7 space-y-4">
                <h3 className="text-lg font-black text-textPrimary leading-snug">
                  {rca.title}
                </h3>
                <dl className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
                  {rca.steps.map((step) => (
                    <div key={step.label} className="border-t border-borderSubtle pt-2.5">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-[#FF4D6A] font-bold">
                        {step.label}
                      </dt>
                      <dd className="text-textSecondary mt-0.5">{step.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default EngineeringDepth;
