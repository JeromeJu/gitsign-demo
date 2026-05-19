# 🔒 Managed Sigstore Web Console

A high-performance, premium developer console and interactive explorer dedicated to managed and public **Sigstore** cryptographic environments. Designed with a gorgeous dark glassmorphic aesthetic, this web application offers complete transparency log exploration, keyless signing simulators, CLI generators, and Kubernetes admission policy builders.

---

## ✨ Features Implemented

1. **📡 Service Infrastructure Health Monitor**:
   - Visualizes health nodes, metrics, and uptime history for key Sigstore components: **Fulcio** (CA), **Rekor** (Transparency Log), **TUF** (Trust Roots), and **OIDC Identity Gateways**.
   - Auto-increments statistics dynamically to simulate traffic and make the dashboard feel alive.

2. **🔎 Rekor Transparency Log Explorer**:
   - Query real-world data directly from the public Sigstore endpoints (`https://rekor.sigstore.dev`) or your own local custom server!
   - Supports lookup by **SHA-256 Artifact Hash**, **Developer Email**, or **Entry UUID/Log Index**.
   - Parses and formats ephemeral certificates, Fulcio issuers, validities, and raw cryptographic ledger JSON payloads.
   - Bakes in sample offline mock entries for container digests, Gitsign commit logs, and simulated results to ensure instant feedback.

3. **🎮 Keyless Signing & Verification Playground**:
   - An interactive five-step educational stepper demonstrating the Sigstore flow:
     1. **Artifact Payload Entry** (raw blobs or hashes).
     2. **OpenID Connect Federated Authentication** (JWT mock issuer token).
     3. **Ephemeral CA Key Generation** (Fulcio certificate issuance).
     4. **Ledger Recording** (Rekor entry indexing and private key destruction).
     5. **Verification Gates** (validating signatures keylessly with no secret sharing).
   - Features a real-time **System Logs Console** showing an execution trace of cryptographic events.

4. **💻 CLI Configuration Generator**:
   - Provides copy-pasteable environment variables and CLI commands tailored dynamically based on whether you target the **Public Sigstore** or your **Custom Managed Sigstore** endpoints.
   - Code snippets for **Cosign** (Blob/Image signing & verification), **Gitsign** (Git commit signing), and global/local **Git Configurations** (`.gitconfig`).

5. **🛡️ Admission Policy Center**:
   - Form-based builder to configure deployment gate rules.
   - Generates dynamic Kubernetes manifests for **Cosign Policy Controller** (`ClusterImagePolicy`) and **Kyverno Engine** (`ClusterPolicy`), pre-configured with regex matches for permitted identities and your active environment endpoints.

---

## 🚀 Getting Started Locally

Since the agent execution sandbox restricts external package installations via the network, you can easily run this application directly on your local macOS machine with absolute compatibility:

### 1. Install Dependencies
Navigate to this project directory on your terminal and run:
```bash
npm install
```

### 2. Launch Developer Server
Run the Vite development server:
```bash
npm run dev
```

### 3. Access Dashboard
Open your browser and navigate to the local server:
```text
http://localhost:5173
```

---

## 🛠️ Custom Managed Sigstore Mode

Toggle **Custom Managed Sigstore** at the top-right of the header to configure custom endpoint URLs. If you are running a local Sigstore instance (e.g. via the `mss-integration` docker compose structure), the console will dynamically update all copy-paste CLI scripts and policy manifests to match your endpoints:
- **Rekor**: `http://localhost:3000`
- **Fulcio**: `http://localhost:5000`
- **OIDC Dex**: `http://localhost:8080`

---

## 📐 Technology Stack

- **Frontend Framework**: React 18.3 (Functional Hooks & State management)
- **Bundling & Tooling**: Vite 5.3
- **Iconography**: Lucide React
- **Design System**: Premium custom Vanilla CSS (`src/index.css`) leveraging high-quality Google Fonts (`Outfit`, `JetBrains Mono`), glowing HSL border variables, and responsive flex/grid utilities.
