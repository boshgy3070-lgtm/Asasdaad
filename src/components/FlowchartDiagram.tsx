interface FlowchartDiagramProps {
  variant: 'stage-6' | 'stage-8';
  highlightedBranch?: 'none' | 'a' | 'b';
}

export function FlowchartDiagram({ variant, highlightedBranch = 'none' }: FlowchartDiagramProps) {
  if (variant === 'stage-6') {
    const isA = highlightedBranch === 'a';
    const isB = highlightedBranch === 'b';
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 overflow-x-auto">
        <div className="text-xs text-slate-500 text-center mb-3">
          مخطط السؤال السادس (ص 191)
        </div>
        <svg
          viewBox="0 0 680 490"
          className="w-full max-w-[660px] mx-auto h-auto select-none"
          role="img"
          aria-label="المخطط الانسيابي للسؤال السادس"
        >
          <defs>
            <marker id="arr6" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#475569" />
            </marker>
            <marker id="arr6A" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
            </marker>
            <marker id="arr6B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#0284C7" />
            </marker>
          </defs>

          {/* 1. print x */}
          <polygon
            points="210,16 490,16 470,56 190,56"
            fill="#DCFCE7"
            stroke={isA || isB ? '#0F766E' : '#16A34A'}
            strokeWidth={isA || isB ? 2.5 : 1.5}
          />
          <text x="340" y="40" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="Tajawal, sans-serif">
            print(&quot;من فضلك أدخل قيمة المتغير x:&quot;)
          </text>
          <line x1="340" y1="56" x2="340" y2="82" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arr6)" />

          {/* 2. x=int(input()) */}
          <rect
            x="265"
            y="84"
            width="150"
            height="36"
            rx="4"
            fill="#FFEDD5"
            stroke="#EA580C"
            strokeWidth="1.5"
          />
          <text x="340" y="107" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            x=int(input())
          </text>
          <line x1="340" y1="120" x2="340" y2="146" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arr6)" />

          {/* 3. print y */}
          <polygon
            points="210,148 490,148 470,188 190,188"
            fill="#DCFCE7"
            stroke="#16A34A"
            strokeWidth="1.5"
          />
          <text x="340" y="172" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="Tajawal, sans-serif">
            print(&quot;من فضلك أدخل قيمة المتغير y:&quot;)
          </text>
          <line x1="340" y1="188" x2="340" y2="212" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arr6)" />

          {/* 4. y=int(input()) */}
          <rect
            x="265"
            y="214"
            width="150"
            height="36"
            rx="4"
            fill="#FFEDD5"
            stroke="#EA580C"
            strokeWidth="1.5"
          />
          <text x="340" y="237" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            y=int(input())
          </text>
          <line x1="340" y1="250" x2="340" y2="270" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arr6)" />

          {/* 5. Decision x > y */}
          <polygon
            points="340,272 410,304 340,336 270,304"
            fill="#DBEAFE"
            stroke={isA ? '#0F766E' : isB ? '#0284C7' : '#2563EB'}
            strokeWidth={isA || isB ? 2.5 : 1.5}
          />
          <text x="340" y="309" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            x &gt; y
          </text>

          {/* Left branch (خطأ) -> Case a */}
          <polyline
            points="270,304 175,304 175,332"
            fill="none"
            stroke={isA ? '#0F766E' : '#475569'}
            strokeWidth={isA ? 2.8 : 1.6}
            markerEnd={isA ? 'url(#arr6A)' : 'url(#arr6)'}
          />
          <text x="215" y="296" textAnchor="middle" fontSize="12" fontWeight="700" fill={isA ? '#0F766E' : '#64748B'} fontFamily="Tajawal, sans-serif">
            خطأ
          </text>

          {/* Right branch (صواب) -> Case b */}
          <polyline
            points="410,304 505,304 505,332"
            fill="none"
            stroke={isB ? '#0284C7' : '#475569'}
            strokeWidth={isB ? 2.8 : 1.6}
            markerEnd={isB ? 'url(#arr6B)' : 'url(#arr6)'}
          />
          <text x="465" y="296" textAnchor="middle" fontSize="12" fontWeight="700" fill={isB ? '#0284C7' : '#64748B'} fontFamily="Tajawal, sans-serif">
            صواب
          </text>

          {/* Left decision: y - x > 5 */}
          <polygon
            points="175,334 240,362 175,390 110,362"
            fill="#DBEAFE"
            stroke={isA ? '#0F766E' : '#2563EB'}
            strokeWidth={isA ? 2.5 : 1.5}
          />
          <text x="175" y="366" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            y-x &gt; 5
          </text>

          {/* Left-left (خطأ) -> x=x+y */}
          <polyline points="110,362 65,362 65,396" fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arr6)" />
          <text x="82" y="354" textAnchor="middle" fontSize="11" fill="#64748B">خطأ</text>
          <rect x="20" y="398" width="90" height="32" rx="4" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.4" />
          <text x="65" y="418" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            x=x+y
          </text>

          {/* Left-right (صواب) -> y=y+x (HIGHLIGHTED FOR CASE A) */}
          <polyline
            points="240,362 280,362 280,396"
            fill="none"
            stroke={isA ? '#0F766E' : '#475569'}
            strokeWidth={isA ? 2.8 : 1.5}
            markerEnd={isA ? 'url(#arr6A)' : 'url(#arr6)'}
          />
          <text x="262" y="354" textAnchor="middle" fontSize="11" fontWeight="700" fill={isA ? '#0F766E' : '#64748B'}>صواب</text>
          <rect
            x="235"
            y="398"
            width="90"
            height="32"
            rx="4"
            fill={isA ? '#CCFBF1' : '#FFEDD5'}
            stroke={isA ? '#0F766E' : '#EA580C'}
            strokeWidth={isA ? 2.5 : 1.4}
          />
          <text x="280" y="418" textAnchor="middle" fontSize="12" fontWeight={isA ? '700' : '400'} fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            y=y+x
          </text>

          {/* Right decision: x - y > 5 */}
          <polygon
            points="505,334 570,362 505,390 440,362"
            fill="#DBEAFE"
            stroke={isB ? '#0284C7' : '#2563EB'}
            strokeWidth={isB ? 2.5 : 1.5}
          />
          <text x="505" y="366" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            x-y &gt; 5
          </text>

          {/* Right-left (خطأ) -> y=y+x */}
          <polyline points="440,362 400,362 400,396" fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arr6)" />
          <text x="418" y="354" textAnchor="middle" fontSize="11" fill="#64748B">خطأ</text>
          <rect x="355" y="398" width="90" height="32" rx="4" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.4" />
          <text x="400" y="418" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            y=y+x
          </text>

          {/* Right-right (صواب) -> x=x+y (HIGHLIGHTED FOR CASE B) */}
          <polyline
            points="570,362 615,362 615,396"
            fill="none"
            stroke={isB ? '#0284C7' : '#475569'}
            strokeWidth={isB ? 2.8 : 1.5}
            markerEnd={isB ? 'url(#arr6B)' : 'url(#arr6)'}
          />
          <text x="598" y="354" textAnchor="middle" fontSize="11" fontWeight="700" fill={isB ? '#0284C7' : '#64748B'}>صواب</text>
          <rect
            x="570"
            y="398"
            width="90"
            height="32"
            rx="4"
            fill={isB ? '#E0F2FE' : '#FFEDD5'}
            stroke={isB ? '#0284C7' : '#EA580C'}
            strokeWidth={isB ? 2.5 : 1.4}
          />
          <text x="615" y="418" textAnchor="middle" fontSize="12" fontWeight={isB ? '700' : '400'} fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            x=x+y
          </text>

          {/* Merge lines to print(x, y) */}
          <line x1="65" y1="430" x2="65" y2="444" stroke="#475569" strokeWidth="1.4" />
          <line x1="280" y1="430" x2="280" y2="444" stroke={isA ? '#0F766E' : '#475569'} strokeWidth={isA ? 2.4 : 1.4} />
          <line x1="400" y1="430" x2="400" y2="444" stroke="#475569" strokeWidth="1.4" />
          <line x1="615" y1="430" x2="615" y2="444" stroke={isB ? '#0284C7' : '#475569'} strokeWidth={isB ? 2.4 : 1.4} />
          <line x1="65" y1="444" x2="615" y2="444" stroke="#475569" strokeWidth="1.4" />
          <line x1="340" y1="444" x2="340" y2="452" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arr6)" />

          {/* print(x, y) */}
          <polygon
            points="270,454 425,454 410,484 255,484"
            fill="#DCFCE7"
            stroke="#16A34A"
            strokeWidth="1.6"
          />
          <text x="340" y="474" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
            print(x, y)
          </text>
        </svg>
      </div>
    );
  }

  // Stage 8 Flowchart (Fibonacci)
  const isActive = highlightedBranch === 'a' || highlightedBranch === 'b';
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 overflow-x-auto">
      <div className="text-xs text-slate-500 text-center mb-3">
        مخطط السؤال الثامن (ص 193) — متسلسلة فيبوناتشي
      </div>
      <svg
        viewBox="0 0 600 500"
        className="w-full max-w-[580px] mx-auto h-auto select-none"
        role="img"
        aria-label="المخطط الانسيابي للسؤال الثامن"
      >
        <defs>
          <marker id="arr8" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#475569" />
          </marker>
          <marker id="arr8H" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0F766E" />
          </marker>
        </defs>

        {/* Start */}
        <rect x="235" y="12" width="110" height="32" rx="16" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
        <text x="290" y="32" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily="Tajawal, sans-serif">البداية</text>
        <line x1="290" y1="44" x2="290" y2="66" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arr8)" />

        {/* n = int(input()) */}
        <polygon points="210,68 390,68 372,102 192,102" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
        <text x="290" y="90" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
          n=int(input())
        </text>
        <line x1="290" y1="102" x2="290" y2="122" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arr8)" />

        {/* Decision n > 2 */}
        <polygon
          points="290,124 352,152 290,180 228,152"
          fill="#DBEAFE"
          stroke={isActive ? '#0F766E' : '#2563EB'}
          strokeWidth={isActive ? 2.5 : 1.5}
        />
        <text x="290" y="157" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
          n &gt; 2
        </text>

        {/* Left (خطأ) -> n==1 */}
        <polyline points="228,152 135,152 135,180" fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arr8)" />
        <text x="180" y="144" textAnchor="middle" fontSize="11" fill="#64748B">خطأ</text>

        <polygon points="135,182 190,210 135,238 80,210" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
        <text x="135" y="215" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
          n==1
        </text>

        <polyline points="80,210 52,210 52,262" fill="none" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arr8)" />
        <text x="64" y="202" textAnchor="middle" fontSize="10" fill="#64748B">صواب</text>
        <rect x="12" y="264" width="80" height="32" rx="4" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.4" />
        <text x="52" y="284" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">print(0)</text>

        <polyline points="190,210 218,210 218,262" fill="none" stroke="#475569" strokeWidth="1.4" markerEnd="url(#arr8)" />
        <text x="206" y="202" textAnchor="middle" fontSize="10" fill="#64748B">خطأ</text>
        <rect x="178" y="264" width="80" height="32" rx="4" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.4" />
        <text x="218" y="284" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">print(1)</text>

        {/* Right (صواب) -> count=2, a=0, b=1 */}
        <polyline
          points="352,152 455,152 455,178"
          fill="none"
          stroke={isActive ? '#0F766E' : '#475569'}
          strokeWidth={isActive ? 2.6 : 1.5}
          markerEnd={isActive ? 'url(#arr8H)' : 'url(#arr8)'}
        />
        <text x="405" y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill={isActive ? '#0F766E' : '#64748B'}>صواب</text>

        <rect
          x="390"
          y="180"
          width="130"
          height="58"
          rx="4"
          fill={isActive ? '#CCFBF1' : '#FFEDD5'}
          stroke={isActive ? '#0F766E' : '#EA580C'}
          strokeWidth={isActive ? 2.2 : 1.5}
        />
        <text x="455" y="198" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">count = 2</text>
        <text x="455" y="214" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">a = 0</text>
        <text x="455" y="230" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">b = 1</text>

        <line x1="455" y1="238" x2="455" y2="256" stroke={isActive ? '#0F766E' : '#475569'} strokeWidth={isActive ? 2.2 : 1.5} markerEnd={isActive ? 'url(#arr8H)' : 'url(#arr8)'} />

        {/* Loop Body */}
        <rect
          x="380"
          y="258"
          width="150"
          height="74"
          rx="4"
          fill={isActive ? '#CCFBF1' : '#FFEDD5'}
          stroke={isActive ? '#0F766E' : '#EA580C'}
          strokeWidth={isActive ? 2.2 : 1.5}
        />
        <text x="455" y="276" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">t = a + b</text>
        <text x="455" y="292" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">a = b</text>
        <text x="455" y="308" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">b = t</text>
        <text x="455" y="324" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">count = count + 1</text>

        <line x1="455" y1="332" x2="455" y2="352" stroke={isActive ? '#0F766E' : '#475569'} strokeWidth={isActive ? 2.2 : 1.5} markerEnd={isActive ? 'url(#arr8H)' : 'url(#arr8)'} />

        {/* Loop check count == n */}
        <polygon
          points="455,354 522,384 455,414 388,384"
          fill="#DBEAFE"
          stroke={isActive ? '#0F766E' : '#2563EB'}
          strokeWidth={isActive ? 2.2 : 1.5}
        />
        <text x="455" y="389" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">
          count==n
        </text>

        {/* Loop back arrow (خطأ) */}
        <polyline
          points="388,384 352,384 352,248 455,248"
          fill="none"
          stroke={isActive ? '#0F766E' : '#475569'}
          strokeWidth={isActive ? 2 : 1.5}
          markerEnd={isActive ? 'url(#arr8H)' : 'url(#arr8)'}
        />
        <text x="366" y="376" textAnchor="middle" fontSize="11" fill="#64748B">خطأ</text>

        {/* print(t) (صواب) */}
        <line x1="455" y1="414" x2="455" y2="432" stroke={isActive ? '#0F766E' : '#475569'} strokeWidth={isActive ? 2.2 : 1.5} markerEnd={isActive ? 'url(#arr8H)' : 'url(#arr8)'} />
        <text x="478" y="425" fontSize="11" fontWeight="700" fill={isActive ? '#0F766E' : '#64748B'}>صواب</text>
        <rect
          x="412"
          y="434"
          width="86"
          height="28"
          rx="4"
          fill={isActive ? '#CCFBF1' : '#FFEDD5'}
          stroke={isActive ? '#0F766E' : '#EA580C'}
          strokeWidth={isActive ? 2 : 1.4}
        />
        <text x="455" y="452" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace" direction="ltr">print(t)</text>

        {/* Merge to End */}
        <polyline points="52,296 52,476 235,476" fill="none" stroke="#475569" strokeWidth="1.3" />
        <polyline points="218,296 218,476" fill="none" stroke="#475569" strokeWidth="1.3" />
        <polyline points="455,462 455,476 345,476" fill="none" stroke="#475569" strokeWidth="1.3" />

        <rect x="235" y="460" width="110" height="32" rx="16" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
        <text x="290" y="480" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily="Tajawal, sans-serif">النهاية</text>
      </svg>
    </div>
  );
}
