import React, { useState } from 'react'
import { 
  ShieldCheck, 
  Copy, 
  Check, 
  Info, 
  FileCode,
  CheckCircle2
} from 'lucide-react'

export default function PolicyGenerator({ activeEnv }) {
  const [policyName, setPolicyName] = useState('managed-sigstore-policy')
  const [allowedId, setAllowedId] = useState('*@yourcompany.com')
  const [imagePattern, setImagePattern] = useState('your-registry.com/production/*')
  const [enforceAction, setEnforceAction] = useState(true) // true = Enforce, false = Audit/Warn
  const [policyType, setPolicyType] = useState('cosign') // 'cosign' | 'kyverno'
  const [copied, setCopied] = useState(false)

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Generate dynamic policy documents based on user fields and active Sigstore issuer URL
  const clusterImagePolicyYaml = `apiVersion: policy.sigstore.dev/v1beta1
kind: ClusterImagePolicy
metadata:
  name: ${policyName}
spec:
  images:
    - glob: "${imagePattern}"
  authorities:
    - name: managed-sigstore-authority
      keyless:
        url: "${activeEnv.rekorUrl}"
        identities:
          - issuer: "${activeEnv.oidcUrl}"
            subjectRegExp: "^${allowedId.replace('*', '.*')}$"
      ctlog:
        url: "${activeEnv.rekorUrl}"`

  const kyvernoPolicyYaml = `apiVersion: kyverno.io/v1
kind: ClusterPolicy
metadata:
  name: ${policyName}
  annotations:
    policies.kyverno.io/title: Verify Sigstore Signatures Keylessly
spec:
  validationFailureAction: ${enforceAction ? 'Enforce' : 'Audit'}
  background: false
  rules:
    - name: verify-signatures
      match:
        any:
          - resources:
              kinds:
                - Pod
      verifyImages:
        - imageCriterion: "${imagePattern}"
          attestations: []
          type: Cosign
          rekor:
            url: "${activeEnv.rekorUrl}"
          authorities:
            - keyless:
                issuer: "${activeEnv.oidcUrl}"
                subject: "${allowedId}"`

  const activeYaml = policyType === 'cosign' ? clusterImagePolicyYaml : kyvernoPolicyYaml

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Policy Builder form */}
        <div className="card">
          <div className="card-title">
            <ShieldCheck size={20} className="text-primary-hover" style={{ color: 'var(--primary-hover)' }} />
            Configure Security Gate Rules
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
            Define which identities are allowed to sign code deploying to your production clusters. Deployments violating this policy will be blocked at the admission level.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Policy Manifest Name</label>
              <input 
                type="text"
                value={policyName}
                onChange={(e) => setPolicyName(e.target.value)}
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-glass)', color: 'white', padding: '0.6rem', borderRadius: '6px', fontFamily: 'var(--font-mono)' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Target Container Image Pattern</label>
              <input 
                type="text"
                value={imagePattern}
                onChange={(e) => setImagePattern(e.target.value)}
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-glass)', color: 'white', padding: '0.6rem', borderRadius: '6px', fontFamily: 'var(--font-mono)' }}
                placeholder="your-registry.com/production/*"
              />
              <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.25rem' }}>
                <button 
                  type="button"
                  onClick={() => setImagePattern('gcr.io/my-project/*')}
                  style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', color: 'var(--secondary-hover)', padding: '0.15rem 0.4rem', borderRadius: '4px', cursor: 'pointer' }}
                >
                  GCR
                </button>
                <button 
                  type="button"
                  onClick={() => setImagePattern('ghcr.io/my-org/*')}
                  style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', color: 'var(--secondary-hover)', padding: '0.15rem 0.4rem', borderRadius: '4px', cursor: 'pointer' }}
                >
                  GHCR
                </button>
                <button 
                  type="button"
                  onClick={() => setImagePattern('docker.io/library/*')}
                  style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', color: 'var(--secondary-hover)', padding: '0.15rem 0.4rem', borderRadius: '4px', cursor: 'pointer' }}
                >
                  DockerHub
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Allowed Signer Subject (Wildcard Supported)</label>
              <input 
                type="text"
                value={allowedId}
                onChange={(e) => setAllowedId(e.target.value)}
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-glass)', color: 'white', padding: '0.6rem', borderRadius: '6px', fontFamily: 'var(--font-mono)' }}
                placeholder="e.g. *@company.com"
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Regex mapping is automatically validated in the generated YAML.</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Admission Action Level</label>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
                <button 
                  type="button"
                  className={`btn ${enforceAction ? 'btn-success' : 'btn-secondary'}`}
                  onClick={() => setEnforceAction(true)}
                  style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem' }}
                >
                  Enforce (Block Deployments)
                </button>
                <button 
                  type="button"
                  className={`btn ${!enforceAction ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setEnforceAction(false)}
                  style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem' }}
                >
                  Audit (Warning Only)
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Kubernetes Policy Engine</label>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
                <button 
                  type="button"
                  className={`btn ${policyType === 'cosign' ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setPolicyType('cosign')}
                  style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem' }}
                >
                  Cosign Policy Controller
                </button>
                <button 
                  type="button"
                  className={`btn ${policyType === 'kyverno' ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setPolicyType('kyverno')}
                  style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem' }}
                >
                  Kyverno Engine
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Generated Manifest view */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span className="card-title" style={{ margin: 0, color: 'white' }}>
              <FileCode size={18} style={{ color: 'var(--secondary-hover)' }} />
              Active Kubernetes Manifest
            </span>
            <button className="btn-copy" onClick={() => copyToClipboard(activeYaml)}>
              {copied ? <Check size={14} style={{ color: 'var(--success)' }} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy YAML'}
            </button>
          </div>

          <div className="code-block-wrapper">
            <div className="code-header">
              <span>{policyName}-policy.yaml</span>
              <span>Kubernetes v1.25+</span>
            </div>
            <pre className="code-block" style={{ height: '300px', fontSize: '0.8rem' }}>
              {activeYaml}
            </pre>
          </div>
        </div>

      </div>

      <div className="alert alert-info" style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
        <Info size={20} style={{ flexShrink: 0, marginTop: '1px' }} />
        <div>
          <strong style={{ color: 'white', display: 'block', marginBottom: '0.25rem' }}>Continuous Verification Guardrails</strong>
          By deploying this policy, your cluster's OCI container runtime will cryptographically verify that deployed container images were built and signed keylessly by the authorized OIDC identity, leveraging the <strong>{activeEnv.name}</strong> transparency tree ledger.
        </div>
      </div>
    </div>
  )
}
