import React, { useState } from 'react'
import { 
  LayoutDashboard, 
  Search, 
  Play, 
  Terminal, 
  ShieldCheck, 
  Server, 
  ChevronRight, 
  CheckCircle, 
  AlertTriangle,
  Activity,
  Lock
} from 'lucide-react'

// Import dashboard sections
import DashboardOverview from './components/DashboardOverview'
import RekorExplorer from './components/RekorExplorer'
import SigningPlayground from './components/SigningPlayground'
import CliConfigurator from './components/CliConfigurator'
import PolicyGenerator from './components/PolicyGenerator'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [envType, setEnvType] = useState('public') // 'public' | 'custom'
  
  // Custom endpoints state
  const [customEnv, setCustomEnv] = useState({
    name: 'Managed Sigstore Local',
    rekorUrl: 'http://localhost:3000',
    fulcioUrl: 'http://localhost:5000',
    tufUrl: 'http://localhost:8000',
    oidcUrl: 'http://localhost:8080/auth'
  })

  // Active environment details
  const activeEnv = envType === 'public' ? {
    name: 'Public Sigstore (Production)',
    rekorUrl: 'https://rekor.sigstore.dev',
    fulcioUrl: 'https://fulcio.sigstore.dev',
    tufUrl: 'https://tuf-repo-cdn.sigstore.dev',
    oidcUrl: 'https://oauth2.sigstore.dev/auth'
  } : {
    ...customEnv,
    name: 'Managed Sigstore (Custom)'
  }

  const handleCustomEnvChange = (key, value) => {
    setCustomEnv(prev => ({
      ...prev,
      [key]: value
    }))
  }

  return (
    <div className="app-container">
      {/* Sidebar Panel */}
      <aside className="sidebar">
        <div className="logo-section">
          <div className="logo-icon">
            <Lock size={22} strokeWidth={2.5} />
          </div>
          <span className="logo-text">SIGSTORE CONSOLE</span>
        </div>

        <nav style={{ marginTop: '1rem' }}>
          <ul className="nav-list">
            <li className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}>
              <button onClick={() => setActiveTab('dashboard')}>
                <LayoutDashboard size={18} />
                Dashboard
              </button>
            </li>
            <li className={`nav-item ${activeTab === 'explorer' ? 'active' : ''}`}>
              <button onClick={() => setActiveTab('explorer')}>
                <Search size={18} />
                Rekor Log Explorer
              </button>
            </li>
            <li className={`nav-item ${activeTab === 'playground' ? 'active' : ''}`}>
              <button onClick={() => setActiveTab('playground')}>
                <Play size={18} />
                Signing Playground
              </button>
            </li>
            <li className={`nav-item ${activeTab === 'cli' ? 'active' : ''}`}>
              <button onClick={() => setActiveTab('cli')}>
                <Terminal size={18} />
                CLI Configurator
              </button>
            </li>
            <li className={`nav-item ${activeTab === 'policy' ? 'active' : ''}`}>
              <button onClick={() => setActiveTab('policy')}>
                <ShieldCheck size={18} />
                Policy Generator
              </button>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={12} className="text-success" style={{ color: 'var(--success)' }} />
            <span>Console Agent v0.1.0</span>
          </div>
          <span>Sigstore Cryptographic Standard</span>
        </div>
      </aside>

      {/* Main Dashboard Panel */}
      <main className="main-content">
        {/* Header Panel */}
        <header className="dashboard-header">
          <div className="header-title">
            <h1>
              {activeTab === 'dashboard' && 'Managed Sigstore Overview'}
              {activeTab === 'explorer' && 'Rekor Transparency Explorer'}
              {activeTab === 'playground' && 'Keyless Signing Playground'}
              {activeTab === 'cli' && 'CLI Integration Setup'}
              {activeTab === 'policy' && 'Admission Policy Center'}
            </h1>
            <p>
              {activeTab === 'dashboard' && 'Real-time service analytics, infrastructure health, and system endpoints.'}
              {activeTab === 'explorer' && 'Query and inspect verifiable cryptographic logs of signed artifacts.'}
              {activeTab === 'playground' && 'Simulate keyless OIDC flow, certificate generation, and signature verification.'}
              {activeTab === 'cli' && 'Tailored instructions to configure Cosign, Gitsign, and Git for this environment.'}
              {activeTab === 'policy' && 'Design verification security policies for Kubernetes and container deployment gates.'}
            </p>
          </div>

          {/* Environment selector */}
          <div className="env-selector">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase' }}>Target Environment</span>
              <select 
                value={envType} 
                onChange={(e) => setEnvType(e.target.value)}
                style={{ fontWeight: 600, cursor: 'pointer' }}
              >
                <option value="public">🌐 Public Sigstore</option>
                <option value="custom">🛠️ Custom Managed Sigstore</option>
              </select>
            </div>
          </div>
        </header>

        {/* If Custom Environment is active, render configuration bar optionally */}
        {envType === 'custom' && (
          <div className="card" style={{ marginBottom: '2rem', padding: '1.25rem', border: '1px dashed var(--border-glass-active)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, fontSize: '0.85rem', color: '#d8b4fe', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Server size={14} /> Custom Endpoints Config:
              </span>
              <div style={{ display: 'flex', gap: '1rem', flex: 1, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1, minWidth: '150px' }}>
                  <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Rekor Server URL</label>
                  <input 
                    type="text" 
                    value={customEnv.rekorUrl}
                    onChange={(e) => handleCustomEnvChange('rekorUrl', e.target.value)}
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', background: 'var(--bg-surface)' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1, minWidth: '150px' }}>
                  <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Fulcio Server URL</label>
                  <input 
                    type="text" 
                    value={customEnv.fulcioUrl}
                    onChange={(e) => handleCustomEnvChange('fulcioUrl', e.target.value)}
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', background: 'var(--bg-surface)' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1, minWidth: '150px' }}>
                  <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>OIDC Issuer URL</label>
                  <input 
                    type="text" 
                    value={customEnv.oidcUrl}
                    onChange={(e) => handleCustomEnvChange('oidcUrl', e.target.value)}
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', background: 'var(--bg-surface)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content Switcher */}
        <div>
          {activeTab === 'dashboard' && <DashboardOverview activeEnv={activeEnv} />}
          {activeTab === 'explorer' && <RekorExplorer activeEnv={activeEnv} />}
          {activeTab === 'playground' && <SigningPlayground activeEnv={activeEnv} />}
          {activeTab === 'cli' && <CliConfigurator activeEnv={activeEnv} />}
          {activeTab === 'policy' && <PolicyGenerator activeEnv={activeEnv} />}
        </div>
      </main>
    </div>
  )
}

export default App
