import React, { useState } from 'react'
import { 
  Play, 
  Key, 
  ShieldCheck, 
  UserCheck, 
  FileSignature, 
  Send,
  FolderSync,
  Lock, 
  Terminal,
  RotateCcw,
  ChevronRight
} from 'lucide-react'

export default function SigningPlayground({ activeEnv }) {
  const [step, setStep] = useState(1)
  const [payload, setPayload] = useState('v1.0.0-release-tarball-sha256-92a1c5f8b3e...')
  const [identity, setIdentity] = useState('lead-architect@company.com')
  const [provider, setProvider] = useState('GitHub Actions')
  const [isSigning, setIsSigning] = useState(false)
  const [signingLogs, setSigningLogs] = useState([])
  
  // Crypto items generated during mock
  const [generatedKeys, setGeneratedKeys] = useState(null)
  const [certificate, setCertificate] = useState(null)
  const [rekorIndex, setRekorIndex] = useState(null)

  const runStep1 = () => {
    if (!payload.trim()) return
    setSigningLogs([`[SYSTEM] Initialized payload: "${payload.substring(0, 40)}..."`])
    setStep(2)
  }

  const runStep2 = () => {
    setSigningLogs(prev => [
      ...prev,
      `[OIDC] Redirecting to ${provider} auth server...`,
      `[OIDC] User authenticated as: ${identity}`,
      `[OIDC] Exchanged identity claim for JWT token (claims: sub, aud, email, iss)`
    ])
    setStep(3)
  }

  const runStep3 = () => {
    setSigningLogs(prev => [
      ...prev,
      `[LOCAL] Generated brand new ephemeral ECDSA private/public keypair in memory...`,
      `[FULCIO] Sent OIDC ID token + Public key to Fulcio Certificate Authority (${activeEnv.fulcioUrl})...`,
      `[FULCIO] CA validated identity token signature and claims...`,
      `[FULCIO] CA issued short-lived (10-minute) x509 certificate binding public key to "${identity}"`
    ])
    
    setGeneratedKeys({
      pub: 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEgUu02b1ea...',
      priv: '(Destructed after memory sign)'
    })
    
    setCertificate(`-----BEGIN CERTIFICATE-----\nMIIFdTCCBF2gAwIBAgIUVl40g68qJdD7x128...\nSubject: CN=${identity}\nIssuer: Fulcio CA\nValidity: 10 Minutes\n-----END CERTIFICATE-----`)
    
    setStep(4)
  }

  const runStep4 = () => {
    const mockIndex = Math.floor(Math.random() * 1000000) + 149000000
    setSigningLogs(prev => [
      ...prev,
      `[LOCAL] Signed payload with ephemeral private key...`,
      `[LOCAL] Securely wiped private key from memory (No permanent key leaks possible!)`,
      `[REKOR] Submitted signature + artifact digest + ephemeral cert to Rekor (${activeEnv.rekorUrl})...`,
      `[REKOR] Transparency Log validated certificate and signature chain...`,
      `[REKOR] Log entry recorded at Index: #${mockIndex}`,
      `[REKOR] Issued cryptographically signed log receipt (SCT)`
    ])
    
    setRekorIndex(mockIndex)
    setStep(5)
  }

  const resetPlayground = () => {
    setStep(1)
    setSigningLogs([])
    setGeneratedKeys(null)
    setCertificate(null)
    setRekorIndex(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Stepper visual header */}
      <div className="card">
        <div className="flow-steps-connector">
          <div className={`flow-step-dot ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <div className="dot-circle">1</div>
            <span className="step-label">Artifact Payload</span>
          </div>
          <div className={`flow-step-dot ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            <div className="dot-circle">2</div>
            <span className="step-label">OIDC Identity</span>
          </div>
          <div className={`flow-step-dot ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>
            <div className="dot-circle">3</div>
            <span className="step-label">Fulcio Cert</span>
          </div>
          <div className={`flow-step-dot ${step >= 4 ? 'active' : ''} ${step > 4 ? 'completed' : ''}`}>
            <div className="dot-circle">4</div>
            <span className="step-label">Rekor Ledger</span>
          </div>
          <div className={`flow-step-dot ${step >= 5 ? 'active' : ''} ${step > 5 ? 'completed' : ''}`}>
            <div className="dot-circle">5</div>
            <span className="step-label">Verification Gates</span>
          </div>
        </div>
      </div>

      {/* Interactive Active Step Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '2rem' }}>
        {/* Step control card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          
          {step === 1 && (
            <div>
              <h3 className="card-title">
                <FileSignature size={20} className="text-primary-hover" />
                Step 1: Provide Artifact Payload to Sign
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
                Keyless signing operates on cryptographic hashes of your code, releases, or containers. Enter any payload string below to represent your software artifact.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Payload Digest (or String Content)</label>
                <textarea 
                  value={payload}
                  onChange={(e) => setPayload(e.target.value)}
                  rows={4}
                  style={{ 
                    width: '100%', 
                    background: 'var(--bg-surface)', 
                    border: '1px solid var(--border-glass)',
                    color: 'white',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    outline: 'none'
                  }}
                />
              </div>
              <button className="btn btn-primary" onClick={runStep1}>
                Proceed to Authenticate Identity <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="card-title">
                <UserCheck size={20} style={{ color: 'var(--secondary-hover)' }} />
                Step 2: OpenID Connect Identity Authentication
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
                Sigstore replaces private keys with short-lived certificates backed by real developer/workload identities via OIDC tokens.
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Signer OIDC Email Claim</label>
                  <input 
                    type="text" 
                    value={identity}
                    onChange={(e) => setIdentity(e.target.value)}
                    style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-glass)', color: 'white', padding: '0.6rem', borderRadius: '6px' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>OIDC Provider System</label>
                  <select 
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-glass)', color: 'white', padding: '0.6rem', borderRadius: '6px' }}
                  >
                    <option value="GitHub Actions">GitHub Actions (Workload)</option>
                    <option value="Google Auth">Google Workspace (Developer)</option>
                    <option value="Azure Microsoft">Microsoft Entra ID (Developer)</option>
                    <option value="Dex IDP">Custom Managed Dex OIDC</option>
                  </select>
                </div>
              </div>

              {/* Simulated OIDC login modal mockup */}
              <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-glass)', borderRadius: '8px', padding: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span>OIDC GATEWAY LOGIN DEMO</span>
                  <span className="health-badge healthy" style={{ fontSize: '0.65rem' }}>ACTIVE CONNECTION</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.75rem' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--secondary-glow)', display: 'flex', alignItems: 'center', justify: 'center', color: 'var(--secondary-hover)' }}>
                    🔒
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', color: 'white', fontWeight: 600 }}>Authorize Sigstore Web Console</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Scope requested: <code style={{ fontFamily: 'var(--font-mono)' }}>openid email</code></div>
                  </div>
                </div>
              </div>

              <button className="btn btn-primary" onClick={runStep2}>
                Grant Authorization & Fetch Token <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="card-title" style={{ color: '#d8b4fe' }}>
                <Key size={20} />
                Step 3: Ephemeral CA Key Generation (Fulcio)
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
                Your local client generates a fresh one-time keypair. The public key is sent to <strong>Fulcio</strong> along with the OIDC token. Fulcio issues an x509 certificate containing your email identity.
              </p>

              {generatedKeys && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: '#0a0717', border: '1px solid var(--border-glass)', padding: '0.75rem', borderRadius: '6px' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>EPHEMERAL PUBLIC KEY (MEM-ONLY)</div>
                    <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--secondary-hover)', wordBreak: 'break-all' }}>
                      {generatedKeys.pub}
                    </code>
                  </div>
                  <div style={{ background: '#0a0717', border: '1px solid var(--border-glass)', padding: '0.75rem', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>EPHEMERAL PRIVATE KEY STATUS</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--danger)', fontWeight: 600 }}>DESTRUCTION PENDING SIGNING</div>
                    </div>
                    <span style={{ fontSize: '0.7rem', background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', padding: '2px 6px', borderRadius: '4px' }}>RAM-ONLY</span>
                  </div>
                </div>
              )}

              <button className="btn btn-primary" onClick={runStep3}>
                Generate Ephemeral Cert <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 4 && (
            <div>
              <h3 className="card-title" style={{ color: 'var(--secondary-hover)' }}>
                <Send size={20} />
                Step 4: Record Entry into Rekor Transparency Ledger
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
                We sign the payload, destroy the ephemeral private key, and record the signature + verification certificate inside the public transparency log.
              </p>

              {certificate && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  <div className="code-block-wrapper">
                    <div className="code-header">
                      <span>ephemeral_signing_cert.pem (Valid for 10m)</span>
                    </div>
                    <pre className="code-block" style={{ maxHeight: '140px', fontSize: '0.75rem' }}>
                      {certificate}
                    </pre>
                  </div>
                </div>
              )}

              <button className="btn btn-primary" onClick={runStep4}>
                Submit Signature & Wreak Private Key <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 5 && (
            <div>
              <h3 className="card-title" style={{ color: 'var(--success)' }}>
                <ShieldCheck size={20} />
                Step 5: Verification Gate (Complete Integrity)
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
                Signature generation is complete! The artifact is signed. When verifying, anyone can lookup this entry in Rekor, confirm the signature was generated *during* the 10-minute cert validity window, and prove identity!
              </p>

              <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid var(--success)', padding: '1.25rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#34d399', fontSize: '1.05rem', marginBottom: '0.5rem' }}>
                  <CheckCircle2 size={18} /> KEYLESS SIGNATURE RECORDED SECURELY
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                  <div>Log Index: <span style={{ fontFamily: 'var(--font-mono)', color: 'white', fontWeight: 'bold' }}>#{rekorIndex}</span></div>
                  <div>Verified Identity: <span style={{ fontFamily: 'var(--font-mono)', color: 'white' }}>{identity}</span></div>
                  <div>Signature Timestamp: <span style={{ color: 'white' }}>{new Date().toUTCString()}</span></div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-secondary" onClick={resetPlayground}>
                  <RotateCcw size={16} /> Sign Another Artifact
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Console Logs Monitor Panel */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', background: '#05030b' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
            <span style={{ fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
              <Terminal size={14} /> SYSTEM LOGS
            </span>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 8px var(--primary)' }} />
          </div>

          <div style={{ flex: 1, fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#a7f3d0', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {signingLogs.length === 0 ? (
              <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Launch steps on the left to initialize cryptographic signing execution trace...</span>
            ) : (
              signingLogs.map((log, index) => (
                <div key={index} style={{ borderLeft: '2px solid #22c55e', paddingLeft: '0.5rem', lineHeight: 1.4 }}>
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
