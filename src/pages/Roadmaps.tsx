import { useState, useCallback } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, RotateCcw, Search, ExternalLink } from 'lucide-react';

// ── Types ────────────────────────────────────────────────────────────────────
type NodeState = 'foundation' | 'advanced';
type Territory = 'RECON' | 'WEB_EXPLOITATION' | 'BINARY_EXPLOITATION' | 'FORENSICS' | 'BLUE_TEAM';

interface MapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  state: NodeState;
  territory: Territory;
  resources: { title: string; type: 'article' | 'tool' | 'course' | 'practice'; url?: string }[];
  desc: string;
  wikiUrl?: string;
}

interface MapEdge {
  from: string;
  to: string;
}

// ── Territory definitions ──────────────────────────────────────────────────
const TERRITORIES: Record<Territory, { label: string; x: number; y: number; w: number; h: number }> = {
  RECON: { label: 'RECON', x: 30, y: 30, w: 350, h: 310 },
  WEB_EXPLOITATION: { label: 'WEB EXPLOITATION', x: 410, y: 30, w: 390, h: 360 },
  BINARY_EXPLOITATION: { label: 'BINARY / RE', x: 820, y: 30, w: 350, h: 310 },
  FORENSICS: { label: 'FORENSICS', x: 30, y: 360, w: 350, h: 290 },
  BLUE_TEAM: { label: 'BLUE TEAM / DEFENSE', x: 410, y: 410, w: 760, h: 240 },
};

