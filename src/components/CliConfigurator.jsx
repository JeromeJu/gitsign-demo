import React, { useState } from 'react'
import { 
  Terminal, 
  Copy, 
  Check, 
  Info, 
  ShieldCheck,
  GitBranch, 
  Container
} from 'lucide-react'

export default function CliConfigurator({ activeEnv }) {
  const [activeCli, setActiveCli] = useState('cosign') // 'cosign' | 'gitsign' | 'gitconfig'
  const [copiedText, setCopiedText] = useState(null)

  const isCustom = !activeEnv.rekorUrl.includes('sigstore.dev')

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text)
    setCopiedText(key)
    setTimeout(() => setCopiedText(null), 2000)
  }

  // Generate dynamic env strings based on active endpoints
  const cosignEnvCmd = isCustom ? `export COSIGN_REKOR_URL="${activeEnv.rekorUrl}"
export COSIGN_FULCIO_URL="${activeEnv.fulcioUrl}"
export COSIGN_MIRROR="${activeEnv.tufUrl}"` : `# Public Sigstore is default, no custom env needed`

  const cosignSignCmd = isCustom ? `cosign sign --rekor-url=$COSIGN_REKOR_URL \\
  --fulcio-url=$COSIGN_FULCIO_URL \\
  --oidc-issuer="${activeEnv.oidcUrl}" \\
  your-registry.com/your-image:latest` : `cosign sign your-registry.com/your-image:latest`

  const cosignVerifyCmd = isCustom ? `cosign verify --rekor-url=$COSIGN_REKOR_URL \\
  --certificate-identity="developer@company.com" \\
  --certificate-oidc-issuer="${activeEnv.oidcUrl}" \\
  your-registry.com/your-image:latest` : `cosign verify --certificate-identity="your-email@gmail.com" \\
  --certificate-oidc-issuer="https://accounts.google.com" \\
  your-registry.com/your-image:latest`

  // Gitsign environment configurations
  const gitsignEnvCmd = isCustom ? `export GITSIGN_REKOR_URL="${activeEnv.rekorUrl}"
export GITSIGN_FULCIO_URL="${activeEnv.fulcioUrl}"
export GITSIGN_OIDC_ISSUER="${activeEnv.oidcUrl}"` : `# Gitsign will automatically target public Sigstore`

  const gitConfigLocalCmd = isCustom ? `# Set up Git to use local Gitsign with custom endpoints
git config --local commit.gpgsign true
git config --local gpg.format x509
git config --local gpg.x509.program gitsign

# Point Gitsign client to your managed endpoints
git config --local gitsign.rekor "${activeEnv.rekorUrl}"
git config --local gitsign.fulcio "${activeEnv.fulcioUrl}"
git config --local gitsign.issuer "${activeEnv.oidcUrl}"` : `# Set up Git to use Gitsign (Default Public Sigstore)
git config --global commit.gpgsign true
git config --global gpg.format x509
git config --global gpg.x509.program gitsign`

  return (
    <div className="config-group">
      <div className="card">
        <div className="cli-tabs">
          <button 
            className={`cli-tab ${activeCli === 'cosign' ? 'active' : ''}`}
            onClick={() => setActiveCli('cosign')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Container size={16} /> Cosign CLI (Images/Blobs)
            </div>
          </button>
          <button 
            className={`cli-tab ${activeCli === 'gitsign' ? 'active' : ''}`}
            onClick={() => setActiveCli('gitsign')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <GitBranch size={16} /> Gitsign CLI (Git Commits)
            </div>
          </button>
          <button 
            className={`cli-tab ${activeCli === 'gitconfig' ? 'active' : ''}`}
            onClick={() => setActiveCli('gitconfig')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Terminal size={16} /> Git Config (Global Setup)
            </div>
          </button>
        </div>

        {activeCli === 'cosign' && (
          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
              Cosign is the standard utility to sign and verify container images, binary files, and OCI artifacts. Below are the commands configured for <strong>{activeEnv.name}</strong>.
            </p>

            {isCustom && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>1. Set Local Environment Variables</span>
                  <button className="btn-copy" onClick={() => copyToClipboard(cosignEnvCmd, 'cosign-env')}>
                    {copiedText === 'cosign-env' ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                    Copy
                  </button>
                </div>
                <pre className="code-block" style={{ background: '#070511' }}>
                  {cosignEnvCmd}
                </pre>
              </div>
            )}

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>{isCustom ? '2.' : '1.'} Sign Container Image Keylessly</span>
                <button className="btn-copy" onClick={() => copyToClipboard(cosignSignCmd, 'cosign-sign')}>
                  {copiedText === 'cosign-sign' ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                  Copy
                </button>
              </div>
              <pre className="code-block" style={{ background: '#070511' }}>
                {cosignSignCmd}
              </pre>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>{isCustom ? '3.' : '2.'} Verify Image Signatures</span>
                <button className="btn-copy" onClick={() => copyToClipboard(cosignVerifyCmd, 'cosign-verify')}>
                  {copiedText === 'cosign-verify' ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                  Copy
                </button>
              </div>
              <pre className="code-block" style={{ background: '#070511' }}>
                {cosignVerifyCmd}
              </pre>
            </div>
          </div>
        )}

        {activeCli === 'gitsign' && (
          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
              Gitsign allows you to sign Git commits keylessly by leveraging Fulcio certificates and Rekor logs. Gitsign runs seamlessly inside Git's standard commit process.
            </p>

            {isCustom && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>1. Shell Environment Configuration</span>
                  <button className="btn-copy" onClick={() => copyToClipboard(gitsignEnvCmd, 'gitsign-env')}>
                    {copiedText === 'gitsign-env' ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                    Copy
                  </button>
                </div>
                <pre className="code-block" style={{ background: '#070511' }}>
                  {gitsignEnvCmd}
                </pre>
              </div>
            )}

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>{isCustom ? '2.' : '1.'} Sign Local Git Commit</span>
                <button className="btn-copy" onClick={() => copyToClipboard(`git commit -S -m "feat: add cryptographic security"`, 'gitsign-commit')}>
                  {copiedText === 'gitsign-commit' ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                  Copy
                </button>
              </div>
              <pre className="code-block" style={{ background: '#070511' }}>
                {`git commit -S -m "feat: add cryptographic security"`}
              </pre>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--secondary-hover)', marginTop: '0.5rem' }}>
                <Info size={14} />
                <span>When executing, your browser will open to authenticate via OIDC ({activeEnv.oidcUrl}).</span>
              </div>
            </div>
          </div>
        )}

        {activeCli === 'gitconfig' && (
          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
              Instead of typing environment variables repeatedly, configure your global or local Git configuration repository to activate Gitsign keyless signing permanently.
            </p>

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>Configure Git Settings</span>
                <button className="btn-copy" onClick={() => copyToClipboard(gitConfigLocalCmd, 'git-config')}>
                  {copiedText === 'git-config' ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                  Copy
                </button>
              </div>
              <pre className="code-block" style={{ background: '#070511' }}>
                {gitConfigLocalCmd}
              </pre>
            </div>
          </div>
        )}
      </div>

      <div className="alert alert-info">
        <ShieldCheck size={20} style={{ flexShrink: 0 }} />
        <div>
          <strong>Trust Bootstrap</strong>: Ensure you initialize Cosign using target TUF root metadata files if utilizing local custom keys:
          <code style={{ fontFamily: 'var(--font-mono)', display: 'block', marginTop: '0.25rem', padding: '0.25rem 0.5rem', background: '#100d21', borderRadius: '4px' }}>
            cosign initialize --mirror="{activeEnv.tufUrl}" --root="{activeEnv.tufUrl}/root.json"
          </code>
        </div>
      </div>
    </div>
  )
}
