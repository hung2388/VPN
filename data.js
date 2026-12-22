/**
 * Complete 29-Slide 1-to-1 Deck matching slides 1..29 of VPN_WireGuard_vs_IPsec_Combined.pdf:
 * Every bullet, table row, formula and metric preserved in full — zero missing text,
 * zero text boxes, zero metaphors, zero redundant parentheses, 100% consistent dataset.
 */

window.VPN_SCENES = [
  // 01 — Title
  {
    id: 1,
    phase: "PART 1 · OVERVIEW",
    protoLabel: "GLOBAL NETWORK",
    accent: "#FF9F43",
    accentRgb: "255, 159, 67",
    camera: "globe",
    titleMode: "center",
    title: "Virtual Private Networks: WireGuard and IPsec",
    subtitle: "Computer Networks — L3/L4 Architecture, Cryptography & Linux Namespace Experiments",
    stageMode: "globe_intro",
    durationMs: 10000,
    renderCard: () => `
      <p class="space-lead k-line k-d1" style="text-align:center;">
        Connecting isolated private LANs securely across an untrusted public Internet.<br/>
        Full protocol analysis and experimental comparison of IPsec IKEv2/ESP and WireGuard Noise IK.
      </p>
    `
  },
  // 02 — Outline
  {
    id: 2,
    phase: "PART 1 · OVERVIEW",
    protoLabel: "OUTLINE",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "globe",
    titleMode: "top",
    title: "Outline",
    subtitle: "Theory, core Linux namespace lab and extended real-world network experiments",
    stageMode: "globe_intro",
    durationMs: 10000,
    renderCard: () => `
      <div class="space-cols-2">
        <ul class="space-bullets">
          <li class="k-item k-d1"><strong>1 · VPNs and Tunneling:</strong> Private LANs, four security guarantees and packet encapsulation.</li>
          <li class="k-item k-d2"><strong>2 · IPsec:</strong> AH, ESP, IKEv2 4-message handshake, SA/SPD/SAD, transport mode and tunnel mode.</li>
          <li class="k-item k-d3"><strong>3 · WireGuard:</strong> Kernel codebase, fixed cryptography, Noise 1-RTT, cryptokey routing and design comparison.</li>
        </ul>
        <ul class="space-bullets">
          <li class="k-item k-d2"><strong>4 · Core Lab:</strong> 5-ns setup, WireGuard 8-line vs. IPsec 33-line config, demo, Wireshark captures, overhead &amp; throughput.</li>
          <li class="k-item k-d3"><strong>5 · Extended Network Tests:</strong> NAT/PAT traversal, PMTUD &amp; MSS clamping, multi-stream CPU, WAN latency/goodput, roaming &amp; DNS leak.</li>
          <li class="k-item k-d4"><strong>6 · Conclusion &amp; References:</strong> Deployment recommendations and cited RFCs.</li>
        </ul>
      </div>
    `
  },
  // 03 — What is a VPN?
  {
    id: 3,
    phase: "PART 1 · THEORY",
    protoLabel: "NO VPN · PLAINTEXT",
    accent: "#FF4D6D",
    accentRgb: "255, 77, 109",
    camera: "orbit",
    titleMode: "top",
    title: "What Is a VPN?",
    subtitle: "Two sites with private 10.x.x.x LANs communicating across an untrusted public Internet",
    stageMode: "plaintext_attack",
    lineColor: "#FF4D6D",
    packetStyle: "plaintext",
    doomState: "smug",
    doomBubble: "Intercepted: 10.1.0.2 -> 10.2.0.2!",
    durationMs: 11500,
    renderCard: () => `
      <div class="space-cols-2">
        <ul class="space-bullets">
          <li class="k-item k-d1">A company has two sites, each with a LAN using private IPs <code class="inline">10.x.x.x</code>.</li>
          <li class="k-item k-d2">The Internet does not route private IPs, and any node on the path can eavesdrop.</li>
          <li class="k-item k-d3"><strong>VPN:</strong> Builds a secure tunnel across the Internet so both LANs behave like one network.</li>
        </ul>
        <ul class="space-bullets">
          <li class="k-item k-d1"><strong>Confidentiality:</strong> Outsiders cannot read packet content.</li>
          <li class="k-item k-d2"><strong>Integrity:</strong> Packets modified in transit are detected and dropped.</li>
          <li class="k-item k-d3"><strong>Authentication:</strong> Verifies we are talking to the right gateway.</li>
          <li class="k-item k-d4"><strong>Anti-replay:</strong> Old packets sent again by an attacker are dropped.</li>
        </ul>
      </div>
    `
  },
  // 04 — Tunneling
  {
    id: 4,
    phase: "PART 1 · THEORY",
    protoLabel: "TUNNELING · ENCAPSULATION",
    accent: "#00D4AA",
    accentRgb: "0, 212, 170",
    camera: "orbit",
    titleMode: "top",
    title: "Tunneling: Encapsulating an IP Packet",
    subtitle: "The gateway encrypts the entire original packet and wraps it in a new public outer IP packet",
    stageMode: "tunnel_shield",
    lineColor: "#00D4AA",
    packetStyle: "sealed",
    doomState: "blocked",
    doomBubble: "Encrypted — only gwA -> gwB visible!",
    durationMs: 11500,
    renderCard: () => `
      <div class="pkt-strip k-item k-d1">
        <div class="pkt-seg">Original</div>
        <div class="pkt-seg outer" style="flex:1.4;">IP 10.1.0.2 → 10.2.0.2</div>
        <div class="pkt-seg" style="flex:1;">Payload</div>
        <div class="pkt-seg">→ Tunneled</div>
        <div class="pkt-seg outer" style="flex:1.2;">IP gwA → gwB</div>
        <div class="pkt-seg">Header</div>
        <div class="pkt-seg enc" style="flex:1.6;">Encrypted: Inner IP + Data</div>
        <div class="pkt-seg icv">Tag</div>
      </div>
      <ul class="space-bullets" style="margin-top:8px;">
        <li class="k-item k-d2"><strong>On-path view:</strong> An eavesdropper only sees <code class="inline">gwA</code> sending <code class="inline">gwB</code> an encrypted packet.</li>
        <li class="k-item k-d3"><strong>The cost:</strong> Every packet grows longer due to header overhead and consumes CPU cycles for encryption.</li>
      </ul>
    `
  },
  // 05 — IPsec: security at the network layer
  {
    id: 5,
    phase: "PART 1 · THEORY",
    protoLabel: "IPSEC · RFC 4301",
    accent: "#FFB703",
    accentRgb: "255, 183, 3",
    camera: "orbit",
    titleMode: "top",
    title: "IPsec: Security at the Network Layer · RFC 4301",
    subtitle: "AH, ESP, IKEv2, Security Associations, SPD/SAD and ESP packet format",
    stageMode: "ipsec_xfrm",
    lineColor: "#FFB703",
    packetStyle: "ipsec",
    doomState: "blocked",
    doomBubble: "ESP SPI only — cannot decrypt!",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2">
        <ul class="space-bullets">
          <li class="k-item k-d1"><span class="hl-ipsec">AH · Authentication Header:</span> Authentication + integrity, no encryption; rarely used, breaks behind NAT.</li>
          <li class="k-item k-d2"><span class="hl-ipsec">ESP · RFC 4303:</span> Encryption + authentication; widely deployed in production.</li>
          <li class="k-item k-d3"><strong>IKEv2:</strong> Peers negotiate algorithms, authenticate and derive session keys.</li>
        </ul>
        <div>
          <ul class="space-bullets">
            <li class="k-item k-d2"><strong>SA:</strong> One-way security contract with algorithms, keys and SPI.</li>
            <li class="k-item k-d3"><strong>SPD &amp; SAD:</strong> SPD selects traffic to protect; SAD stores active SAs.</li>
          </ul>
          <div class="pkt-strip k-item k-d4" style="margin-top:6px;">
            <div class="pkt-seg">SPI 4</div><div class="pkt-seg">Seq 4</div><div class="pkt-seg">IV 8</div>
            <div class="pkt-seg enc" style="flex:1.5;">Payload</div><div class="pkt-seg enc">Pad+len+next</div><div class="pkt-seg icv">ICV 16</div>
          </div>
        </div>
      </div>
    `
  },
  // 06 — IPsec: transport mode and tunnel mode
  {
    id: 6,
    phase: "PART 1 · THEORY",
    protoLabel: "IPSEC · TRANSPORT VS. TUNNEL",
    accent: "#FFB703",
    accentRgb: "255, 183, 3",
    camera: "orbit",
    titleMode: "top",
    title: "IPsec: Transport Mode and Tunnel Mode",
    subtitle: "Comparing host-to-host payload protection against gateway-to-gateway full packet encapsulation",
    stageMode: "ipsec_modes",
    lineColor: "#FFB703",
    packetStyle: "ipsec",
    doomState: "lurking",
    durationMs: 11000,
    renderCard: () => `
      <ul class="space-bullets">
        <li class="k-item k-d1"><strong>Transport Mode:</strong> Keeps the original IP header and protects only the payload — used for host-to-host traffic.</li>
        <li class="k-item k-d2"><span class="hl-ipsec">Tunnel Mode · Used in This Lab:</span> Wraps the whole original packet inside a new outer IP header, hiding internal <code class="inline">10.x</code> addresses between site-to-site gateways.</li>
      </ul>
      <div class="pkt-strip k-item k-d3">
        <div class="pkt-seg">Transport:</div><div class="pkt-seg outer">Orig IP</div><div class="pkt-seg">ESP</div><div class="pkt-seg enc">Enc: TCP + Data</div><div class="pkt-seg icv">ICV</div>
        <div class="pkt-seg" style="margin-left:14px;">Tunnel:</div><div class="pkt-seg outer">New IP</div><div class="pkt-seg">ESP</div><div class="pkt-seg enc">Enc: Orig IP + TCP + Data</div><div class="pkt-seg icv">ICV</div>
      </div>
    `
  },
  // 07 — IKEv2: a 4-message handshake
  {
    id: 7,
    phase: "PART 1 · THEORY",
    protoLabel: "IPSEC · IKEV2 2-RTT",
    accent: "#FFB703",
    accentRgb: "255, 183, 3",
    camera: "orbit",
    titleMode: "top",
    title: "IKEv2: A 4-Message Handshake",
    subtitle: "Two full round trips between gwA and gwB before the first ESP data packet can flow",
    stageMode: "ikev2_handshake",
    lineColor: "#FFB703",
    packetStyle: "ipsec",
    doomState: "blocked",
    doomBubble: "IKE_AUTH is encrypted!",
    durationMs: 12000,
    renderCard: () => `
      <ul class="space-bullets">
        <li class="k-item k-d1"><span class="hl-ipsec">Messages 1–2 · IKE_SA_INIT:</span> Choose algorithms, run Diffie-Hellman key exchange, exchange nonces and NATD hashes → derives shared key, peer not yet verified.</li>
        <li class="k-item k-d2"><span class="hl-ipsec">Messages 3–4 · IKE_AUTH:</span> Encrypted authentication with PSK/Cert, creates the IKE SA and a CHILD SA with 2 ESP SAs — one SPI per direction.</li>
        <li class="k-item k-d3"><strong>CREATE_CHILD_SA:</strong> Used only for live rekeying or extra SAs — bringing the tunnel up requires just the first 4 messages.</li>
      </ul>
    `
  },
  // 08 — WireGuard
  {
    id: 8,
    phase: "PART 1 · THEORY",
    protoLabel: "WIREGUARD · NOISE IK",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "orbit",
    titleMode: "top",
    title: "WireGuard · Donenfeld, NDSS 2017",
    subtitle: "Tunnel line shifts to Cyan — minimalist kernel VPN with fixed cryptography and 1-RTT Noise handshake",
    stageMode: "wg_handshake",
    lineColor: "#00C2FF",
    packetStyle: "wg",
    doomState: "confused",
    doomBubble: "Silent to unknown probes!",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2">
        <ul class="space-bullets">
          <li class="k-item k-d1"><span class="hl-wg">~4,000 lines in Linux kernel</span> vs. hundreds of thousands for IPsec + strongSwan.</li>
          <li class="k-item k-d2"><strong>Fixed cryptography, no negotiation:</strong> Curve25519, ChaCha20-Poly1305, BLAKE2s.</li>
          <li class="k-item k-d3"><strong>Noise handshake:</strong> 1 round trip using 2 messages; automatic rekey every 2 minutes.</li>
        </ul>
        <ul class="space-bullets">
          <li class="k-item k-d2"><strong>Public-key identity:</strong> Each peer identified by its 32-byte public key, like SSH.</li>
          <li class="k-item k-d3"><strong>Cryptokey routing:</strong> <code class="inline">AllowedIPs</code> routes outbound <code class="inline">10.2.0.0/24</code> to <code class="inline">gwB</code> and drops spoofed inbound source IPs.</li>
          <li class="k-item k-d4"><strong>Stealth UDP:</strong> Runs over UDP 51820 and never replies to unknown packets.</li>
        </ul>
      </div>
    `
  },
  // 09 — Design comparison
  {
    id: 9,
    phase: "PART 1 · THEORY",
    protoLabel: "DESIGN COMPARISON",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Design Comparison: IPsec vs. WireGuard",
    subtitle: "Side-by-side architectural trade-offs across six core dimensions",
    stageMode: "dual_compare",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 11500,
    renderCard: () => `
      <table class="space-table k-item k-d1">
        <thead><tr><th>Property</th><th>IPsec · strongSwan</th><th>WireGuard</th></tr></thead>
        <tbody>
          <tr><td><strong>Algorithms</strong></td><td>Negotiated, many choices</td><td><span class="hl-wg">Fixed suite</span></td></tr>
          <tr><td><strong>Key exchange</strong></td><td>IKEv2 via user-space <code class="inline">charon</code></td><td><span class="hl-wg">Noise IK inside kernel</span></td></tr>
          <tr><td><strong>Authentication</strong></td><td>PSK, X.509 certificates, EAP</td><td>Public key + optional PSK</td></tr>
          <tr><td><strong>Encapsulation</strong></td><td>ESP directly over IP proto 50 or UDP 4500</td><td><span class="hl-wg">UDP 51820</span></td></tr>
          <tr><td><strong>Code size &amp; Standards</strong></td><td>Very large · IETF RFCs on every vendor</td><td><span class="hl-wg">~4,000 lines · Linux mainline</span></td></tr>
        </tbody>
      </table>
    `
  },
  // 10 — Experimental setup
  {
    id: 10,
    phase: "PART 2 · CORE LAB",
    protoLabel: "5-NS TOPOLOGY",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "orbit",
    titleMode: "top",
    title: "Experimental Setup: 5 Linux Network Namespaces",
    subtitle: "Two LANs connected over an emulated Internet inside one Ubuntu 26.04 VM",
    stageMode: "core_isolation",
    lineColor: "#FF4D6D",
    packetStyle: "plaintext",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <ul class="space-bullets">
        <li class="k-item k-d1"><strong>5 Virtual Machines = 5 Linux Network Namespaces:</strong> <code class="inline">hostA — gwA — inet — gwB — hostB</code> linked by <code class="inline">veth</code> pairs.</li>
        <li class="k-item k-d2"><strong>Strict Isolation:</strong> <code class="inline">inet</code> knows only the 2 public networks <code class="inline">203.0.113.0/24</code> and <code class="inline">198.51.100.0/24</code> ⇒ without VPN, <code class="inline">hostA</code> cannot reach <code class="inline">hostB</code>.</li>
        <li class="k-item k-d3"><strong>3 Core Modes on Same Topology:</strong> No VPN baseline, WireGuard and IPsec using <code class="inline">ip</code>, <code class="inline">wg</code>, <code class="inline">swanctl</code>, <code class="inline">tcpdump</code>, <code class="inline">iperf3</code>.</li>
      </ul>
    `
  },
  // 11 — WireGuard configuration
  {
    id: 11,
    phase: "PART 2 · CORE LAB",
    protoLabel: "WIREGUARD CONFIG",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "WireGuard Configuration on gwA · 8 Lines",
    subtitle: "Minimal declarative configuration with zero background daemons",
    stageMode: "wg_trigger",
    lineColor: "#00C2FF",
    packetStyle: "wg",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="space-code k-item k-d1"><span class="cm">[Interface]</span>
<span class="ck">PrivateKey</span> = <span class="cv">&lt;private_key_gwA&gt;</span>
<span class="ck">Address</span>    = 10.255.0.1/30
<span class="ck">ListenPort</span> = 51820

<span class="cm">[Peer]</span>
<span class="ck">PublicKey</span>  = <span class="cv">&lt;public_key_gwB&gt;</span>
<span class="ck">Endpoint</span>   = 198.51.100.1:51820
<span class="ck">AllowedIPs</span> = 10.2.0.0/24, 10.255.0.2/32</div>
        <ul class="space-bullets">
          <li class="k-item k-d2">Load into virtual interface: <code class="inline">ip link add wg0 type wireguard</code> + <code class="inline">wg setconf</code> or <code class="inline">wg-quick up</code>.</li>
          <li class="k-item k-d3">Add route: <code class="inline">ip route add 10.2.0.0/24 dev wg0</code>.</li>
          <li class="k-item k-d4"><strong>No connect command:</strong> The first outbound packet automatically triggers the Noise handshake.</li>
        </ul>
      </div>
    `
  },
  // 12 — IPsec configuration
  {
    id: 12,
    phase: "PART 2 · CORE LAB",
    protoLabel: "IPSEC CONFIG",
    accent: "#FFB703",
    accentRgb: "255, 183, 3",
    camera: "lab",
    titleMode: "top",
    title: "IPsec Configuration with strongSwan · 33 Lines",
    subtitle: "Both gateways must agree on proposals, peer IDs, tunnel mode and traffic selectors",
    stageMode: "ipsec_steps",
    lineColor: "#FFB703",
    packetStyle: "ipsec",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="space-code k-item k-d1">connections { site-to-site {
  <span class="ck">version</span> = 2; <span class="ck">mobike</span> = yes
  <span class="ck">local_addrs</span> = 203.0.113.1; <span class="ck">remote_addrs</span> = 198.51.100.1
  <span class="ck">proposals</span> = <span class="cv">aes128gcm16-prfsha256-ecp256</span>
  local { auth = psk; id = gwA.lab }; remote { auth = psk; id = gwB.lab }
  children { lan-to-lan { mode = tunnel; start_action = trap
    local_ts = 10.1.0.0/24; remote_ts = 10.2.0.0/24
    <span class="ck">esp_proposals</span> = <span class="cv">aes128gcm16-ecp256</span> } } } }</div>
        <ul class="space-bullets">
          <li class="k-item k-d2">Must choose algorithms, IDs, mode and traffic selectors; <strong>both sides must match exactly</strong>.</li>
          <li class="k-item k-d3"><strong>Extra control steps:</strong> Start <code class="inline">charon</code> daemon → <code class="inline">swanctl --load-all</code> → <code class="inline">swanctl --initiate</code>.</li>
        </ul>
      </div>
    `
  },
  // 13 — Demo
  {
    id: 13,
    phase: "PART 2 · CORE LAB",
    protoLabel: "DEMO WORKFLOW",
    accent: "#00D4AA",
    accentRgb: "0, 212, 170",
    camera: "orbit",
    titleMode: "top",
    title: "Live Demo Workflow",
    subtitle: "Step-by-step verification capturing before the tunnel on gA-lan and after the tunnel on inet",
    stageMode: "demo_probes",
    lineColor: "#00D4AA",
    packetStyle: "sealed",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <div class="space-cols-2">
        <ul class="space-bullets">
          <li class="k-item k-d1"><strong>1 · Build the network:</strong> <code class="inline">hostA ping hostB</code> <strong>fails</strong> because <code class="inline">inet</code> lacks private routes.</li>
          <li class="k-item k-d2"><strong>2 · No VPN baseline:</strong> Capture on <code class="inline">inet</code> → plaintext ICMP <code class="inline">10.1.0.2 → 10.2.0.2</code> clearly exposed.</li>
        </ul>
        <ul class="space-bullets">
          <li class="k-item k-d3"><strong>3 · Enable WireGuard:</strong> Ping succeeds; <code class="inline">inet</code> sees only encrypted UDP 51820 between gateways.</li>
          <li class="k-item k-d4"><strong>4 · Enable IPsec:</strong> 4-message IKEv2 log; <code class="inline">inet</code> sees only ESP frames with SPIs.</li>
        </ul>
      </div>
    `
  },
  // 14 — Results: before the tunnel (inside LAN A)
  {
    id: 14,
    phase: "PART 2 · CORE LAB",
    protoLabel: "CAPTURE #1 · INSIDE LAN A",
    accent: "#93C5FD",
    accentRgb: "147, 197, 253",
    camera: "orbit",
    titleMode: "top",
    title: "Results: Before the Tunnel · Inside LAN A",
    subtitle: "Packet capture on gA-lan before gateway encapsulation — identical plaintext ICMP in all 3 modes",
    stageMode: "before_tunnel_lan",
    lineColor: "#93C5FD",
    packetStyle: "plaintext",
    doomState: "none",
    durationMs: 10500,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="media-strip k-item k-d1">
          <div class="media-cap">Wireshark Capture · Plaintext ICMP 10.1.0.2 ↔ 10.2.0.2</div>
          <img class="media-img" src="assets/ws_baseline.png" data-cap="Plaintext ICMP inside LAN A — 10.1.0.2 ↔ 10.2.0.2 (1038 B frame)" alt="Wireshark Baseline" />
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2"><strong>No VPN, WireGuard &amp; IPsec:</strong> Inside LAN A all 3 captures look identical — plain ICMP between <code class="inline">10.1.0.2</code> and <code class="inline">10.2.0.2</code>.</li>
          <li class="k-item k-d3"><strong>Transparent Site-to-Site:</strong> Endpoints never know encryption is active; <code class="inline">gwA</code> performs tunnel encapsulation on exit.</li>
        </ul>
      </div>
    `
  },
  // 15 — Results: after the tunnel (on the Internet)
  {
    id: 15,
    phase: "PART 2 · CORE LAB",
    protoLabel: "CAPTURE #2 · ON INET",
    accent: "#00D4AA",
    accentRgb: "0, 212, 170",
    camera: "orbit",
    titleMode: "top",
    title: "Results: After the Tunnel · On the Internet",
    subtitle: "Real Wireshark captures on inet — click any capture to zoom · Length = IP + 14 B Ethernet",
    stageMode: "after_tunnel_3lanes",
    lineColor: "#00D4AA",
    packetStyle: "sealed",
    doomState: "blocked",
    doomBubble: "0 leaks on WG & IPsec!",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-3">
        <div class="media-strip k-item k-d1">
          <div class="media-cap"><span class="hl-danger">No VPN · 18 ICMP Leaks</span></div>
          <img class="media-img" src="assets/ws_baseline.png" data-cap="Baseline on inet: 10.1.0.2 -> 10.2.0.2 plaintext ICMP exposed" alt="Baseline Wireshark" />
        </div>
        <div class="media-strip k-item k-d2">
          <div class="media-cap"><span class="hl-wg">WireGuard · UDP 51820 · 0 Leaks</span></div>
          <img class="media-img" src="assets/ws_wg.png" data-cap="WireGuard on inet: only 203.0.113.1 ↔ 198.51.100.1 UDP 51820" alt="WireGuard Wireshark" />
        </div>
        <div class="media-strip k-item k-d3">
          <div class="media-cap"><span class="hl-ipsec">IPsec ESP · Proto 50 · 0 Leaks</span></div>
          <img class="media-img" src="assets/ws_ipsec.png" data-cap="IPsec ESP on inet: only 203.0.113.1 ↔ 198.51.100.1 ESP with SPI" alt="IPsec Wireshark" />
        </div>
      </div>
    `
  },
  // 16 — Results: overhead
  {
    id: 16,
    phase: "PART 2 · CORE LAB",
    protoLabel: "EXP-1 · OVERHEAD",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Encapsulation Overhead · IP Packet Length",
    subtitle: "0-byte error against theory across 84 B, 528 B and 1024 B inner IP packets",
    stageMode: "overhead_compare",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 11500,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="media-strip k-item k-d1">
          <img class="media-img tall" src="assets/chart_01_overhead.png" data-cap="EXP-1 Encapsulation Overhead from vpnlab/results/overhead.csv" alt="Overhead Chart" />
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2"><span class="hl-wg">WireGuard:</span> 20 IP + 8 UDP + 16 Hdr + 16 Poly1305 = <strong>60 B</strong>; inner padded to 16 B multiple: 84 → 96 adds 12 B (+72 B total).</li>
          <li class="k-item k-d3"><span class="hl-ipsec">IPsec ESP AES-GCM:</span> 20 IP + 8 SPI/Seq + 8 IV + 4 Trailer + 16 ICV = <strong>56 B</strong>; no UDP header, 4 B alignment.</li>
          <li class="k-item k-d4"><strong>At 1024 B:</strong> WireGuard 1084 B · 94.5% efficiency vs. IPsec 1080 B · 94.8% efficiency.</li>
        </ul>
      </div>
    `
  },
  // 17 — Results: core single-stream throughput (consistent VM dataset)
  {
    id: 17,
    phase: "PART 2 · CORE LAB",
    protoLabel: "CORE THROUGHPUT · P = 1",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Core Throughput · Single TCP Stream",
    subtitle: "iperf3 TCP average of 3 runs × 10 s on our Ubuntu 26.04 VM · 4 vCPU AMD Ryzen 7 7840H, AES-NI",
    stageMode: "speed_3lanes",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 11500,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="chart-float k-item k-d1">
          <div class="chart-head">Single-Stream Throughput · Mbit/s</div>
          <div class="bar-row"><span class="bar-label">No VPN</span><div class="bar-track"><div class="bar-fill base" data-w="100"></div></div><span class="bar-num">11 354 Mbit/s</span></div>
          <div class="bar-row"><span class="bar-label">WireGuard</span><div class="bar-track"><div class="bar-fill wg" data-w="42"></div></div><span class="bar-num">773.4 Mbit/s</span></div>
          <div class="bar-row"><span class="bar-label">IPsec AES-GCM</span><div class="bar-track"><div class="bar-fill ipsec" data-w="28"></div></div><span class="bar-num">509.4 Mbit/s</span></div>
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2">With a VPN enabled, throughput drops sharply because the <strong>CPU</strong> encrypts and authenticates every packet.</li>
          <li class="k-item k-d3">At 1 TCP stream, WireGuard is <span class="hl-wg">~52% faster</span> than IPsec AES-GCM — 773.4 vs. 509.4 Mbit/s.</li>
          <li class="k-item k-d4">RTT stays low in all cases: 0.14 ms baseline, 0.38 ms IPsec, 1.35 ms WireGuard.</li>
        </ul>
      </div>
    `
  },
  // 18 — Results: configuration complexity
  {
    id: 18,
    phase: "PART 2 · CORE LAB",
    protoLabel: "EXP-2 · COMPLEXITY",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Configuration & Operational Complexity",
    subtitle: "WireGuard minimizes misconfiguration surface; IPsec trades simplicity for enterprise flexibility",
    stageMode: "dual_compare",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <table class="space-table k-item k-d1">
        <thead><tr><th>Criterion</th><th>WireGuard</th><th>IPsec · strongSwan</th></tr></thead>
        <tbody>
          <tr><td><strong>Config lines per side</strong></td><td><span class="hl-wg">8 lines</span></td><td><span class="hl-ipsec">33 lines</span></td></tr>
          <tr><td><strong>Running components</strong></td><td><code class="inline">wg0</code> kernel interface · 0 daemons</td><td><code class="inline">charon</code> daemon + kernel XFRM</td></tr>
          <tr><td><strong>Algorithm choice &amp; Concepts</strong></td><td>None · key, endpoint, AllowedIPs</td><td>Yes · SA, SPI, TS, mode, proposal, PSK</td></tr>
          <tr><td><strong>Bring-up &amp; Debugging</strong></td><td>1 command · <code class="inline">wg show</code>, <code class="inline">ip route</code></td><td>Start charon, load, initiate · <code class="inline">swanctl</code>, <code class="inline">ip xfrm</code></td></tr>
        </tbody>
      </table>
    `
  },
  // 19 — Extended setup
  {
    id: 19,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "6-NS NAT & WAN SETUP",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Extended Experiments: NAT, WAN Shaping and Security",
    subtitle: "Extending the 5-ns core with a MASQUERADE NAT router and tc netem/tbf WAN emulation",
    stageMode: "lab_topology",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="space-code k-item k-d1"><span class="cm"># 6-ns NAT router setup in 00_setup.sh --nat</span>
ip netns exec natA iptables -t nat -A POSTROUTING -o nA-out -j <span class="cv">MASQUERADE</span>
<span class="cm"># WAN emulation on inet in 62_exp_wan.sh: 40 ms RTT, 100 Mbit/s</span>
ip netns exec inet tc qdisc replace dev i-a root handle 1: <span class="ck">netem delay 20ms</span>
ip netns exec inet tc qdisc add dev i-a parent 1:1 handle 10: <span class="ck">tbf rate 100mbit burst 32kbit</span></div>
        <ul class="space-bullets">
          <li class="k-item k-d2"><strong>Test VM:</strong> Ubuntu 26.04, Kernel 7.0, 4 vCPU AMD Ryzen 7 7840H, AES-NI enabled.</li>
          <li class="k-item k-d3">Adds <code class="inline">natA</code> with <code class="inline">MASQUERADE</code> for NAT/PAT and <code class="inline">tc netem/tbf</code> on <code class="inline">inet</code> for WAN emulation.</li>
          <li class="k-item k-d4">Evaluates NAT/PAT, PMTUD &amp; MSS clamping, same-cipher CPU, WAN latency/goodput, roaming and DNS leak.</li>
        </ul>
      </div>
    `
  },
  // 20 — EXP-3 NAT/PAT traversal
  {
    id: 20,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-3 · NAT/PAT TRAVERSAL",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "orbit",
    titleMode: "top",
    title: "Results: NAT/PAT Traversal — 6-ns Topology",
    subtitle: "Switch between WireGuard, IPsec ESP NAT-T and IPsec AH at top right · Click capture to zoom",
    stageMode: "exp_nat",
    lineColor: "#00C2FF",
    packetStyle: "wg",
    doomState: "none",
    submodes: [
      { id: "wg", label: "3A · WireGuard", accent: "#00C2FF", rgb: "0, 194, 255" },
      { id: "esp", label: "3B · IPsec ESP NAT-T", accent: "#FFB703", rgb: "255, 183, 3" },
      { id: "ah", label: "3C · IPsec AH", accent: "#FF4D6D", rgb: "255, 77, 109" }
    ],
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="media-strip k-item k-d1">
          <div class="media-cap">Wireshark on natA · IPsec NAT-T UDP 4500 · 1102 B Frame</div>
          <img class="media-img" src="assets/ws_natt.png" data-cap="EXP-3B IPsec NAT-T over UDP 4500 — 1088 B IP / 1102 B Ethernet frame" alt="NAT-T Wireshark" />
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2"><span class="hl-wg">3A · WireGuard:</span> UDP 51820 traverses NAT with +0 B extra — <strong>4/4 pings</strong>, 1.87 ms RTT, 1084 B outer IP.</li>
          <li class="k-item k-d3"><span class="hl-ipsec">3B · IPsec ESP:</span> Auto-enables NAT-T UDP 4500 adding 8 B UDP — <strong>3/3 pings</strong>, 1088 B outer IP.</li>
          <li class="k-item k-d4"><span class="hl-danger">3C · IPsec AH:</span> Fails 100% because NAT rewrites outer source IP covered by AH ICV.</li>
        </ul>
      </div>
    `
  },
  // 21 — EXP-4 Path MTU discovery & TCP MSS clamping
  {
    id: 21,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-4 · PMTUD & MSS CLAMPING",
    accent: "#FF4D6D",
    accentRgb: "255, 77, 109",
    camera: "orbit",
    titleMode: "top",
    title: "Results: Path MTU Discovery and TCP MSS Clamping",
    subtitle: "Toggle Black Hole vs. TCP MSS Clamping at top right · Click capture to zoom",
    stageMode: "exp_mtu",
    lineColor: "#FF4D6D",
    packetStyle: "wg",
    doomState: "none",
    submodes: [
      { id: "blackhole", label: "Drop ICMP · Black Hole", accent: "#FF4D6D", rgb: "255, 77, 109" },
      { id: "clamped", label: "Enable TCP MSS Clamping", accent: "#00D4AA", rgb: "0, 212, 170" }
    ],
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="media-strip k-item k-d1">
          <div class="media-cap">Wireshark on gA-lan · ICMP Type 3 Code 4 · MTU 1420</div>
          <img class="media-img" src="assets/ws_pmtud.png" data-cap="EXP-4A ICMP Type 3 Code 4 Fragmentation Needed advertising Next-Hop MTU 1420" alt="PMTUD Wireshark" />
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2"><strong>PMTUD sweep:</strong> <code class="inline">ping -M do</code> 1500/1448 B fails at MTU <strong>1420</strong> on WireGuard and <strong>1446</strong> on IPsec; 1420 B passes both.</li>
          <li class="k-item k-d3"><span class="hl-danger">MTU black hole:</span> Dropping ICMP leaves 56 B pings passing while TCP SYN MSS 1460 stalls at <strong>0.00 Mbit/s</strong>.</li>
          <li class="k-item k-d4"><span class="hl-safe">TCP MSS clamping:</span> Rewrites TCP SYN MSS 1460 → 1380 and restores throughput to <strong>655.28 Mbit/s</strong>.</li>
        </ul>
      </div>
    `
  },
  // 22 — EXP-5A Same-cipher & multi-stream CPU throughput
  {
    id: 22,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-5A · MULTI-STREAM CPU",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Same-Cipher and Multi-Stream CPU Throughput",
    subtitle: "3 runs × 10 s on 4-vCPU AMD Ryzen 7 7840H VM with AES-NI · Click chart to zoom",
    stageMode: "multistream_4lanes",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2" style="grid-template-columns:1.35fr 0.9fr;">
        <div class="media-strip k-item k-d1">
          <img class="media-img tall" src="assets/chart_02_cpu_p1_p4.png" data-cap="EXP-5A Raw CPU Throughput P=1 & P=4 with ± stdev from throughput_raw.csv" alt="CPU Throughput Chart" />
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2"><span class="hl-wg">Same cipher ChaCha20 · P=1:</span> WireGuard reaches 773 vs. 410 Mbit/s — <strong>1.89× faster</strong> due to a lighter kernel path.</li>
          <li class="k-item k-d3"><span class="hl-ipsec">4 Parallel Streams · P=4:</span> IPsec XFRM with AES-NI scales to <strong>1 259 Mbit/s</strong> while WireGuard stays near 797 Mbit/s.</li>
        </ul>
      </div>
    `
  },
  // 23 — EXP-5B Handshake latency over emulated WAN
  {
    id: 23,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-5B · WAN HANDSHAKE",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Handshake Latency over Emulated WAN",
    subtitle: "netem delay 20ms each way on inet — Base RTT = 41.28 ms, live 1-RTT vs. 2-RTT race below",
    stageMode: "exp_wan_race",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="media-strip k-item k-d1">
          <img class="media-img tall" src="assets/chart_03_handshake.png" data-cap="EXP-5B Control-Plane Handshake Latency from wan_handshake.csv" alt="Handshake Chart" />
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2">Emulated WAN on <code class="inline">inet</code> with <code class="inline">netem delay 20ms</code> each way gives a measured Base RTT of <strong>41.3 ms</strong>.</li>
          <li class="k-item k-d3"><span class="hl-wg">WireGuard</span> finishes Noise IK in <strong>42.5 ± 0.5 ms</strong> using 2 messages = 1-RTT before data flows.</li>
          <li class="k-item k-d4"><span class="hl-ipsec">IPsec IKEv2</span> takes <strong>94.7 ± 0.7 ms</strong> using 4 messages = 2-RTT — WireGuard connects <strong>2.23× faster</strong>.</li>
        </ul>
      </div>
    `
  },
  // 24 — EXP-5C WAN goodput
  {
    id: 24,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-5C · WAN GOODPUT",
    accent: "#FFB703",
    accentRgb: "255, 183, 3",
    camera: "lab",
    titleMode: "top",
    title: "Results: WAN Goodput — 100 Mbit/s, 40 ms RTT",
    subtitle: "0% loss vs. 0.5% loss with ± stdev error bars across 3 runs · Click chart to zoom",
    stageMode: "wan_shaper_loss",
    lineColor: "#FFB703",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2" style="grid-template-columns:1.35fr 0.9fr;">
        <div class="media-strip k-item k-d1">
          <img class="media-img tall" src="assets/chart_04_wan_goodput.png" data-cap="EXP-5C WAN Goodput at 0% and 0.5% packet loss from wan_goodput.csv" alt="WAN Goodput Chart" />
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2"><strong>0% loss:</strong> Both VPNs tie at <strong>88.6 / 88.3 Mbit/s</strong> vs. 93.1 baseline — losing ~4.8–5.1% to header overhead.</li>
          <li class="k-item k-d3"><strong>0.5% loss:</strong> TCP congestion drops all three to <strong>5.7–8.7 Mbit/s</strong>; wide overlapping error bars across 3 runs leave no clear VPN winner.</li>
        </ul>
      </div>
    `
  },
  // 25 — EXP-6 Roaming
  {
    id: 25,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-6 · GATEWAY ROAMING",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "orbit",
    titleMode: "top",
    title: "Results: Gateway Roaming — Changing WAN IP",
    subtitle: "Mid-stream IP change from 203.0.113.1 to 203.0.113.2 at t = 2 s during 40 pings",
    stageMode: "exp_roaming_only",
    lineColor: "#00C2FF",
    packetStyle: "wg",
    doomState: "none",
    durationMs: 11500,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="chart-float k-item k-d1">
          <div class="chart-head">Packets Received out of 40 Pings</div>
          <div class="bar-row"><span class="bar-label">WireGuard</span><div class="bar-track"><div class="bar-fill wg" data-w="97.5"></div></div><span class="bar-num">97.5% · 39/40</span></div>
          <div class="bar-row"><span class="bar-label">IPsec no-MOBIKE</span><div class="bar-track"><div class="bar-fill danger" data-w="25"></div></div><span class="bar-num">25.0% · 10/40</span></div>
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2"><span class="hl-wg">WireGuard:</span> Updates <code class="inline">gwB</code>'s peer endpoint on the next authenticated packet — <strong>39/40 received, 2.5% loss</strong>.</li>
          <li class="k-item k-d3"><span class="hl-danger">IPsec without MOBIKE:</span> Stays bound to old IP <code class="inline">203.0.113.1</code> and drops all remaining traffic — <strong>10/40 received, 75% loss</strong>.</li>
        </ul>
      </div>
    `
  },
  // 26 — EXP-7 Security mechanics & DNS leak
  {
    id: 26,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-7 · SECURITY & DNS LEAK",
    accent: "#FFB703",
    accentRgb: "255, 183, 3",
    camera: "orbit",
    titleMode: "top",
    title: "Results: Security Mechanics and DNS Leak",
    subtitle: "Switch Port Scan vs. DNS Leak at top right · Click Wireshark captures to zoom",
    stageMode: "exp_sec_toggle",
    lineColor: "#FFB703",
    packetStyle: "wg",
    doomState: "confused",
    submodes: [
      { id: "stealth", label: "7A · Port Scan Stealth", accent: "#FFB703", rgb: "255, 183, 3" },
      { id: "dns", label: "7D · Split-Tunnel DNS Leak", accent: "#FF4D6D", rgb: "255, 77, 109" }
    ],
    durationMs: 12500,
    renderCard: (sub) => {
      if (sub === "dns") {
        return `
          <div class="space-cols-2">
            <div class="media-strip k-item k-d1">
              <div class="media-cap"><span class="hl-danger">Split-Tunnel · Leaks vpnlab.hust.test · 3 UDP 53 Packets</span></div>
              <img class="media-img" src="assets/ws_dns_leak.png" data-cap="EXP-7D Split-Tunnel DNS Leak: 3 plaintext UDP 53 queries exposed on inet" alt="DNS Leak Wireshark" />
            </div>
            <div class="media-strip k-item k-d2">
              <div class="media-cap"><span class="hl-safe">Tunnelled DNS · Encrypted WireGuard Only · 0 DNS Leaks</span></div>
              <img class="media-img" src="assets/ws_dns_tunnel.png" data-cap="EXP-7D Tunnelled DNS: only WireGuard Transport Data visible on inet, 0 DNS leaks" alt="Tunnelled DNS Wireshark" />
            </div>
          </div>
        `;
      }
      return `
        <table class="space-table k-item k-d1">
          <thead><tr><th>Test</th><th>WireGuard</th><th>IPsec · strongSwan</th><th>Observation</th></tr></thead>
          <tbody>
            <tr><td><strong>Stealth port scan</strong></td><td><span class="hl-wg">0 replies · UDP 51820</span></td><td><span class="hl-ipsec">2 replies · UDP 500</span></td><td>WireGuard stays silent to scanners</td></tr>
            <tr><td><strong>Live rekey · PFS</strong></td><td>Automatic every 120 s</td><td><code class="inline">swanctl --rekey</code> rotates SPI</td><td>Zero ping loss during live key rotation</td></tr>
            <tr><td><strong>Anti-spoofing ACL</strong></td><td>Blocks <code class="inline">10.99.0.2</code></td><td>Blocks <code class="inline">10.99.0.2</code></td><td>Both AllowedIPs and SPD drop spoofed IPs</td></tr>
            <tr><td><strong>DNS leak · UDP 53</strong></td><td><span class="hl-danger">Split: 3 leaks</span> | <span class="hl-safe">Tunnel: 0</span></td><td>Controlled by route / TS</td><td>Switch to 7D above to view Wireshark captures</td></tr>
          </tbody>
        </table>
      `;
    }
  },
  // 27 — Conclusion
  {
    id: 27,
    phase: "CONCLUSION",
    protoLabel: "SUMMARY",
    accent: "#00D4AA",
    accentRgb: "0, 212, 170",
    camera: "outro",
    titleMode: "top",
    title: "Conclusion",
    subtitle: "Both eliminate plaintext leaks — architectural differences decide the best fit",
    stageMode: "globe_outro",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2">
        <ul class="space-bullets">
          <li class="k-item k-d1">Both WireGuard and IPsec build secure site-to-site tunnels with <strong>0 plaintext leaks</strong> and similar overhead ~56–60 bytes.</li>
          <li class="k-item k-d2">WireGuard passes NAT with 0 extra bytes, connects <strong>2.23× faster via 1-RTT</strong>, stays silent to scans and roams smoothly.</li>
          <li class="k-item k-d3">IPsec ESP handles NAT via UDP 4500 adding 8 B and scales with AES-NI across streams, while AH breaks behind NAT.</li>
          <li class="k-item k-d4">On a real 100 Mbit/s WAN, bandwidth, MTU/MSS clamping and packet loss matter more than raw CPU throughput.</li>
        </ul>
        <div class="space-cols-2" style="grid-template-columns:1fr; gap:14px;">
          <div class="stat-float wg k-item k-d2"><div class="stat-kicker">Choose WireGuard</div><div class="stat-desc">Linux infrastructure, simplicity, fast 1-RTT reconnects and roaming.</div></div>
          <div class="stat-float ipsec k-item k-d3"><div class="stat-kicker">Choose IPsec</div><div class="stat-desc">Multi-vendor enterprise gear, IETF standards, PKI/EAP authentication.</div></div>
        </div>
      </div>
    `
  },
  // 28 — References
  {
    id: 28,
    phase: "REFERENCES",
    protoLabel: "BIBLIOGRAPHY",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "globe",
    titleMode: "top",
    title: "References",
    subtitle: "Core networking textbook, IETF RFCs and protocol documentation",
    stageMode: "globe_intro",
    durationMs: 10000,
    renderCard: () => `
      <ul class="space-bullets" style="max-width:960px;">
        <li class="k-item k-d1">J. F. Kurose, K. W. Ross — <strong>Computer Networking: A Top-Down Approach</strong>, 8th ed., §8.7.</li>
        <li class="k-item k-d2">S. Kent, K. Seo — <strong>Security Architecture for the Internet Protocol</strong>, RFC 4301, 2005.</li>
        <li class="k-item k-d3">S. Kent — <strong>IP Encapsulating Security Payload · ESP</strong>, RFC 4303, 2005 · RFC 7296 IKEv2.</li>
        <li class="k-item k-d4">J. A. Donenfeld — <strong>WireGuard: Next Generation Kernel Network Tunnel</strong>, NDSS 2017.</li>
        <li class="k-item k-d5">strongSwan Documentation — <code class="inline">swanctl.conf</code> · https://docs.strongswan.org</li>
      </ul>
    `
  },
  // 29 — Thank you
  {
    id: 29,
    phase: "Q & A",
    protoLabel: "THANK YOU",
    accent: "#FF9F43",
    accentRgb: "255, 159, 67",
    camera: "globe",
    titleMode: "center",
    title: "Thank You",
    subtitle: "Questions & Answers",
    stageMode: "globe_intro",
    durationMs: 12000,
    renderCard: () => `
      <p class="space-lead k-line k-d1" style="text-align:center;">
        All automation scripts, packet captures, CSV datasets and charts are verified in <code class="inline">vpnlab/</code>.
      </p>
    `
  }
];