// ── Organic Orbit Nodes Layout ──────────────────────────────────────────────
const NODES: MapNode[] = [
  // ── RECON (Center at x: 200, y: 180) ──
  {
    id: 'networking-fundamentals',
    label: 'Networking\nFundamentals',
    x: 80, y: 90,
    state: 'foundation',
    territory: 'RECON',
    desc: 'Core understanding of network topologies, IP addressing, DNS systems, routing protocols, and the OSI model.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Computer_network',
    resources: [
      { title: 'Professor Messer Network+ Course', type: 'course', url: 'https://www.professormesser.com/' },
      { title: 'Cisco Packet Tracer', type: 'tool', url: 'https://www.netacad.com/courses/packet-tracer' },
      { title: 'NetworkChuck YouTube Series', type: 'article', url: 'https://www.youtube.com/c/NetworkChuck' }
    ]
  },
  {
    id: 'linux-cli',
    label: 'Linux CLI',
    x: 320, y: 90,
    state: 'foundation',
    territory: 'RECON',
    desc: 'Mastery of bash scripting, file permissions, security settings, directory navigation, and system logs audit.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Command-line_interface',
    resources: [
      { title: 'OverTheWire: Bandit Wargame', type: 'practice', url: 'https://overthewire.org/wargames/bandit/' },
      { title: 'The Linux Command Line Guide', type: 'article', url: 'https://linuxcommand.org/' }
    ]
  },
  {
    id: 'passive-osint',
    label: 'Passive OSINT',
    x: 90, y: 260,
    state: 'advanced',
    territory: 'RECON',
    desc: 'Gathering public target intelligence safely using certificate transparency logs, WHOIS databases, and Shodan without direct interaction.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Open-source_intelligence',
    resources: [
      { title: 'OSINT Framework Directory', type: 'tool', url: 'https://osintframework.com/' },
      { title: 'Intel Techniques Search Guides', type: 'article', url: 'https://inteltechniques.com/' }
    ]
  },
  {
    id: 'active-recon',
    label: 'Active Recon\n(Nmap)',
    x: 310, y: 260,
    state: 'foundation',
    territory: 'RECON',
    desc: 'Actively mapping host parameters, open port sockets, and service banner configurations using Nmap.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Port_scanner',
    resources: [
      { title: 'Nmap Port Scanning Reference', type: 'article', url: 'https://nmap.org/book/man.html' },
      { title: 'TryHackMe: Nmap Room', type: 'practice', url: 'https://tryhackme.com/module/nmap' }
    ]
  },
  {
    id: 'directory-busting',
    label: 'Directory Busting',
    x: 200, y: 70,
    state: 'advanced',
    territory: 'RECON',
    desc: 'Brute-forcing hidden directories, server paths, and administrative files using tools like Gobuster and Dirsearch.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Directory_traversal',
    resources: [
      { title: 'Gobuster Directory Scanner', type: 'tool', url: 'https://github.com/OJ/gobuster' },
      { title: 'SecLists Wordlist Collection', type: 'tool', url: 'https://github.com/danielmiessler/SecLists' }
    ]
  },
  {
    id: 'vulnerability-scanning',
    label: 'Vulnerability\nScanning',
    x: 200, y: 310,
    state: 'advanced',
    territory: 'RECON',
    desc: 'Configuring automated vulnerability scanner services like Nessus or Nuclei to map known software bugs.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Vulnerability_scanner',
    resources: [
      { title: 'Tenable Nessus Essentials Edition', type: 'tool', url: 'https://www.tenable.com/products/nessus/nessus-essentials' },
      { title: 'ProjectDiscovery Nuclei Templates', type: 'tool', url: 'https://github.com/projectdiscovery/nuclei' }
    ]
  },

  // ── WEB EXPLOITATION (Center at x: 600, y: 210) ──
  {
    id: 'http-basics',
    label: 'HTTP & Proxy Basics',
    x: 440, y: 100,
    state: 'foundation',
    territory: 'WEB_EXPLOITATION',
    desc: 'Understanding headers, cookies, HTTP methods, server response codes, and setting up intercepting proxies like Burp Suite.',
    wikiUrl: 'https://en.wikipedia.org/wiki/HTTP',
    resources: [
      { title: 'MDN Web Docs: HTTP Protocol', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP' },
      { title: 'Burp Suite Community Edition', type: 'tool', url: 'https://portswigger.net/burp/communitydownload' }
    ]
  },
  {
    id: 'sqli',
    label: 'SQL Injection',
    x: 530, y: 70,
    state: 'foundation',
    territory: 'WEB_EXPLOITATION',
    desc: 'Injecting custom SQL strings to bypass login prompts, retrieve hidden tables, or dump database configurations.',
    wikiUrl: 'https://en.wikipedia.org/wiki/SQL_injection',
    resources: [
      { title: 'PortSwigger SQL Injection Academy', type: 'practice', url: 'https://portswigger.net/web-security/sql-injection' },
      { title: 'sqlmap Automated SQLi Tool', type: 'tool', url: 'https://github.com/sqlmapproject/sqlmap' }
    ]
  },
  {
    id: 'xss',
    label: 'Cross-Site Scripting',
    x: 670, y: 70,
    state: 'foundation',
    territory: 'WEB_EXPLOITATION',
    desc: 'Injecting JavaScript payloads that execute in target browser sessions, compromising session tokens and cookies.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Cross-site_scripting',
    resources: [
      { title: 'PortSwigger XSS Learning Paths', type: 'practice', url: 'https://portswigger.net/web-security/cross-site-scripting' }
    ]
  },
  {
    id: 'csrf-idor',
    label: 'CSRF & IDOR',
    x: 760, y: 100,
    state: 'advanced',
    territory: 'WEB_EXPLOITATION',
    desc: 'Leveraging session verification structures to force actions or access restricted database records via IDOR manipulation.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Insecure_direct_object_reference',
    resources: [
      { title: 'PortSwigger IDOR Vulnerabilities', type: 'practice', url: 'https://portswigger.net/web-security/access-control/idor' }
    ]
  },
  {
    id: 'command-injection',
    label: 'Command Injection',
    x: 440, y: 290,
    state: 'advanced',
    territory: 'WEB_EXPLOITATION',
    desc: 'Command injection allows an attacker to execute arbitrary system commands on the hosting operating system.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Code_injection#OS_command_injection',
    resources: [
      { title: 'OWASP Command Injection Guide', type: 'article', url: 'https://owasp.org/www-community/attacks/Command_Injection' }
    ]
  },
  {
    id: 'file-upload',
    label: 'File Upload Bugs',
    x: 760, y: 290,
    state: 'advanced',
    territory: 'WEB_EXPLOITATION',
    desc: 'Bypassing file extension filters or content-type checks to upload dynamic shell files and execute code.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Arbitrary_file_write',
    resources: [
      { title: 'PortSwigger File Upload Academy', type: 'practice', url: 'https://portswigger.net/web-security/file-upload' }
    ]
  },
  {
    id: 'ssrf',
    label: 'SSRF',
    x: 530, y: 350,
    state: 'advanced',
    territory: 'WEB_EXPLOITATION',
    desc: 'Forcing the vulnerable server application to trigger requests to internal, firewalled loopback networks.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Server-side_request_forgery',
    resources: [
      { title: 'PortSwigger SSRF Academy', type: 'practice', url: 'https://portswigger.net/web-security/ssrf' }
    ]
  },
  {
    id: 'xxe',
    label: 'XXE Injection',
    x: 670, y: 350,
    state: 'advanced',
    territory: 'WEB_EXPLOITATION',
    desc: 'Exploiting poorly configured XML parsers to resolve external entities, reading local system configuration files.',
    wikiUrl: 'https://en.wikipedia.org/wiki/XML_external_entity_attack',
    resources: [
      { title: 'PortSwigger XXE Learning Path', type: 'practice', url: 'https://portswigger.net/web-security/xxe' }
    ]
  },
  {
    id: 'jwt-manipulation',
    label: 'JWT Manipulation',
    x: 600, y: 290,
    state: 'advanced',
    territory: 'WEB_EXPLOITATION',
    desc: 'Modifying cookie payloads or signatures to elevate privilege levels or bypass token authentication constraints.',
    wikiUrl: 'https://en.wikipedia.org/wiki/JSON_Web_Token',
    resources: [
      { title: 'PortSwigger JWT Vulnerabilities', type: 'practice', url: 'https://portswigger.net/web-security/jwt' },
      { title: 'jwt.io Debugger Console', type: 'tool', url: 'https://jwt.io/' }
    ]
  },

  // ── BINARY EXPLOITATION & RE (Center at x: 980, y: 170) ──
  {
    id: 'asm-basics',
    label: 'x86 Assembly',
    x: 850, y: 110,
    state: 'foundation',
    territory: 'BINARY_EXPLOITATION',
    desc: 'Learning assembly registers, memory access instructions, function call frames, and CPU execution loops.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Assembly_language',
    resources: [
      { title: 'Assembly Programming Guide', type: 'article', url: 'https://www.cs.virginia.edu/~evans/cs216/guides/x86.html' }
    ]
  },
  {
    id: 'gdb-debugging',
    label: 'GDB Debugging',
    x: 980, y: 70,
    state: 'foundation',
    territory: 'BINARY_EXPLOITATION',
    desc: 'Stepping through binary code flow, setting watchpoints, and inspecting execution register states using GDB and pwndbg.',
    wikiUrl: 'https://en.wikipedia.org/wiki/GNU_Debugger',
    resources: [
      { title: 'pwndbg GDB Extension', type: 'tool', url: 'https://github.com/pwndbg/pwndbg' }
    ]
  },
  {
    id: 'buffer-overflow',
    label: 'Buffer Overflow',
    x: 1110, y: 110,
    state: 'advanced',
    territory: 'BINARY_EXPLOITATION',
    desc: 'Corrupting local variables, overwriting stack return addresses, and hijacking the instruction pointer to run shellcode.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Buffer_overflow',
    resources: [
      { title: 'LiveOverflow Binary Hacking', type: 'course', url: 'https://liveoverflow.com/' },
      { title: 'exploit.education: Protostar', type: 'practice', url: 'https://exploit.education/protostar/' }
    ]
  },
  {
    id: 'reverse-eng',
    label: 'Reverse Engineering',
    x: 850, y: 250,
    state: 'advanced',
    territory: 'BINARY_EXPLOITATION',
    desc: 'Translating compiled machine binary binaries back to high-level representations using decompilers like Ghidra or IDA Pro.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Ghidra',
    resources: [
      { title: 'NSA Ghidra Tool Suite', type: 'tool', url: 'https://ghidra-sre.org/' },
      { title: 'Radare2 Analysis Tool', type: 'tool', url: 'https://github.com/radareorg/radare2' }
    ]
  },
  {
    id: 'format-string',
    label: 'Format String Bugs',
    x: 980, y: 290,
    state: 'advanced',
    territory: 'BINARY_EXPLOITATION',
    desc: 'Exploiting unsanitized format string parameters to read/write random stack values and bypass security controls.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Uncontrolled_format_string',
    resources: [
      { title: 'OWASP Format String Vulnerability', type: 'article', url: 'https://owasp.org/www-community/attacks/Format_string_attack' }
    ]
  },
  {
    id: 'rop-chains',
    label: 'ROP Chains',
    x: 1110, y: 250,
    state: 'advanced',
    territory: 'BINARY_EXPLOITATION',
    desc: 'Chaining small instruction fragments (gadgets) already present in system library code to run custom programs.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Return-oriented_programming',
    resources: [
      { title: 'ROPgadget Tool', type: 'tool', url: 'https://github.com/JonathanSalwan/ROPgadget' }
    ]
  },

  // ── FORENSICS (Center at x: 200, y: 490) ──
  {
    id: 'file-analysis',
    label: 'File Signature Analysis',
    x: 80, y: 420,
    state: 'foundation',
    territory: 'FORENSICS',
    desc: 'Auditing target files using hexadecimal editors and parsing magic headers/byte formats.',
    wikiUrl: 'https://en.wikipedia.org/wiki/List_of_file_signatures',
    resources: [
      { title: 'CyberChef Web Tool', type: 'tool', url: 'https://cyberchef.io' },
      { title: 'ImHex Editor', type: 'tool', url: 'https://github.com/WerWolv/ImHex' }
    ]
  },
  {
    id: 'steganography',
    label: 'Steganography',
    x: 320, y: 420,
    state: 'foundation',
    territory: 'FORENSICS',
    desc: 'Hiding secret messages inside cover images, audio spectrograms, and file structure fields.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Steganography',
    resources: [
      { title: 'Stegsolve Image Parser', type: 'tool', url: 'http://www.caesum.com/toolos/stegsolve.jar' },
      { title: 'AperiSolve Online Forensics', type: 'tool', url: 'https://www.aperisolve.com/' }
    ]
  },
  {
    id: 'network-forensics',
    label: 'Network Forensics',
    x: 80, y: 560,
    state: 'advanced',
    territory: 'FORENSICS',
    desc: 'Capturing, reconstructing, and auditing packet capture logs to map cyberattacks in transit.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Network_forensics',
    resources: [
      { title: 'Wireshark Network Analyzer', type: 'tool', url: 'https://www.wireshark.org/' },
      { title: 'PicoCTF Forensic Labs', type: 'practice', url: 'https://picoctf.org/' }
    ]
  },
  {
    id: 'memory-forensics',
    label: 'Memory Forensics',
    x: 320, y: 560,
    state: 'advanced',
    territory: 'FORENSICS',
    desc: 'Extracting running threads, network sockets, passwords, and file objects from system RAM memory dumps.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Memory_forensics',
    resources: [
      { title: 'Volatility Framework', type: 'tool', url: 'https://www.volatilityfoundation.org/' }
    ]
  },
  {
    id: 'disk-forensics',
    label: 'Disk Image Forensics',
    x: 200, y: 610,
    state: 'advanced',
    territory: 'FORENSICS',
    desc: 'Mounting disk image configurations, analyzing partition tables, and reconstructing deleted target data.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Digital_forensics',
    resources: [
      { title: 'Autopsy Digital Forensics', type: 'tool', url: 'https://www.autopsy.com/' }
    ]
  },

  // ── BLUE TEAM (Center at x: 740, y: 530) ──
  {
    id: 'log-analysis',
    label: 'Log Auditing',
    x: 480, y: 460,
    state: 'foundation',
    territory: 'BLUE_TEAM',
    desc: 'Filtering, analyzing, and correlating Event Logs, authentication records, and web server logs.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Log_management',
    resources: [
      { title: 'Splunk Fundamentals Course', type: 'course', url: 'https://www.splunk.com/en_us/training.html' }
    ]
  },
  {
    id: 'siem-systems',
    label: 'SIEM Systems',
    x: 580, y: 430,
    state: 'foundation',
    territory: 'BLUE_TEAM',
    desc: 'Aggregating server events into SIEM dashboards like Elastic or Splunk to discover security anomalies.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Security_information_and_event_management',
    resources: [
      { title: 'Elastic SIEM Documentation', type: 'article', url: 'https://www.elastic.co/security' }
    ]
  },
  {
    id: 'ids-ips',
    label: 'IDS / IPS Config',
    x: 720, y: 430,
    state: 'foundation',
    territory: 'BLUE_TEAM',
    desc: 'Setting up Snort, Suricata, or Zeek rules to inspect network payloads and block malicious scripts.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Intrusion_detection_system',
    resources: [
      { title: 'Snort Rule Writing Guide', type: 'article', url: 'https://www.snort.org/documents' }
    ]
  },
  {
    id: 'threat-intel',
    label: 'Threat Intel & MITRE',
    x: 860, y: 430,
    state: 'foundation',
    territory: 'BLUE_TEAM',
    desc: 'Leveraging indicators of compromise and the MITRE ATT&CK framework to catalog hacking operations.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Threat_intelligence',
    resources: [
      { title: 'MITRE ATT&CK Framework Portal', type: 'article', url: 'https://attack.mitre.org/' }
    ]
  },
  {
    id: 'system-hardening',
    label: 'System Hardening',
    x: 970, y: 460,
    state: 'advanced',
    territory: 'BLUE_TEAM',
    desc: 'Applying CIS Benchmarks, restricting users, disabling unused protocols, and configuring host firewalls.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Hardening_(computing)',
    resources: [
      { title: 'CIS Hardening Benchmarks', type: 'article', url: 'https://www.cisecurity.org/cis-benchmarks/' }
    ]
  },
  {
    id: 'incident-response',
    label: 'Incident Response',
    x: 940, y: 590,
    state: 'advanced',
    territory: 'BLUE_TEAM',
    desc: 'The complete NIST DFIR framework: identification, scoping containment, cleanup, and lessons learned.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Computer_security_incident_management',
    resources: [
      { title: 'NIST Incident Handling Guide', type: 'article', url: 'https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final' }
    ]
  },
  {
    id: 'secure-coding',
    label: 'Secure Code Rules',
    x: 740, y: 620,
    state: 'advanced',
    territory: 'BLUE_TEAM',
    desc: 'Implementing secure code guidelines to prevent injections, improper access, and memory leaks.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Secure_input_handling',
    resources: [
      { title: 'OWASP Secure Coding Practices', type: 'article', url: 'https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/' }
    ]
  },
  {
    id: 'cryptography-hardening',
    label: 'Crypto Implementation',
    x: 540, y: 590,
    state: 'advanced',
    territory: 'BLUE_TEAM',
    desc: 'Hardening transport protocols using strong cipher keys, TLS setups, SSH hardening, and hashing models.',
    wikiUrl: 'https://en.wikipedia.org/wiki/Cryptography',
    resources: [
      { title: 'Cryptool Learning Resource', type: 'practice', url: 'https://www.cryptool.org/en/' }
    ]
  }
];

const EDGES: MapEdge[] = [
  // Recon connections
  { from: 'networking-fundamentals', to: 'linux-cli' },
  { from: 'networking-fundamentals', to: 'passive-osint' },
  { from: 'linux-cli', to: 'active-recon' },
  { from: 'active-recon', to: 'directory-busting' },
  { from: 'active-recon', to: 'vulnerability-scanning' },

  // Web connections
  { from: 'active-recon', to: 'http-basics' },
  { from: 'http-basics', to: 'sqli' },
  { from: 'http-basics', to: 'xss' },
  { from: 'sqli', to: 'csrf-idor' },
  { from: 'xss', to: 'csrf-idor' },
  { from: 'csrf-idor', to: 'command-injection' },
  { from: 'xss', to: 'file-upload' },
  { from: 'command-injection', to: 'ssrf' },
  { from: 'file-upload', to: 'ssrf' },
  { from: 'ssrf', to: 'xxe' },
  { from: 'xxe', to: 'jwt-manipulation' },

  // Binary connections
  { from: 'linux-cli', to: 'asm-basics' },
  { from: 'asm-basics', to: 'gdb-debugging' },
  { from: 'asm-basics', to: 'buffer-overflow' },
  { from: 'gdb-debugging', to: 'reverse-eng' },
  { from: 'buffer-overflow', to: 'format-string' },
  { from: 'reverse-eng', to: 'rop-chains' },
  { from: 'format-string', to: 'rop-chains' },

  // Forensics connections
  { from: 'linux-cli', to: 'file-analysis' },
  { from: 'file-analysis', to: 'steganography' },
  { from: 'file-analysis', to: 'network-forensics' },
  { from: 'network-forensics', to: 'memory-forensics' },
  { from: 'memory-forensics', to: 'disk-forensics' },

  // Blue Team connections
  { from: 'network-forensics', to: 'log-analysis' },
  { from: 'log-analysis', to: 'siem-systems' },
  { from: 'siem-systems', to: 'ids-ips' },
  { from: 'ids-ips', to: 'threat-intel' },
  { from: 'threat-intel', to: 'system-hardening' },
  { from: 'system-hardening', to: 'incident-response' },
  { from: 'incident-response', to: 'secure-coding' },
  { from: 'secure-coding', to: 'cryptography-hardening' }
];

// ── Node geometry (much smaller/cleaner per inspiration) ────────────────────
const NODE_R_FOUNDATION = 6;
const NODE_R_ADVANCED = 4.5;

function getR(state: NodeState) {
  return state === 'foundation' ? NODE_R_FOUNDATION : NODE_R_ADVANCED;
}

// ── Resource badge labels ─────────────────────────────────────────────────
const TYPE_LABEL: Record<string, string> = {
  article: 'ARTICLE',
  tool: 'TOOL',
  course: 'COURSE',
  practice: 'PRACTICE',
};

const TYPE_COLOR: Record<string, string> = {
  article: 'var(--text-secondary)',
  tool: 'var(--accent-signal)',
  course: 'var(--category-milestones)',
  practice: 'var(--accent-success)',
};

// ── Component ────────────────────────────────────────────────────────────
export default function Roadmaps() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<MapNode | null>(null);
  const [search, setSearch] = useState('');
  const [filterTerritory, setFilterTerritory] = useState<Territory | 'ALL'>('ALL');

  const nodeMap = Object.fromEntries(NODES.map(n => [n.id, n]));

  const connectedToHovered = hoveredNode
    ? new Set(EDGES.flatMap(e => (e.from === hoveredNode || e.to === hoveredNode) ? [e.from, e.to] : []))
    : null;

  const filteredNodes = NODES.filter(n => {
    if (filterTerritory !== 'ALL' && n.territory !== filterTerritory) return false;
    if (search && !n.label.toLowerCase().includes(search.toLowerCase()) && !n.desc.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  const filteredIds = new Set(filteredNodes.map(n => n.id));

  const handleNodeClick = useCallback((node: MapNode) => {
    setSelectedNode(prev => (prev?.id === node.id ? null : node));
  }, []);

  const handleSvgClick = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (e.target === e.currentTarget) {
      setSelectedNode(null);
      setFilterTerritory('ALL');
    }
  }, []);

  return (
    <div
      style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '100vh' }}
    >
      {/* ── Header ── */}
      <div
        className="px-6 py-5 flex items-center justify-between"
        style={{ borderBottom: '1px solid var(--border-hairline)' }}
      >
        <div>
          <span className="section-eyebrow block mb-1">Interactive</span>
          <h1 className="text-2xl font-semibold" style={{ color: 'var(--text-primary)', letterSpacing: '-0.8px' }}>
            Attack Surface Map
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" aria-hidden="true" style={{ color: 'var(--text-muted)' }} />
            <input
              type="search"
              placeholder="Search nodes…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search roadmap nodes"
              className="h-9 pl-8 pr-4 rounded-[6px] font-mono text-xs outline-none"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--text-primary)',
                width: '200px',
              }}
              onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-signal)')}
              onBlur={e => (e.currentTarget.style.borderColor = 'var(--border-hairline)')}
            />
          </div>

          {/* Territory filter */}
          <div className="flex items-center gap-1.5" role="group" aria-label="Filter by territory">
            {(['ALL', ...Object.keys(TERRITORIES)] as const).map(key => (
              <button
                key={key}
                onClick={() => setFilterTerritory(key as Territory | 'ALL')}
                className="px-3 py-1.5 rounded-[4px] font-mono text-[10px] tracking-wide transition-all duration-150 outline-none cursor-pointer"
                style={{
                  backgroundColor: filterTerritory === key ? 'var(--accent-signal)' : 'var(--bg-surface)',
                  color: filterTerritory === key ? '#ffffff' : 'var(--text-secondary)',
                  border: `1px solid ${filterTerritory === key ? 'var(--accent-signal)' : 'var(--border-hairline)'}`,
                }}
                aria-pressed={filterTerritory === key}
              >
                {key === 'ALL' ? 'ALL' : TERRITORIES[key as Territory].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Map area ── */}
      <div
        className="relative overflow-hidden"
        style={{ height: 'calc(100vh - 180px)' }}
        aria-label="Attack Surface Map — pan and zoom to explore"
      >
        <TransformWrapper
          initialScale={0.85}
          minScale={0.65}
          maxScale={1.5}
          limitToBounds={false}
          centerZoomedOut={false}
          autoAlignment={{ disabled: true }}
          disablePadding={true}
          panning={{ allowLeftClickPan: true, velocityDisabled: true }}
          wheel={{ step: 0.01 }}
          zoomAnimation={{ disabled: true }}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <TransformComponent
                wrapperStyle={{ width: '100%', height: '100%' }}
                contentStyle={{ cursor: 'grab' }}
              >
                <svg
                  width={1200}
                  height={660}
                  viewBox="0 0 1200 660"
                  style={{ overflow: 'visible', display: 'block' }}
                  aria-hidden="true"
                  onClick={handleSvgClick}
                >
                  {/* Faint, interactive, high-readability territory background labels */}
                  {Object.entries(TERRITORIES).map(([key, t]) => {
                    const isFiltered = filterTerritory === key;
                    const isAll = filterTerritory === 'ALL';
                    const opacity = isFiltered ? 0.8 : (isAll ? 0.35 : 0.06);

                    return (
                      <g
                        key={key}
                        className="cursor-pointer select-none"
                        onClick={() => setFilterTerritory(prev => prev === key ? 'ALL' : (key as Territory))}
                        role="button"
                        aria-pressed={isFiltered}
                        aria-label={`Filter map by ${t.label}`}
                        tabIndex={0}
                        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setFilterTerritory(prev => prev === key ? 'ALL' : (key as Territory)); }}
                        style={{ outline: 'none' }}
                      >
                        <text
                          x={t.x + t.w / 2}
                          y={t.y + t.h / 2}
                          fontSize={22}
                          fontWeight={800}
                          fontFamily="Geist, Inter, sans-serif"
                          letterSpacing="0.22em"
                          fill={isFiltered ? 'var(--accent-signal)' : 'var(--text-secondary)'}
                          opacity={opacity}
                          textAnchor="middle"
                          alignmentBaseline="middle"
                          style={{ transition: 'opacity 0.25s, fill 0.25s' }}
                        >
                          {t.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Edges */}
                  {EDGES.map((edge, idx) => {
                    const from = nodeMap[edge.from];
                    const to = nodeMap[edge.to];
                    if (!from || !to) return null;
                    const isHighlighted = hoveredNode && (edge.from === hoveredNode || edge.to === hoveredNode);
                    const isDimmed = (filterTerritory !== 'ALL' && (!filteredIds.has(from.id) || !filteredIds.has(to.id)))
                      || (search && (!filteredIds.has(from.id) || !filteredIds.has(to.id)));
                    return (
                      <line
                        key={idx}
                        x1={from.x} y1={from.y}
                        x2={to.x} y2={to.y}
                        stroke={isHighlighted ? 'var(--accent-signal)' : 'var(--border-hairline)'}
                        strokeWidth={isHighlighted ? 1.5 : 1}
                        strokeDasharray={isDimmed ? '4 4' : undefined}
                        opacity={isDimmed ? 0.2 : isHighlighted ? 1 : 0.5}
                        style={{ transition: 'stroke 0.2s, opacity 0.2s, stroke-width 0.2s' }}
                      />
                    );
                  })}

                  {/* Nodes */}
                  {NODES.map(node => {
                    const r = getR(node.state);
                    const isDimmed = !filteredIds.has(node.id);
                    const isHover = hoveredNode === node.id;
                    const isConnected = connectedToHovered ? connectedToHovered.has(node.id) : false;
                    const isSelected = selectedNode?.id === node.id;
                    const scale = isHover || isSelected ? 1.25 : (isDimmed ? 0.85 : 1);

                    const nodeFill = node.state === 'foundation' ? 'var(--bg-canvas)' : 'var(--text-primary)';
                    const nodeStroke = isHover || isSelected ? 'var(--accent-signal)'
                      : isConnected ? 'var(--text-primary)'
                        : 'var(--border-hairline-strong)';

                    // Text lines
                    const lines = node.label.split('\n');

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y}) scale(${scale})`}
                        style={{
                          transformOrigin: '0 0',
                          cursor: 'pointer',
                          transition: 'transform 0.15s ease, opacity 0.2s ease',
                          opacity: isDimmed ? 0.2 : 1,
                        }}
                        onClick={() => !isDimmed && handleNodeClick(node)}
                        onMouseEnter={() => setHoveredNode(node.id)}
                        onMouseLeave={() => setHoveredNode(null)}
                        role="button"
                        aria-label={`${node.label.replace('\n', ' ')} — ${node.state}`}
                        tabIndex={isDimmed ? -1 : 0}
                        onKeyDown={e => { if ((e.key === 'Enter' || e.key === ' ') && !isDimmed) handleNodeClick(node); }}
                      >
                        {/* Circle rendering: small, sharp circles per inspiration */}
                        {node.state === 'foundation' ? (
                          <circle
                            r={r}
                            fill={nodeFill}
                            stroke={nodeStroke}
                            strokeWidth={2}
                            style={{
                              filter: isHover || isSelected ? 'drop-shadow(0 0 6px var(--accent-signal))' : 'none',
                              transition: 'filter 0.2s, stroke 0.15s'
                            }}
                          />
                        ) : (
                          <circle
                            r={r}
                            fill={isHover || isSelected ? 'var(--accent-signal)' : 'var(--text-primary)'}
                            stroke="none"
                            style={{
                              filter: isHover || isSelected ? 'drop-shadow(0 0 6px var(--accent-signal))' : 'none',
                              transition: 'filter 0.2s, fill 0.15s'
                            }}
                          />
                        )}

                        {/* Label (increased to 12px for node labels readability) */}
                        {lines.map((line, li) => (
                          <text
                            key={li}
                            dy={r + 14 + li * 13}
                            fontSize={12}
                            fontFamily="JetBrains Mono, ui-monospace, monospace"
                            fontWeight={isHover || isSelected ? 600 : 500}
                            fill={isHover || isSelected ? 'var(--text-primary)' : 'var(--text-secondary)'}
                            textAnchor="middle"
                            style={{ transition: 'fill 0.15s', pointerEvents: 'none', userSelect: 'none' }}
                          >
                            {line}
                          </text>
                        ))}
                      </g>
                    );
                  })}
                </svg>
              </TransformComponent>

              {/* Zoom controls */}
              <div
                className="absolute bottom-6 right-6 flex flex-col gap-1.5"
                role="group"
                aria-label="Map zoom controls"
              >
                {[
                  { Icon: ZoomIn, label: 'Zoom in', fn: () => zoomIn() },
                  { Icon: ZoomOut, label: 'Zoom out', fn: () => zoomOut() },
                  { Icon: RotateCcw, label: 'Reset view', fn: () => resetTransform() },
                ].map(({ Icon, label, fn }) => (
                  <button
                    key={label}
                    onClick={fn}
                    aria-label={label}
                    className="w-9 h-9 rounded-[6px] flex items-center justify-center transition-colors duration-150 outline-none cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-hairline)',
                      color: 'var(--text-secondary)',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--border-hairline-strong)'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border-hairline)'; }}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </button>
                ))}
              </div>

              {/* Legend */}
              <div
                className="absolute bottom-6 left-6 rounded-[8px] p-4"
                style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-hairline)' }}
              >
                <p className="section-eyebrow mb-3">LEGEND</p>
                {[
                  { label: 'Foundation Concept', shape: 'hollow-circle' },
                  { label: 'Advanced Concept', shape: 'filled-circle' },
                ].map(({ label, shape }) => (
                  <div key={label} className="flex items-center gap-2.5 mb-2">
                    <svg width={14} height={14} viewBox="-7 -7 14 14" aria-hidden="true">
                      {shape === 'hollow-circle' && <circle r={5} fill="var(--bg-canvas)" stroke="var(--text-secondary)" strokeWidth={1.8} />}
                      {shape === 'filled-circle' && <circle r={4} fill="var(--text-secondary)" stroke="none" />}
                    </svg>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--text-secondary)' }}>{label}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </TransformWrapper>
      </div>

      {/* ── Side panel ── */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            className="fixed top-16 right-0 h-[calc(100vh-64px)] w-85 flex flex-col overflow-hidden z-30"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderLeft: '1px solid var(--border-hairline)',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.25)',
            }}
            role="complementary"
            aria-label={`Node details: ${selectedNode.label}`}
          >
            {/* Panel header */}
            <div
              className="p-5 flex items-start justify-between shrink-0"
              style={{ borderBottom: '1px solid var(--border-hairline)' }}
            >
              <div className="flex-1 pr-3">
                <span className="section-eyebrow block mb-1">
                  {selectedNode.territory.replace('_', ' ')}
                </span>
                <h2 className="text-lg font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>
                  {selectedNode.label.replace('\n', ' ')}
                </h2>
                <span
                  className="badge mt-2"
                  style={{
                    color: selectedNode.state === 'foundation' ? 'var(--text-secondary)' : 'var(--accent-warn)',
                    backgroundColor: 'var(--bg-surface-raised)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  {selectedNode.state === 'foundation' ? '◉ Foundation Concept' : '◎ Advanced Concept'}
                </span>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                aria-label="Close node details"
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 outline-none shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface-raised)',
                  border: '1px solid var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Panel body */}
            <div className="flex-1 overflow-y-auto p-5">
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                {selectedNode.desc}
              </p>

              {/* Wiki Article Link */}
              {selectedNode.wikiUrl && (
                <a
                  href={selectedNode.wikiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full py-2.5 rounded-[6px] text-xs font-mono mb-6 flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  READ_WIKI_ARTICLE
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              <p className="section-eyebrow mb-3">LEARNING RESOURCES</p>
              <ul className="space-y-2.5">
                {selectedNode.resources.map((r, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between gap-3 p-3 rounded-[6px]"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="badge shrink-0"
                        style={{ color: TYPE_COLOR[r.type], backgroundColor: 'transparent', border: 'none', padding: 0, fontSize: '9px' }}
                      >
                        {TYPE_LABEL[r.type]}
                      </span>
                      <span className="text-xs leading-tight font-medium" style={{ color: 'var(--text-secondary)' }}>
                        {r.title}
                      </span>
                    </div>
                    {r.url && (
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${r.title} (external link)`}
                        className="shrink-0 transition-colors duration-150 cursor-pointer"
                        style={{ color: 'var(--text-muted)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-signal)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
