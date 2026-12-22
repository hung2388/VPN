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
  // 11 — WireGuard configuration (original VS Code screenshot from teammate's slide 11)
  {
    id: 11,
    phase: "PART 2 · CORE LAB",
    protoLabel: "WIREGUARD CONFIG",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "WireGuard Configuration on gwA · 7–8 Lines",
    subtitle: "Original VS Code configuration capture — click image to zoom",
    stageMode: "wg_trigger",
    lineColor: "#00C2FF",
    packetStyle: "wg",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <div class="space-cols-2" style="align-items:center;">
        <div class="media-strip k-item k-d1">
          <div class="media-cap">gwA WireGuard Config</div>
          <img class="media-img code-shot" src="assets/code_p11_1.png" data-cap="WireGuard configuration on gwA — minimal declarative peer config" alt="WireGuard Config Code" />
        </div>
        <ul class="space-bullets">
          <li class="k-item k-d2">Load into virtual interface: <code class="inline">ip link add wg0 type wireguard</code> + <code class="inline">wg setconf wg0 gwA.conf</code>.</li>
          <li class="k-item k-d3">Add route: <code class="inline">ip route add 10.2.0.0/24 dev wg0</code>.</li>
          <li class="k-item k-d4"><strong>No connect command:</strong> The first outbound packet automatically triggers the Noise handshake.</li>
        </ul>
      </div>
    `
  },
  // 12 — IPsec configuration (original 2 VS Code screenshots from teammate's slide 12)
  {
    id: 12,
    phase: "PART 2 · CORE LAB",
    protoLabel: "IPSEC CONFIG",
    accent: "#FFB703",
    accentRgb: "255, 183, 3",
    camera: "lab",
    titleMode: "top",
    title: "IPsec Configuration with strongSwan · 32–33 Lines",
    subtitle: "Original swanctl.conf captures — both sides must match algorithms, IDs, mode and selectors",
    stageMode: "ipsec_steps",
    lineColor: "#FFB703",
    packetStyle: "ipsec",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <div class="space-cols-2" style="gap:24px;">
        <div class="media-strip k-item k-d1">
          <img class="media-img code-shot" src="assets/code_p12_1.png" data-cap="strongSwan swanctl.conf — connections, proposals, local/remote IDs" alt="IPsec Config Left" />
        </div>
        <div class="media-strip k-item k-d2">
          <img class="media-img code-shot" src="assets/code_p12_2.png" data-cap="strongSwan swanctl.conf — children tunnel selectors & PSK secrets" alt="IPsec Config Right" />
        </div>
      </div>
      <ul class="space-bullets" style="margin-top:10px;">
        <li class="k-item k-d3">Must choose algorithms, IDs, mode and traffic selectors; <strong>both sides must match exactly</strong>. Extra steps: start <code class="inline">charon</code> → <code class="inline">swanctl --load-all</code> → <code class="inline">swanctl --initiate</code>.</li>
      </ul>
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
  // 14 — Results: before the tunnel (exact 3 Wireshark strips from slide.pdf page 14)
  {
    id: 14,
    phase: "PART 2 · CORE LAB",
    protoLabel: "CAPTURE #1 · INSIDE LAN A",
    accent: "#93C5FD",
    accentRgb: "147, 197, 253",
    camera: "orbit",
    titleMode: "top",
    title: "Results: Before the Tunnel · Inside LAN A",
    subtitle: "Original Wireshark captures inside LAN A — click any capture to zoom",
    stageMode: "before_tunnel_lan",
    lineColor: "#93C5FD",
    packetStyle: "plaintext",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <div class="space-cols-3" style="gap:16px;">
        <div class="media-strip k-item k-d1">
          <div class="media-cap">No VPN</div>
          <img class="media-img ws-strip" src="assets/pdf_p14_1.png" data-cap="Before tunnel (LAN A) — No VPN: plain ICMP 10.1.0.2 ↔ 10.2.0.2" alt="Before Tunnel No VPN" />
        </div>
        <div class="media-strip k-item k-d2">
          <div class="media-cap"><span class="hl-wg">WireGuard</span></div>
          <img class="media-img ws-strip" src="assets/pdf_p14_2.png" data-cap="Before tunnel (LAN A) — WireGuard: identical plain ICMP 10.1.0.2 ↔ 10.2.0.2" alt="Before Tunnel WireGuard" />
        </div>
        <div class="media-strip k-item k-d3">
          <div class="media-cap"><span class="hl-ipsec">IPsec</span></div>
          <img class="media-img ws-strip" src="assets/pdf_p14_3.png" data-cap="Before tunnel (LAN A) — IPsec: identical plain ICMP 10.1.0.2 ↔ 10.2.0.2" alt="Before Tunnel IPsec" />
        </div>
      </div>
      <p class="space-lead k-line k-d4" style="margin-top:10px;">Inside the LAN all 3 cases are identical: plain ICMP between <code class="inline">10.x</code> addresses.</p>
    `
  },
  // 15 — Results: after the tunnel (exact 3 Wireshark strips from slide.pdf page 15)
  {
    id: 15,
    phase: "PART 2 · CORE LAB",
    protoLabel: "CAPTURE #2 · ON INET",
    accent: "#00D4AA",
    accentRgb: "0, 212, 170",
    camera: "orbit",
    titleMode: "top",
    title: "Results: After the Tunnel · On the Internet",
    subtitle: "Original Wireshark captures on inet · Length column = IP packet length + 14-byte Ethernet header",
    stageMode: "after_tunnel_3lanes",
    lineColor: "#00D4AA",
    packetStyle: "sealed",
    doomState: "blocked",
    doomBubble: "0 leaks on WG & IPsec!",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-3" style="gap:16px;">
        <div class="media-strip k-item k-d1">
          <div class="media-cap"><span class="hl-danger">No VPN · Private IPs &amp; Content Exposed</span></div>
          <img class="media-img ws-strip" src="assets/pdf_p15_1.png" data-cap="After tunnel (inet) — No VPN: 10.1.0.2 -> 10.2.0.2 fully exposed" alt="After Tunnel No VPN" />
        </div>
        <div class="media-strip k-item k-d2">
          <div class="media-cap"><span class="hl-wg">WireGuard · 203.0.113.1 ↔ 198.51.100.1</span></div>
          <img class="media-img ws-strip" src="assets/pdf_p15_2.png" data-cap="After tunnel (inet) — WireGuard: Handshake + Transport Data only" alt="After Tunnel WireGuard" />
        </div>
        <div class="media-strip k-item k-d3">
          <div class="media-cap"><span class="hl-ipsec">IPsec · ESP with SPI Only</span></div>
          <img class="media-img ws-strip" src="assets/pdf_p15_3.png" data-cap="After tunnel (inet) — IPsec: ESP with SPI only" alt="After Tunnel IPsec" />
        </div>
      </div>
    `
  },
  // 16 — Results: overhead (exact table + 2 formulas from slide 16)
  {
    id: 16,
    phase: "PART 2 · CORE LAB",
    protoLabel: "EXP-1 · OVERHEAD",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Overhead · IP Packet Length, Bytes",
    subtitle: "Exact byte measurements matching theoretical encapsulation formulas with 0-byte error",
    stageMode: "overhead_compare",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 11500,
    renderCard: () => `
      <table class="space-table compact k-item k-d1">
        <thead><tr><th>Original packet · ICMP</th><th>84</th><th>528</th><th>1024</th><th>Added</th></tr></thead>
        <tbody>
          <tr><td><strong>No VPN</strong></td><td>84</td><td>528</td><td>1024</td><td>0</td></tr>
          <tr><td><strong>WireGuard</strong></td><td><span class="hl-wg">156</span></td><td><span class="hl-wg">588</span></td><td><span class="hl-wg">1084</span></td><td>+60 · +12 padding for small packets</td></tr>
          <tr><td><strong>IPsec ESP · AES-GCM</strong></td><td><span class="hl-ipsec">140</span></td><td><span class="hl-ipsec">584</span></td><td><span class="hl-ipsec">1080</span></td><td>+56</td></tr>
        </tbody>
      </table>
      <ul class="space-bullets compact" style="margin-top:10px;">
        <li class="k-item k-d2"><span class="hl-wg">WireGuard:</span> new IP 20 + UDP 8 + header 16 + Poly1305 tag 16 = <strong>60</strong>; inner packet padded to a multiple of 16 bytes: 84 → 96 adds 12.</li>
        <li class="k-item k-d3"><span class="hl-ipsec">ESP tunnel:</span> new IP 20 + SPI/Seq 8 + IV 8 + trailer 4 + ICV 16 = <strong>56</strong>; no UDP header, padded only to a multiple of 4 bytes.</li>
      </ul>
    `
  },
  // 17 — Results: core single-stream throughput
  {
    id: 17,
    phase: "PART 2 · CORE LAB",
    protoLabel: "CORE THROUGHPUT · P = 1",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Throughput · iperf3 TCP, Average of 3 Runs × 10 s",
    subtitle: "Consistent dataset on our 4-vCPU AMD Ryzen 7 7840H VM with AES-NI",
    stageMode: "speed_3lanes",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 11500,
    renderCard: () => `
      <div class="space-cols-2">
        <div class="chart-float k-item k-d1">
          <div class="chart-head">1 TCP Stream · Mbit/s</div>
          <div class="bar-row"><span class="bar-label">No VPN</span><div class="bar-track"><div class="bar-fill base" data-w="100"></div></div><span class="bar-num">11 354 Mbit/s</span></div>
          <div class="bar-row"><span class="bar-label">WireGuard</span><div class="bar-track"><div class="bar-fill wg" data-w="42"></div></div><span class="bar-num">773 Mbit/s</span></div>
          <div class="bar-row"><span class="bar-label">IPsec AES-GCM</span><div class="bar-track"><div class="bar-fill ipsec" data-w="28"></div></div><span class="bar-num">509 Mbit/s</span></div>
        </div>
        <ul class="space-bullets compact">
          <li class="k-item k-d2">With a VPN, throughput drops sharply: the <strong>CPU</strong> must encrypt and decrypt every packet — the bottleneck in a VM.</li>
          <li class="k-item k-d3">At 1 stream, WireGuard is <span class="hl-wg">~52% faster</span> than IPsec AES-GCM: 773 vs. 509 Mbit/s.</li>
          <li class="k-item k-d4">RTT stays low in all 3 cases: 0.14 ms No VPN, 0.38 ms IPsec, 1.35 ms WireGuard.</li>
        </ul>
      </div>
    `
  },
  // 18 — Results: configuration complexity (EXACT 6-row table + 2 bullets from slide 18!)
  {
    id: 18,
    phase: "PART 2 · CORE LAB",
    protoLabel: "EXP-2 · COMPLEXITY",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Configuration Complexity",
    subtitle: "Exact comparison of operational footprint between WireGuard and strongSwan IPsec",
    stageMode: "dual_compare",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 11500,
    renderCard: () => `
      <table class="space-table compact k-item k-d1">
        <thead><tr><th></th><th>WireGuard</th><th>IPsec · strongSwan</th></tr></thead>
        <tbody>
          <tr><td><strong>Config lines per side</strong></td><td><span class="hl-wg">8</span></td><td><span class="hl-ipsec">33</span></td></tr>
          <tr><td><strong>Running components</strong></td><td><code class="inline">wg0</code> interface · kernel</td><td><code class="inline">charon</code> + kernel XFRM</td></tr>
          <tr><td><strong>Algorithm choice</strong></td><td>None</td><td>Yes · for IKE and ESP</td></tr>
          <tr><td><strong>Concepts to learn</strong></td><td>key, endpoint, AllowedIPs</td><td>SA, SPI, TS, mode, proposal, PSK</td></tr>
          <tr><td><strong>Bringing the tunnel up</strong></td><td>1–3 commands</td><td>start charon, load, initiate</td></tr>
          <tr><td><strong>Debugging</strong></td><td><code class="inline">wg show</code></td><td>charon log, <code class="inline">ip xfrm</code></td></tr>
        </tbody>
      </table>
      <ul class="space-bullets compact" style="margin-top:8px;">
        <li class="k-item k-d2"><strong>WireGuard:</strong> few options ⇒ hard to misconfigure. <strong>IPsec:</strong> more flexible, but both sides must agree on many settings.</li>
      </ul>
    `
  },
  // 19 — Extended setup (EXACT code screenshot + 3 bullets from slide 19!)
  {
    id: 19,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "6-NS NAT & WAN SETUP",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Extended Experiments: NAT, WAN Shaping and Security",
    subtitle: "6-ns NAT router setup and tc netem/tbf WAN emulation on inet",
    stageMode: "lab_topology",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 11000,
    renderCard: () => `
      <div class="space-cols-2" style="align-items:center;">
        <div class="media-strip k-item k-d1">
          <img class="media-img code-shot" src="assets/code_ext_setup.png" data-cap="NAT MASQUERADE and tc netem/tbf setup commands from 00_setup.sh and 62_exp_wan.sh" alt="Extended Setup Code" />
        </div>
        <ul class="space-bullets compact">
          <li class="k-item k-d2"><strong>Test VM:</strong> Ubuntu 26.04, Kernel 7.0, 4 vCPU AMD Ryzen 7 7840H, AES-NI enabled.</li>
          <li class="k-item k-d3">Adds <code class="inline">natA</code> with <code class="inline">MASQUERADE</code> for NAT traversal and <code class="inline">tc netem / tbf</code> on <code class="inline">inet</code> for WAN emulation.</li>
          <li class="k-item k-d4">Evaluates NAT/PAT, PMTUD &amp; MSS clamping, same-cipher CPU, WAN latency/goodput, roaming and DNS leak.</li>
        </ul>
      </div>
    `
  },
  // 20 — EXP-3 NAT/PAT traversal (EXACT table + Wireshark image + 3 bullets from slide 20!)
  {
    id: 20,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-3 · NAT/PAT TRAVERSAL",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "orbit",
    titleMode: "top",
    title: "Results: NAT/PAT Traversal — 6-ns Topology",
    subtitle: "Switch WireGuard / IPsec ESP NAT-T / IPsec AH at top right · Click capture to zoom",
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
      <div class="space-cols-2" style="gap:24px;">
        <div>
          <table class="space-table compact k-item k-d1">
            <thead><tr><th>Scenario</th><th>Transport</th><th>Ping</th><th>Outer IP</th><th>Added</th></tr></thead>
            <tbody>
              <tr><td><strong>WireGuard</strong></td><td>UDP 51820</td><td><span class="hl-safe">Pass 4/4</span></td><td>1084 B</td><td>+60 B</td></tr>
              <tr><td><strong>IPsec ESP</strong></td><td>UDP 4500</td><td><span class="hl-safe">Pass 3/3</span></td><td>1088 B</td><td>+64 B</td></tr>
              <tr><td><strong>IPsec AH</strong></td><td>IP proto 51</td><td><span class="hl-danger">Fail</span></td><td>—</td><td>—</td></tr>
            </tbody>
          </table>
          <div class="media-strip k-item k-d2" style="margin-top:8px;">
            <div class="media-cap">Wireshark on natA · IPsec NAT-T UDP 4500 · 1102 B frame</div>
            <img class="media-img ws-strip" src="assets/ws_crop_natt.png" data-cap="EXP-3B Wireshark: IPsec NAT-T over UDP 4500, 1102 B Ethernet frame" alt="NAT-T Wireshark" />
          </div>
        </div>
        <ul class="space-bullets compact">
          <li class="k-item k-d2"><span class="hl-wg">WireGuard</span> runs over UDP 51820 so it traverses NAT directly with zero extra bytes; <code class="inline">gwB</code> learns <code class="inline">203.0.113.1:51820</code>, RTT 1.87 ms.</li>
          <li class="k-item k-d3"><span class="hl-ipsec">IPsec ESP</span> detects NAT and switches to NAT-T over UDP 4500, adding <strong>8 bytes</strong> of UDP header: 1080 → 1088 B.</li>
          <li class="k-item k-d4"><span class="hl-danger">IPsec AH</span> fails completely: NAT rewrites the outer IP header covered by the AH integrity check.</li>
        </ul>
      </div>
    `
  },
  // 21 — EXP-4 Path MTU discovery & TCP MSS clamping (EXACT table + Wireshark image + 3 bullets from slide 21!)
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
      <div class="space-cols-2" style="gap:24px;">
        <div>
          <table class="space-table compact k-item k-d1">
            <thead><tr><th>Inner IP · ping -M do</th><th>No VPN</th><th>WireGuard</th><th>IPsec</th></tr></thead>
            <tbody>
              <tr><td><strong>1500 B</strong></td><td><span class="hl-safe">Pass</span></td><td><span class="hl-danger">Fail · 1420</span></td><td><span class="hl-danger">Fail · 1446</span></td></tr>
              <tr><td><strong>1448 B</strong></td><td><span class="hl-safe">Pass</span></td><td><span class="hl-danger">Fail · 1420</span></td><td><span class="hl-danger">Fail · 1446</span></td></tr>
              <tr><td><strong>1420 B</strong></td><td><span class="hl-safe">Pass</span></td><td><span class="hl-safe">Pass</span></td><td><span class="hl-safe">Pass</span></td></tr>
            </tbody>
          </table>
          <div class="media-strip k-item k-d2" style="margin-top:8px;">
            <div class="media-cap">Wireshark on gA-lan · ICMP Type 3 Code 4 — Fragmentation needed</div>
            <img class="media-img ws-strip" src="assets/ws_crop_pmtud.png" data-cap="EXP-4A Wireshark: ICMP Type 3 Code 4 Fragmentation needed (Next-Hop MTU 1420)" alt="PMTUD Wireshark" />
          </div>
        </div>
        <ul class="space-bullets compact">
          <li class="k-item k-d2"><strong>PMTUD sweep:</strong> WireGuard advertises Next-Hop MTU = 1420 via ICMP Type 3 Code 4; IPsec advertises 1446.</li>
          <li class="k-item k-d3"><span class="hl-danger">MTU black hole:</span> blocking ICMP Frag-Needed leaves small pings passing while TCP stalls at <strong>0.00 Mbit/s</strong>.</li>
          <li class="k-item k-d4"><span class="hl-safe">TCP MSS clamping</span> rewrites TCP SYN MSS from 1460 to 1380 and restores throughput to <strong>655.3 Mbit/s</strong>.</li>
        </ul>
      </div>
    `
  },
  // 22 — EXP-5A Same-cipher & multi-stream CPU (EXACT 2 PDF charts + 3 bullets from slide 22!)
  {
    id: 22,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-5A · MULTI-STREAM CPU",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Same-Cipher and Multi-Stream CPU Throughput",
    subtitle: "Exact bar charts from slide 22 · Click either chart to zoom",
    stageMode: "multistream_4lanes",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2" style="gap:20px;">
        <div class="space-cols-2" style="gap:12px;">
          <div class="media-strip k-item k-d1">
            <img class="media-img pdf-chart" src="assets/ch_cpu_p1.png" data-cap="EXP-5A Raw CPU Throughput — 1 TCP Stream (Mbit/s)" alt="CPU 1 Stream Chart" />
          </div>
          <div class="media-strip k-item k-d2">
            <img class="media-img pdf-chart" src="assets/ch_cpu_p4.png" data-cap="EXP-5A Raw CPU Throughput — 4 Parallel TCP Streams (Mbit/s)" alt="CPU 4 Streams Chart" />
          </div>
        </div>
        <ul class="space-bullets compact">
          <li class="k-item k-d2">Measured on our 4-vCPU AES-NI VM to isolate cipher choice and thread scaling across 3 runs × 10 s.</li>
          <li class="k-item k-d3"><span class="hl-wg">Same cipher ChaCha20 at 1 stream:</span> WireGuard reaches 773 vs. 410 Mbit/s — <strong>1.89× faster</strong> due to a lighter kernel path.</li>
          <li class="k-item k-d4"><span class="hl-ipsec">4 parallel streams:</span> IPsec XFRM with AES-NI scales to <strong>1 259 Mbit/s</strong>, while WireGuard stays near 797 Mbit/s.</li>
        </ul>
      </div>
    `
  },
  // 23 — EXP-5B Handshake latency (EXACT PDF chart + 3 bullets from slide 23!)
  {
    id: 23,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-5B · WAN HANDSHAKE",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "lab",
    titleMode: "top",
    title: "Results: Handshake Latency over Emulated WAN",
    subtitle: "Exact chart from slide 23 + live 1-RTT vs. 2-RTT handshake race below",
    stageMode: "exp_wan_race",
    lineColor: "#00C2FF",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2" style="align-items:center;">
        <div class="media-strip k-item k-d1">
          <img class="media-img pdf-chart" src="assets/ch_handshake.png" data-cap="EXP-5B Control-Plane Handshake Latency over 41.3 ms Base RTT WAN" alt="Handshake Chart" />
        </div>
        <ul class="space-bullets compact">
          <li class="k-item k-d2">Emulated WAN on <code class="inline">inet</code> with <code class="inline">netem delay 20ms</code> each way gives a measured Base RTT of <strong>41.3 ms</strong>.</li>
          <li class="k-item k-d3"><span class="hl-wg">WireGuard</span> finishes Noise IK in <strong>42.5 ± 0.5 ms</strong> using 2 messages = 1-RTT before data flows.</li>
          <li class="k-item k-d4"><span class="hl-ipsec">IPsec IKEv2</span> takes <strong>94.7 ± 0.7 ms</strong> using 4 messages = 2-RTT — WireGuard connects <strong>2.23× faster</strong>.</li>
        </ul>
      </div>
    `
  },
  // 24 — EXP-5C WAN goodput (EXACT 2 PDF charts + 2-row table + 2 bullets from slide 24!)
  {
    id: 24,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-5C · WAN GOODPUT",
    accent: "#FFB703",
    accentRgb: "255, 183, 3",
    camera: "lab",
    titleMode: "top",
    title: "Results: WAN Goodput — 100 Mbit/s, 40 ms RTT",
    subtitle: "Exact 0% & 0.5% loss charts + mean ± stdev table from slide 24",
    stageMode: "wan_shaper_loss",
    lineColor: "#FFB703",
    packetStyle: "dual",
    doomState: "none",
    durationMs: 12000,
    renderCard: () => `
      <div class="space-cols-2" style="gap:20px;">
        <div class="space-cols-2" style="gap:12px;">
          <div class="media-strip k-item k-d1">
            <img class="media-img pdf-chart" src="assets/ch_wan_0loss.png" data-cap="EXP-5C WAN Goodput — 0% packet loss (100 Mbit/s, 40 ms RTT)" alt="WAN 0% Loss Chart" />
          </div>
          <div class="media-strip k-item k-d2">
            <img class="media-img pdf-chart" src="assets/ch_wan_05loss.png" data-cap="EXP-5C WAN Goodput — 0.5% packet loss (TCP congestion backoff)" alt="WAN 0.5% Loss Chart" />
          </div>
        </div>
        <div>
          <table class="space-table compact k-item k-d2">
            <thead><tr><th>Condition</th><th>No VPN</th><th>WireGuard</th><th>IPsec</th><th>Takeaway</th></tr></thead>
            <tbody>
              <tr><td><strong>0% · 3 runs</strong></td><td>93.1 ± 0.1</td><td>88.3 ± 1.0</td><td>88.6 ± 1.1</td><td>VPNs equal, −4.8 to 5.1%</td></tr>
              <tr><td><strong>0.5% · 3 runs</strong></td><td>8.7 ± 3.4</td><td>6.8 ± 1.7</td><td>5.7 ± 1.4</td><td>Overlapping variance</td></tr>
            </tbody>
          </table>
          <ul class="space-bullets compact" style="margin-top:6px;">
            <li class="k-item k-d3">Clean link: bandwidth — not CPU — is the bottleneck. At 0.5% loss, TCP pulls all 3 down with high variance across 3 runs, leaving no clear VPN winner.</li>
          </ul>
        </div>
      </div>
    `
  },
  // 25 — EXP-6 Roaming (EXACT PDF chart + 3 bullets from slide 25!)
  {
    id: 25,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-6 · GATEWAY ROAMING",
    accent: "#00C2FF",
    accentRgb: "0, 194, 255",
    camera: "orbit",
    titleMode: "top",
    title: "Results: Gateway Roaming — Changing WAN IP",
    subtitle: "Exact chart from slide 25 + live roaming animation below",
    stageMode: "exp_roaming_only",
    lineColor: "#00C2FF",
    packetStyle: "wg",
    doomState: "none",
    durationMs: 11500,
    renderCard: () => `
      <div class="space-cols-2" style="align-items:center;">
        <div class="media-strip k-item k-d1">
          <img class="media-img pdf-chart" src="assets/ch_roaming.png" data-cap="EXP-6 Gateway Roaming — % packets received out of 40 pings" alt="Roaming Chart" />
        </div>
        <ul class="space-bullets compact">
          <li class="k-item k-d2"><strong>Mid-stream IP change:</strong> <code class="inline">gwA</code> switches from <code class="inline">203.0.113.1</code> to <code class="inline">203.0.113.2</code> at t = 2 s during 40 pings.</li>
          <li class="k-item k-d3"><span class="hl-wg">WireGuard</span> updates <code class="inline">gwB</code>'s peer endpoint on the next authenticated packet: <strong>39/40 received, 2.5% loss</strong>.</li>
          <li class="k-item k-d4"><span class="hl-danger">IPsec without MOBIKE</span> stays bound to the old IP and drops all remaining traffic: <strong>10/40 received, 75% loss</strong>.</li>
        </ul>
      </div>
    `
  },
  // 26 — EXP-7 Security mechanics & DNS leak (EXACT 4-row table + BOTH Wireshark images + bullet shown simultaneously like slide 26!)
  {
    id: 26,
    phase: "PART 3 · EXTENDED EXPERIMENTS",
    protoLabel: "EXP-7 · SECURITY & DNS LEAK",
    accent: "#FFB703",
    accentRgb: "255, 183, 3",
    camera: "orbit",
    titleMode: "top",
    title: "Results: Security Mechanics and DNS Leak",
    subtitle: "Exact 4-test table + Split-Tunnel vs. Tunnelled DNS Wireshark captures from slide 26",
    stageMode: "exp_sec_toggle",
    lineColor: "#FFB703",
    packetStyle: "wg",
    doomState: "confused",
    submodes: [
      { id: "stealth", label: "7A · Port Scan Animation", accent: "#FFB703", rgb: "255, 183, 3" },
      { id: "dns", label: "7D · DNS Leak Animation", accent: "#FF4D6D", rgb: "255, 77, 109" }
    ],
    durationMs: 12500,
    renderCard: () => `
      <table class="space-table compact k-item k-d1">
        <thead><tr><th>Test</th><th>WireGuard</th><th>IPsec · strongSwan</th><th>Observation</th></tr></thead>
        <tbody>
          <tr><td><strong>Stealth port scan</strong></td><td><span class="hl-wg">0 replies · UDP 51820</span></td><td><span class="hl-ipsec">2 replies · UDP 500</span></td><td>WireGuard stays silent to scanners</td></tr>
          <tr><td><strong>Live rekey · PFS</strong></td><td>Automatic every 120 s</td><td><code class="inline">swanctl --rekey</code> rotates SPI</td><td>Zero ping loss during live key rotation</td></tr>
          <tr><td><strong>Anti-spoofing ACL</strong></td><td>Blocks <code class="inline">10.99.0.2</code></td><td>Blocks <code class="inline">10.99.0.2</code></td><td>Both AllowedIPs and SPD drop spoofed IPs</td></tr>
          <tr><td><strong>DNS leak · UDP 53</strong></td><td><span class="hl-danger">Split: 3 leaks</span> | <span class="hl-safe">Tunnel: 0</span></td><td>Controlled by route / TS</td><td>Routing DNS via tunnel prevents domain leaks</td></tr>
        </tbody>
      </table>
      <div class="space-cols-2" style="gap:18px; margin-top:8px;">
        <div class="media-strip k-item k-d2">
          <div class="media-cap"><span class="hl-danger">Split-tunnel DNS — leaks vpnlab.hust.test on inet</span></div>
          <img class="media-img ws-strip" src="assets/ws_crop_dns_leak.png" data-cap="EXP-7D Split-Tunnel DNS Leak: 3 plaintext UDP 53 queries exposed on inet" alt="DNS Leak Wireshark" />
        </div>
        <div class="media-strip k-item k-d3">
          <div class="media-cap"><span class="hl-safe">Tunnelled DNS — only WireGuard packets on inet, 0 DNS leaks</span></div>
          <img class="media-img ws-strip" src="assets/ws_crop_dns_tunnel.png" data-cap="EXP-7D Tunnelled DNS: encrypted WireGuard only, 0 DNS leaks" alt="Tunnelled DNS Wireshark" />
        </div>
      </div>
    `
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
