import React from "react";

export function AgentFlowViz({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full max-w-[540px] aspect-[540/320] rounded-[30px] border border-[var(--line)] bg-[#070d26]/85 p-6 backdrop-blur-[12px] flex items-center justify-center overflow-hidden ${className}`}>
      {/* Background gradient spotlight */}
      <div
        className="absolute inset-0 bg-radial-[circle_at_50%_50%] from-[#2ee6c5]/10 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 500 280"
        fill="none"
        className="w-full h-full text-[#cfd8f5]"
        aria-label="AI Autonomous Agent Flow Architecture"
      >
        {/* Connection flow lines */}
        <path
          d="M 120 70 L 220 135 M 120 140 L 220 140 M 120 210 L 220 145"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M 280 140 L 380 75 M 280 140 L 380 140 M 280 140 L 380 205"
          stroke="rgba(46,230,197,0.4)"
          strokeWidth="2"
        />

        {/* Inputs (Left Column) */}
        <g>
          {/* Omni Support */}
          <rect x="20" y="48" width="100" height="42" rx="10" fill="#040817" stroke="rgba(255,255,255,0.15)" />
          <text x="70" y="74" fill="#cfd8f5" fontSize="11" fontWeight="600" textAnchor="middle" className="display">
            Voice & Chat
          </text>

          {/* CRM Stream */}
          <rect x="20" y="118" width="100" height="42" rx="10" fill="#040817" stroke="rgba(255,255,255,0.15)" />
          <text x="70" y="144" fill="#cfd8f5" fontSize="11" fontWeight="600" textAnchor="middle" className="display">
            Outreach CRM
          </text>

          {/* Docs / Logs */}
          <rect x="20" y="188" width="100" height="42" rx="10" fill="#040817" stroke="rgba(255,255,255,0.15)" />
          <text x="70" y="214" fill="#cfd8f5" fontSize="11" fontWeight="600" textAnchor="middle" className="display">
            Raw Data Logs
          </text>
        </g>

        {/* AI Agent Core (Center) */}
        <g transform="translate(250, 140)">
          <circle r="44" fill="url(#coreGradient)" className="animate-pulse" />
          <circle r="34" fill="#040817" stroke="#2ee6c5" strokeWidth="2" />
          {/* Pulse ring */}
          <circle r="52" stroke="#2ee6c5" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" className="animate-[spin_20s_linear_infinite]" />
          <text x="0" y="-4" fill="#fff" fontSize="12" fontWeight="800" textAnchor="middle" className="display">
            AI AGENT
          </text>
          <text x="0" y="12" fill="#2ee6c5" fontSize="9" fontWeight="600" textAnchor="middle">
            Reasoning
          </text>
        </g>

        {/* Actions / Output (Right Column) */}
        <g>
          {/* Auto Resolve */}
          <rect x="380" y="52" width="105" height="44" rx="10" fill="#040817" stroke="#2ee6c5" strokeWidth="1.2" />
          <text x="432" y="74" fill="#2ee6c5" fontSize="11" fontWeight="700" textAnchor="middle" className="display">
            Auto-Resolve
          </text>
          <text x="432" y="87" fill="#8d9bc6" fontSize="9" textAnchor="middle">
            Sub-second triage
          </text>

          {/* CRM Update */}
          <rect x="380" y="118" width="105" height="44" rx="10" fill="#040817" stroke="rgba(255,255,255,0.18)" />
          <text x="432" y="140" fill="#fff" fontSize="11" fontWeight="700" textAnchor="middle" className="display">
            CRM Dispatch
          </text>
          <text x="432" y="153" fill="#8d9bc6" fontSize="9" textAnchor="middle">
            Automated pipeline
          </text>

          {/* Human Review */}
          <rect x="380" y="184" width="105" height="44" rx="10" fill="#040817" stroke="#ffb54d" strokeWidth="1.2" />
          <text x="432" y="206" fill="#ffb54d" fontSize="11" fontWeight="700" textAnchor="middle" className="display">
            Human-in-Loop
          </text>
          <text x="432" y="219" fill="#8d9bc6" fontSize="9" textAnchor="middle">
            Escalation fallback
          </text>
        </g>

        <defs>
          <radialGradient id="coreGradient" cx="50%" cy="50%" r="50%">
            <stop stopColor="#2ee6c5" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#4d6bff" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
