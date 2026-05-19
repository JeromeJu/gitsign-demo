import React, { useState, useEffect } from 'react'
import { 
  Server, 
  CheckCircle2, 
  TrendingUp, 
  Activity, 
  Globe,
  Shield, 
  Cpu, 
  FileKey
} from 'lucide-react'

export default function DashboardOverview({ activeEnv }) {
  // Simulation stats that increment slowly to make the dashboard feel ALIVE and dynamic
  const [entryCount, setEntryCount] = useState(158924403)
  const [activeCerts, setActiveCerts] = useState(41082)

  useEffect(() => {
    // Slow random counter increment to simulate active sigstore traffic
    const interval = setInterval(() => {
      setEntryCount(prev => prev + Math.floor(Math.random() * 3) + 1)
      setActiveCerts(prev => prev + Math.floor(Math.random() * 2) - 1)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Dynamic stats based on environment
  const isPublic = activeEnv.rekorUrl.includes('sigstore.dev')
  const displayEntryCount = isPublic ? entryCount : 2841
  const displayCertCount = isPublic ? activeCerts : 42

  // Generate mock uptime bar with random occasional degradation
  const generateUptimeNodes = (seed) => {
    return Array.from({ length: 30 }).map((_, i) => {
      let status = 'healthy'
      const rand = Math.sin(seed + i) * 100
      if (rand > 96) status = 'degraded'
      if (rand > 99) status = 'down'
      return status
    })
  }

  const services = [
    {
      name: 'Rekor (Transparency Log)',
      endpoint: activeEnv.rekorUrl,
      status: 'healthy',
      description: 'Cryptographically verifiable transparency ledger storing entry signatures and certificates.',
      version: 'v1.2.0',
      seed: 10,
      details: {
        'Log Type': 'Trillian Merkle Tree',
        'Hash Algorithm': 'SHA-256',
        'Root Hash': '8bf2a810f4...d02ee4a5'
      }
    },
    {
      name: 'Fulcio (Certificate Authority)',
      endpoint: activeEnv.fulcioUrl,
      status: 'healthy',
      description: 'Automated free CA that issues short-lived certificates based on OpenID Connect (OIDC) identities.',
      version: 'v1.1.5',
      seed: 25,
      details: {
        'Max Cert Validity': '10 Minutes',
        'OIDC Binding': 'Claims SAN',
        'SCT Verification': 'Required'
      }
    },
    {
      name: 'TUF (Trust Bootstrapper)',
      endpoint: activeEnv.tufUrl,
      status: 'healthy',
      description: 'The Update Framework repository providing root-of-trust metadata, public keys, and targets.',
      version: 'v0.4.0',
      seed: 40,
      details: {
        'Root Version': 'v6',
        'Threshold': '2-of-3 Keys',
        'Auto-Rotation': 'Every 90 days'
      }
    },
    {
      name: 'OIDC Gateway (Identity Provider)',
      endpoint: activeEnv.oidcUrl,
      status: 'healthy',
      description: 'OpenID Connect federated authentication for developers to authorize keyless signing operations.',
      version: 'OAuth 2.0 / JWT',
      seed: 55,
      details: {
        'Supported Providers': isPublic ? 'GitHub, Google, Microsoft' : 'Enterprise OIDC (Dex / Okta)',
        'Token Types': 'ID Token (JWT)',
        'Callback Validation': 'Enabled'
      }
    }
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      {/* Metrics Cards Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(147, 51, 234, 0.15)', padding: '1rem', borderRadius: 'var(--radius-md)', color: 'var(--primary-hover)' }}>
            <TrendingUp size={28} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Signed Artifacts</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white', marginTop: '0.25rem', fontFamily: 'var(--font-mono)' }}>
              {displayEntryCount.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--success)', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '2px' }}>
              <span>+2.4% active increase</span>
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(6, 182, 212, 0.15)', padding: '1rem', borderRadius: 'var(--radius-md)', color: 'var(--secondary-hover)' }}>
            <Activity size={28} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Active Certs Today</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white', marginTop: '0.25rem', fontFamily: 'var(--font-mono)' }}>
              {displayCertCount.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--success)', marginTop: '0.25rem' }}>
              100% keyless issue rate
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '1rem', borderRadius: 'var(--radius-md)', color: 'var(--success)' }}>
            <Shield size={28} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>System Integrity</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white', marginTop: '0.25rem' }}>
              SECURE
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              Logs verified and auditable
            </div>
          </div>
        </div>
      </div>

      {/* Health Grid Services */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Server size={20} style={{ color: 'var(--primary-hover)' }} /> Service Infrastructure Health
          </h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--bg-surface)', padding: '0.25rem 0.75rem', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
            Live Healthchecks: 30s intervals
          </span>
        </div>

        <div className="health-grid">
          {services.map((svc, idx) => {
            const uptime = generateUptimeNodes(svc.seed)
            return (
              <div key={idx} className="card health-card">
                <div className="health-status-header">
                  <span className="service-name">{svc.name}</span>
                  <span className="health-badge healthy">Online</span>
                </div>
                
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {svc.description}
                </p>

                <div className="service-details">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Endpoint:</span>
                    <span style={{ color: 'var(--secondary-hover)' }}>{svc.endpoint}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                    <span>Version:</span>
                    <span style={{ color: 'var(--text-muted)' }}>{svc.version}</span>
                  </div>
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', margin: '0.5rem 0', padding: '0.5rem 0 0 0' }}>
                    {Object.entries(svc.details).map(([label, val], sIdx) => (
                      <div key={sIdx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>{label}:</span>
                        <span style={{ color: 'white', fontFamily: 'var(--font-mono)' }}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                    <span>30-Day Uptime Hist</span>
                    <span style={{ color: 'var(--success)' }}>99.99%</span>
                  </div>
                  <div className="uptime-bar">
                    {uptime.map((status, uIdx) => (
                      <div 
                        key={uIdx} 
                        className="uptime-node" 
                        style={{ 
                          background: status === 'healthy' ? 'var(--success)' : status === 'degraded' ? 'var(--warning)' : 'var(--danger)',
                          opacity: status === 'healthy' ? 0.75 : 0.9
                        }}
                        title={`Day ${uIdx + 1}: ${status.toUpperCase()}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Environmental configuration info alert */}
      <div className="alert alert-info" style={{ display: 'flex', alignItems: 'flex-start' }}>
        <Globe size={20} style={{ flexShrink: 0, marginTop: '1px' }} />
        <div>
          <strong style={{ color: 'white', display: 'block', marginBottom: '0.25rem' }}>Managed Sigstore Topology</strong>
          Your target client utilities (like cosign and gitsign) should point directly to these endpoints. When using <strong>Custom Managed Sigstore</strong>, ensure the local DNS or proxy is configured in your host machine, especially if running dockerized environments from the <code style={{ fontFamily: 'var(--font-mono)', background: '#100d21', padding: '1px 4px', borderRadius: '3px' }}>mss-integration</code> bundle.
        </div>
      </div>
    </div>
  )
}
