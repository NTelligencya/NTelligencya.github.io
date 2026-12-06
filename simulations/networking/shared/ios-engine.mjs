/**
 * NT World Ink Shared Stateful Cisco IOS-XE CLI & Packet Engine (ios-engine.mjs)
 * Zero external dependencies. Supports Switch (L2/SVI) and Router (L3/802.1Q/OSPF/NAT/ACL)
 * devices with authentic IOS prefix disambiguation, Tab completion, ? help, and live packet flows.
 */

export function ipToInt(ip) {
  if (!ip || typeof ip !== 'string') return null;
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  const nums = parts.map((p) => (/^\d+$/.test(p) ? Number(p) : NaN));
  if (nums.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return null;
  return (((nums[0] << 24) | (nums[1] << 16) | (nums[2] << 8) | nums[3]) >>> 0);
}

export function intToIp(n) {
  const u = n >>> 0;
  return `${(u >>> 24) & 255}.${(u >>> 16) & 255}.${(u >>> 8) & 255}.${u & 255}`;
}

export function maskToCidr(mask) {
  const m = ipToInt(mask);
  if (m === null) return null;
  let seenZero = false;
  let bits = 0;
  for (let i = 31; i >= 0; i--) {
    const bit = (m >>> i) & 1;
    if (bit === 1) {
      if (seenZero) return null;
      bits++;
    } else {
      seenZero = true;
    }
  }
  return bits;
}

export function cidrToMask(cidr) {
  if (cidr < 0 || cidr > 32) return null;
  const m = cidr === 0 ? 0 : ((0xffffffff << (32 - cidr)) >>> 0);
  return intToIp(m);
}

export function wildcardMatch(ipInt, targetIpStr, wildcardStr) {
  if (targetIpStr === 'any') return true;
  const t = ipToInt(targetIpStr);
  const w = ipToInt(wildcardStr || '0.0.0.0');
  if (t === null || w === null) return false;
  const careMask = (~w) >>> 0;
  return ((ipInt & careMask) >>> 0) === ((t & careMask) >>> 0);
}

export function normaliseIfName(raw) {
  if (!raw) return null;
  const s = raw.trim().toLowerCase().replace(/\s+/g, '');
  const m = s.match(/^(gigabitethernet|gi|g|fastethernet|fa|f|serial|se|s|vlan|vl|loopback|lo)(\d+(?:\/\d+)*(?:\.\d+)?)$/);
  if (!m) return null;
  const [, prefix, num] = m;
  if (prefix.startsWith('g')) return `GigabitEthernet${num}`;
  if (prefix.startsWith('f')) return `FastEthernet${num}`;
  if (prefix.startsWith('s')) return `Serial${num}`;
  if (prefix.startsWith('v')) return `Vlan${num}`;
  if (prefix.startsWith('l')) return `Loopback${num}`;
  return null;
}

export function shortIfName(fullName) {
  return fullName
    .replace(/^GigabitEthernet/, 'Gi')
    .replace(/^FastEthernet/, 'Fa')
    .replace(/^Serial/, 'Se')
    .replace(/^Loopback/, 'Lo');
}

export function expandInterfaceRange(expr, existingInterfaces) {
  // e.g. "fa0/1 - 8" or "fa0/1-4, gi0/1"
  const parts = expr.split(',');
  const result = [];
  for (const part of parts) {
    const clean = part.trim().replace(/\s*-\s*/g, '-');
    const rm = clean.match(/^([a-zA-Z]+)(\d+\/)(\d+)-(\d+)$/);
    if (rm) {
      const [, pfx, mod, startStr, endStr] = rm;
      const start = Number(startStr);
      const end = Number(endStr);
      if (end >= start && end - start <= 48) {
        for (let i = start; i <= end; i++) {
          const full = normaliseIfName(`${pfx}${mod}${i}`);
          if (full && existingInterfaces[full]) result.push(full);
        }
      }
    } else {
      const full = normaliseIfName(clean);
      if (full && existingInterfaces[full]) result.push(full);
    }
  }
  return [...new Set(result)];
}

export class IosDevice {
  constructor(options = {}) {
    this.initialOptions = JSON.parse(JSON.stringify(options));
    this.reset();
  }

  reset(overrideOptions) {
    const opts = overrideOptions
      ? JSON.parse(JSON.stringify(overrideOptions))
      : JSON.parse(JSON.stringify(this.initialOptions));
    if (overrideOptions) this.initialOptions = JSON.parse(JSON.stringify(overrideOptions));

    this.kind = opts.kind || 'router'; // 'router' | 'switch'
    this.hostname = opts.hostname || (this.kind === 'switch' ? 'Switch' : 'Router');
    this.mode = opts.requireConsoleLogin ? 'console-login' : 'user';
    this.activeInterfaces = [];
    this.activeVlan = null;
    this.activeLine = null;
    this.activeOspfPid = null;
    this.activeAcl = null;

    this.enableSecret = opts.enableSecret || null;
    this.enablePassword = opts.enablePassword || null;
    this.servicePasswordEncryption = Boolean(opts.servicePasswordEncryption);
    this.bannerMotd = opts.bannerMotd || null;
    this.consolePassword = opts.consolePassword || null;
    this.consoleLogin = Boolean(opts.consoleLogin);
    this.vtyPassword = opts.vtyPassword || null;
    this.vtyLogin = Boolean(opts.vtyLogin);
    this.ipDefaultGateway = opts.ipDefaultGateway || null;
    this.startupSaved = false;
    this.startupSnapshot = null;

    this.vlans = {
      1: { id: 1, name: 'default', status: 'active' },
      ...(opts.vlans || {})
    };

    this.interfaces = {};
    const defaultIfs = opts.interfaces || (
      this.kind === 'switch'
        ? this._defaultSwitchInterfaces()
        : this._defaultRouterInterfaces()
    );
    for (const [k, v] of Object.entries(defaultIfs)) {
      const full = normaliseIfName(k) || k;
      this.interfaces[full] = {
        name: full,
        description: '',
        adminUp: this.kind === 'switch' && !full.startsWith('Vlan'),
        physicalConnected: v.physicalConnected !== undefined ? v.physicalConnected : true,
        errDisabled: false,
        errReason: '',
        ip: null,
        mask: null,
        encapDot1q: null,
        switchportMode: this.kind === 'switch' && !full.startsWith('Vlan') ? 'access' : 'routed',
        accessVlan: 1,
        trunkNativeVlan: 1,
        trunkAllowedVlans: 'all',
        portfast: false,
        bpduguard: false,
        portSecurity: false,
        portSecurityMax: 1,
        portSecurityViolation: 'shutdown',
        portSecuritySticky: false,
        secureMacs: [],
        violationCount: 0,
        natRole: null, // 'inside' | 'outside'
        aclIn: null,
        aclOut: null,
        speed: 'auto',
        duplex: 'auto',
        ...v
      };
    }

    this.macTable = Array.isArray(opts.macTable) ? [...opts.macTable] : [];
    this.staticRoutes = Array.isArray(opts.staticRoutes) ? [...opts.staticRoutes] : [];
    this.ospf = {
      processId: opts.ospf?.processId || null,
      routerId: opts.ospf?.routerId || null,
      networks: Array.isArray(opts.ospf?.networks) ? [...opts.ospf.networks] : [],
      passiveInterfaces: new Set(opts.ospf?.passiveInterfaces || [])
    };
    this.peerOspfRouters = Array.isArray(opts.peerOspfRouters) ? opts.peerOspfRouters : [];
    this.peers = Array.isArray(opts.peers) ? opts.peers : []; // reachable simulated hosts/gateways

    this.acls = opts.acls ? JSON.parse(JSON.stringify(opts.acls)) : {};
    this.natRule = opts.natRule || null; // { acl: '1'|'LAN_NAT', outInterface: 'GigabitEthernet0/1', overload: true }
    this.natTranslations = [];
    this.commandLog = [];
  }

  _defaultSwitchInterfaces() {
    const ifs = {};
    for (let i = 1; i <= 12; i++) {
      ifs[`FastEthernet0/${i}`] = { physicalConnected: i <= 6 };
    }
    ifs['GigabitEthernet0/1'] = { physicalConnected: true };
    ifs['GigabitEthernet0/2'] = { physicalConnected: false };
    ifs['Vlan1'] = { adminUp: false, switchportMode: 'svi', physicalConnected: true };
    return ifs;
  }

  _defaultRouterInterfaces() {
    return {
      'GigabitEthernet0/0': { adminUp: false, physicalConnected: true },
      'GigabitEthernet0/1': { adminUp: false, physicalConnected: true },
      'Serial0/0/0': { adminUp: false, physicalConnected: true }
    };
  }

  getPrompt() {
    if (this.mode === 'console-login' || this.mode === 'enable-auth') return 'Password: ';
    const h = this.hostname;
    switch (this.mode) {
      case 'user': return `${h}>`;
      case 'priv': return `${h}#`;
      case 'config': return `${h}(config)#`;
      case 'config-if':
        if (this.activeInterfaces.length > 1) return `${h}(config-if-range)#`;
        if (this.activeInterfaces[0] && this.activeInterfaces[0].includes('.')) return `${h}(config-subif)#`;
        return `${h}(config-if)#`;
      case 'config-line': return `${h}(config-line)#`;
      case 'config-vlan': return `${h}(config-vlan)#`;
      case 'config-router': return `${h}(config-router)#`;
      case 'config-acl':
        return this.activeAcl?.type === 'standard'
          ? `${h}(config-std-nacl)#`
          : `${h}(config-ext-nacl)#`;
      default: return `${h}>`;
    }
  }

  isInterfaceUp(iface) {
    if (!iface || !iface.adminUp || iface.errDisabled) return false;
    if (iface.name.includes('.')) {
      const parentName = iface.name.split('.')[0];
      const parent = this.interfaces[parentName];
      return Boolean(parent && parent.adminUp && parent.physicalConnected && !parent.errDisabled && iface.encapDot1q);
    }
    if (iface.name.startsWith('Vlan')) {
      const vid = Number(iface.name.replace('Vlan', ''));
      if (!this.vlans[vid]) return false;
      // SVI up if at least one active access/trunk port carries this VLAN
      return Object.values(this.interfaces).some((p) => {
        if (p === iface || !p.adminUp || p.errDisabled || !p.physicalConnected) return false;
        if (p.switchportMode === 'trunk') return this._vlanAllowedOnTrunk(p, vid);
        if (p.switchportMode === 'access') return p.accessVlan === vid;
        return false;
      });
    }
    return Boolean(iface.physicalConnected);
  }

  _vlanAllowedOnTrunk(port, vid) {
    if (port.trunkAllowedVlans === 'all') return true;
    const set = String(port.trunkAllowedVlans)
      .split(',')
      .map((x) => Number(x.trim()))
      .filter(Boolean);
    return set.includes(vid);
  }

  getContextHelp(rawInput = '') {
    const trimmed = rawInput.trimStart();
    if (this.mode === 'user') {
      return [
        'Exec commands:',
        '  enable      Turn on privileged commands',
        '  ping        Send echo messages',
        '  show        Show running system information',
        '  traceroute  Trace route to destination',
        '  exit        Disconnect from console'
      ].join('\n');
    }
    if (this.mode === 'priv') {
      if (/^sh(ow)?\s+/i.test(trimmed)) {
        const base = [
          '  ip                  IP information (interface, route, ospf, nat)',
          '  interfaces          Interface status and configuration',
          '  running-config      Current operating configuration',
          '  startup-config      Contents of startup configuration',
          '  version             System hardware and software status',
          '  access-lists        List access lists'
        ];
        if (this.kind === 'switch') {
          base.push(
            '  vlan                IOS switch VLAN status (show vlan brief)',
            '  mac                 MAC configuration (show mac address-table)',
            '  port-security       Show secure port status'
          );
        }
        return base.join('\n');
      }
      return [
        'Privileged Exec commands:',
        '  configure   Enter configuration mode (configure terminal)',
        '  copy        Copy from one file to another (copy running-config startup-config)',
        '  disable     Turn off privileged commands',
        '  ping        Send ICMP echo messages',
        '  show        Show running system information',
        '  traceroute  Trace route to destination',
        '  write       Write running configuration to memory'
      ].join('\n');
    }
    if (this.mode === 'config') {
      const lines = [
        'Global configuration commands:',
        '  hostname        Set system network name',
        '  enable          Modify enable password parameters (enable secret <pw>)',
        '  service         Modify use of network services (service password-encryption)',
        '  banner          Define a login banner (banner motd #text#)',
        '  interface       Select an interface to configure (or interface range ...)',
        '  ip              Global IP configuration commands (route, default-gateway, nat, access-list)',
        '  access-list     Add an access list entry',
        '  line            Configure a terminal line (console 0, vty 0 4)',
        '  do              Run an EXEC command from config mode',
        '  exit / end      Exit from configure mode'
      ];
      if (this.kind === 'switch') lines.splice(5, 0, '  vlan            Vlan commands (vlan <1-4094>)');
      if (this.kind === 'router') lines.splice(7, 0, '  router          Enable a routing process (router ospf <id>)');
      return lines.join('\n');
    }
    if (this.mode === 'config-if') {
      if (this.kind === 'switch' && !this.activeInterfaces[0]?.startsWith('Vlan')) {
        return [
          'Interface configuration commands:',
          '  description     Interface specific description',
          '  switchport      Set switching mode characteristics (mode, access, trunk, port-security)',
          '  spanning-tree   Spanning Tree Subsystem (portfast, bpduguard enable)',
          '  speed           Configure speed operation (10, 100, 1000, auto)',
          '  duplex          Configure duplex operation (full, half, auto)',
          '  shutdown        Shutdown the selected interface',
          '  no              Negate a command or set its defaults (no shutdown)',
          '  exit / end      Exit interface configuration mode'
        ].join('\n');
      }
      return [
        'Interface configuration commands:',
        '  description     Interface specific description',
        '  encapsulation   Set encapsulation type (encapsulation dot1Q <vlan-id>)',
        '  ip              Interface Internet Protocol config commands (address, nat, access-group)',
        '  shutdown        Shutdown the selected interface',
        '  no              Negate a command or set its defaults (no shutdown)',
        '  exit / end      Exit interface configuration mode'
      ].join('\n');
    }
    if (this.mode === 'config-vlan') {
      return 'VLAN configuration commands:\n  name   Ascii name of the VLAN\n  exit   Apply changes and exit';
    }
    if (this.mode === 'config-router') {
      return [
        'OSPF router configuration commands:',
        '  router-id          router-id for this OSPF process',
        '  network            Enable routing on an IP network (network <ip> <wildcard> area <id>)',
        '  passive-interface  Suppress routing updates on an interface',
        '  exit / end         Exit routing protocol configuration mode'
      ].join('\n');
    }
    if (this.mode === 'config-acl') {
      return [
        'Named ACL configuration commands:',
        '  permit   Specify packets to forward (e.g. permit tcp any host 203.0.113.50 eq 443)',
        '  deny     Specify packets to reject  (e.g. deny ip any any)',
        '  exit     Exit ACL configuration mode'
      ].join('\n');
    }
    if (this.mode === 'config-line') {
      return 'Line configuration commands:\n  password   Set a line password\n  login      Enable password checking\n  exit       Exit line mode';
    }
    return '';
  }

  tabComplete(rawInput) {
    const trimmed = rawInput.trimStart();
    if (!trimmed) return rawInput;
    const tokens = trimmed.split(/\s+/);
    const vocabByMode = {
      user: ['enable', 'show', 'ping', 'traceroute', 'exit'],
      priv: ['configure', 'terminal', 'show', 'ip', 'interface', 'interfaces', 'brief', 'running-config', 'startup-config', 'vlan', 'port-security', 'mac', 'address-table', 'route', 'ospf', 'neighbor', 'nat', 'translations', 'access-lists', 'copy', 'write', 'ping', 'traceroute', 'disable', 'exit'],
      config: ['hostname', 'interface', 'range', 'vlan', 'ip', 'route', 'default-gateway', 'nat', 'inside', 'source', 'list', 'overload', 'access-list', 'extended', 'standard', 'router', 'ospf', 'enable', 'secret', 'service', 'password-encryption', 'banner', 'motd', 'line', 'console', 'vty', 'no', 'do', 'exit', 'end'],
      'config-if': ['ip', 'address', 'nat', 'inside', 'outside', 'access-group', 'encapsulation', 'dot1Q', 'description', 'switchport', 'mode', 'access', 'trunk', 'vlan', 'native', 'allowed', 'port-security', 'maximum', 'violation', 'mac-address', 'sticky', 'spanning-tree', 'portfast', 'bpduguard', 'shutdown', 'no', 'do', 'exit', 'end'],
      'config-vlan': ['name', 'exit', 'end'],
      'config-router': ['router-id', 'network', 'area', 'passive-interface', 'no', 'exit', 'end'],
      'config-acl': ['permit', 'deny', 'tcp', 'udp', 'icmp', 'ip', 'any', 'host', 'eq', 'exit', 'end'],
      'config-line': ['password', 'login', 'transport', 'input', 'ssh', 'exit', 'end']
    };
    const pool = vocabByMode[this.mode] || [];
    const last = tokens[tokens.length - 1].toLowerCase();
    const matches = pool.filter((w) => w.toLowerCase().startsWith(last));
    if (matches.length === 1) {
      tokens[tokens.length - 1] = matches[0];
      return tokens.join(' ') + ' ';
    }
    return rawInput;
  }

  execute(rawLine) {
    const line = String(rawLine ?? '').trim();

    if (this.mode === 'console-login') {
      if (line === this.consolePassword) {
        this.mode = 'user';
        return { output: this.bannerMotd ? `\n${this.bannerMotd}\n` : '', status: 'ok' };
      }
      return { output: '% Bad passwords', status: 'error' };
    }

    if (this.mode === 'enable-auth') {
      const expected = this.enableSecret || this.enablePassword;
      if (line === expected) {
        this.mode = 'priv';
        return { output: '', status: 'ok' };
      }
      this.mode = 'user';
      return { output: '% Bad secrets', status: 'error' };
    }

    if (!line) return { output: '', status: 'empty' };
    if (line.endsWith('?')) {
      return { output: this.getContextHelp(line.slice(0, -1)), status: 'help' };
    }

    this.commandLog.push(line);

    // Support `do <exec-cmd>` from any config submode
    if (this.mode.startsWith('config') && /^do\s+/i.test(line)) {
      const savedMode = this.mode;
      this.mode = 'priv';
      const res = this._runExec(line.replace(/^do\s+/i, '').trim(), true);
      this.mode = savedMode;
      return res;
    }

    if (this.mode === 'user' || this.mode === 'priv') {
      return this._runExec(line, this.mode === 'priv');
    }
    return this._runConfig(line);
  }

  _matchWord(token, target, minLen = 2) {
    if (!token) return false;
    const tl = token.toLowerCase();
    const gl = target.toLowerCase();
    return tl.length >= Math.min(minLen, gl.length) && gl.startsWith(tl);
  }

  _runExec(line, isPriv) {
    const tokens = line.split(/\s+/);
    const t0 = tokens[0].toLowerCase();

    if (this._matchWord(t0, 'enable', 2) && tokens.length === 1) {
      if (isPriv) return { output: '', status: 'ok' };
      if (this.enableSecret || this.enablePassword) {
        this.mode = 'enable-auth';
        return { output: '', status: 'auth' };
      }
      this.mode = 'priv';
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(t0, 'disable', 3) && tokens.length === 1) {
      this.mode = 'user';
      return { output: '', status: 'ok' };
    }

    if ((this._matchWord(t0, 'exit', 2) || this._matchWord(t0, 'logout', 4)) && tokens.length === 1) {
      if (this.consoleLogin && this.consolePassword) {
        this.mode = 'console-login';
        return { output: `${this.hostname} con0 is now available`, status: 'sys' };
      }
      this.mode = 'user';
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(t0, 'configure', 4)) {
      if (!isPriv) return { output: '% Invalid input detected (use "enable" first).', status: 'error' };
      if (tokens.length === 1 || this._matchWord(tokens[1], 'terminal', 1)) {
        this.mode = 'config';
        return { output: 'Enter configuration commands, one per line. End with CNTL/Z.', status: 'sys' };
      }
      return { output: '% Invalid input detected at "^" marker.', status: 'error' };
    }

    if (isPriv && (
      (this._matchWord(t0, 'write', 2) && (!tokens[1] || this._matchWord(tokens[1], 'memory', 1))) ||
      (this._matchWord(t0, 'copy', 3) && this._matchWord(tokens[1], 'running-config', 3) && this._matchWord(tokens[2], 'startup-config', 2))
    )) {
      this.startupSaved = true;
      this.startupSnapshot = this.renderRunningConfig();
      return { output: 'Building configuration...\n[OK]', status: 'ok' };
    }

    if (this._matchWord(t0, 'ping', 3)) {
      const target = tokens[1];
      if (!target) return { output: '% Incomplete command (usage: ping <ip-address>).', status: 'error' };
      return this.runPing(target);
    }

    if (this._matchWord(t0, 'traceroute', 4)) {
      const target = tokens[1];
      if (!target) return { output: '% Incomplete command (usage: traceroute <ip-address>).', status: 'error' };
      return this.runTraceroute(target);
    }

    if (this._matchWord(t0, 'show', 2)) {
      return this._runShow(tokens.slice(1), isPriv);
    }

    return { output: `% Invalid input detected: "${line}"`, status: 'error' };
  }

  _runShow(args, isPriv) {
    if (!args.length) return { output: '% Incomplete command. Try "show ?".', status: 'error' };
    const a0 = args[0].toLowerCase();
    const a1 = (args[1] || '').toLowerCase();
    const a2 = (args[2] || '').toLowerCase();

    if (this._matchWord(a0, 'version', 3)) {
      return {
        output: [
          `Cisco IOS XE Software, Version 17.09.04a (NT World Ink Stateful Lab Engine)`,
          `${this.hostname} uptime is 0 hours, 24 minutes`,
          `Hardware: ${this.kind === 'switch' ? 'Catalyst C9200L-24P-4G' : 'Cisco ISR4331/K9'}`,
          `Configuration register is 0x2102`
        ].join('\n'),
        status: 'ok'
      };
    }

    if (this._matchWord(a0, 'running-config', 3)) {
      if (!isPriv) return { output: '% Permission denied in User EXEC mode. Enter "enable" first.', status: 'error' };
      return { output: this.renderRunningConfig(), status: 'ok' };
    }

    if (this._matchWord(a0, 'startup-config', 3)) {
      if (!isPriv) return { output: '% Permission denied in User EXEC mode. Enter "enable" first.', status: 'error' };
      if (!this.startupSaved || !this.startupSnapshot) {
        return { output: 'startup-config is not present', status: 'sys' };
      }
      return { output: this.startupSnapshot, status: 'ok' };
    }

    if (this._matchWord(a0, 'vlan', 2)) {
      if (this.kind !== 'switch') return { output: '% VLAN database display applies to Layer 2 switches.', status: 'error' };
      return { output: this.renderVlanBrief(), status: 'ok' };
    }

    if (this._matchWord(a0, 'mac', 3)) {
      return { output: this.renderMacTable(), status: 'ok' };
    }

    if (this._matchWord(a0, 'port-security', 4)) {
      if (args[1] && this._matchWord(a1, 'interface', 3) && args[2]) {
        const ifn = normaliseIfName(args[2]);
        return { output: this.renderPortSecurityDetail(ifn), status: ifn ? 'ok' : 'error' };
      }
      return { output: this.renderPortSecuritySummary(), status: 'ok' };
    }

    if (this._matchWord(a0, 'access-lists', 3)) {
      return { output: this.renderAccessLists(), status: 'ok' };
    }

    if (this._matchWord(a0, 'interfaces', 3)) {
      if (this._matchWord(a1, 'status', 2)) return { output: this.renderInterfacesStatus(), status: 'ok' };
      if (this._matchWord(a1, 'trunk', 2)) return { output: this.renderInterfacesTrunk(), status: 'ok' };
      const maybeIf = normaliseIfName(args[1] || '');
      if (maybeIf && this.interfaces[maybeIf]) {
        return { output: this.renderSingleInterface(this.interfaces[maybeIf]), status: 'ok' };
      }
      return { output: this.renderIpInterfaceBrief(), status: 'ok' };
    }

    if (this._matchWord(a0, 'ip', 2)) {
      if (this._matchWord(a1, 'interface', 3) && (!a2 || this._matchWord(a2, 'brief', 2))) {
        return { output: this.renderIpInterfaceBrief(), status: 'ok' };
      }
      if (this._matchWord(a1, 'route', 2)) {
        return { output: this.renderIpRoute(), status: 'ok' };
      }
      if (this._matchWord(a1, 'ospf', 3) && this._matchWord(a2, 'neighbor', 2)) {
        return { output: this.renderOspfNeighbors(), status: 'ok' };
      }
      if (this._matchWord(a1, 'nat', 3) && this._matchWord(a2, 'translations', 2)) {
        return { output: this.renderNatTranslations(), status: 'ok' };
      }
      if (this._matchWord(a1, 'access-lists', 3)) {
        return { output: this.renderAccessLists(), status: 'ok' };
      }
      return { output: '% Ambiguous or incomplete "show ip" command.', status: 'error' };
    }

    return { output: `% Invalid show command: "show ${args.join(' ')}"`, status: 'error' };
  }

  _runConfig(line) {
    const tokens = line.split(/\s+/);
    const t0 = tokens[0].toLowerCase();

    if (this._matchWord(t0, 'end', 3) && tokens.length === 1) {
      this._clearSubmode();
      this.mode = 'priv';
      return { output: '%SYS-5-CONFIG_I: Configured from console by console', status: 'sys' };
    }

    if (this._matchWord(t0, 'exit', 2) && tokens.length === 1) {
      if (this.mode === 'config') {
        this.mode = 'priv';
        return { output: '%SYS-5-CONFIG_I: Configured from console by console', status: 'sys' };
      }
      this._clearSubmode();
      this.mode = 'config';
      return { output: '', status: 'ok' };
    }

    // Allow jumping straight into another interface or VLAN from a submode just like real IOS!
    if (this.mode !== 'config' && (this._matchWord(t0, 'interface', 3) || (this.kind === 'switch' && this._matchWord(t0, 'vlan', 3) && /^\d+$/.test(tokens[1] || '')))) {
      this._clearSubmode();
      this.mode = 'config';
    }

    if (this.mode === 'config') return this._runGlobalConfig(line, tokens);
    if (this.mode === 'config-if') return this._runIfConfig(line, tokens);
    if (this.mode === 'config-vlan') return this._runVlanConfig(line, tokens);
    if (this.mode === 'config-router') return this._runRouterConfig(line, tokens);
    if (this.mode === 'config-acl') return this._runAclConfig(line, tokens);
    if (this.mode === 'config-line') return this._runLineConfig(line, tokens);
    return { output: '% Invalid configuration mode.', status: 'error' };
  }

  _clearSubmode() {
    this.activeInterfaces = [];
    this.activeVlan = null;
    this.activeLine = null;
    this.activeOspfPid = null;
    this.activeAcl = null;
  }

  _runGlobalConfig(line, tokens) {
    const isNo = tokens[0].toLowerCase() === 'no';
    const cmdTokens = isNo ? tokens.slice(1) : tokens;
    if (!cmdTokens.length) return { output: '% Incomplete command.', status: 'error' };
    const c0 = cmdTokens[0].toLowerCase();
    const c1 = (cmdTokens[1] || '').toLowerCase();

    if (this._matchWord(c0, 'hostname', 4)) {
      if (isNo) {
        this.hostname = this.kind === 'switch' ? 'Switch' : 'Router';
        return { output: '', status: 'ok' };
      }
      if (!cmdTokens[1]) return { output: '% Incomplete command (hostname <name>).', status: 'error' };
      this.hostname = cmdTokens[1].replace(/[^a-zA-Z0-9_-]/g, '');
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'enable', 2) && (this._matchWord(c1, 'secret', 3) || this._matchWord(c1, 'password', 4))) {
      const isSecret = this._matchWord(c1, 'secret', 3);
      if (isNo) {
        if (isSecret) this.enableSecret = null;
        else this.enablePassword = null;
        return { output: '', status: 'ok' };
      }
      const pw = cmdTokens.slice(2).join(' ');
      if (!pw) return { output: '% Incomplete command.', status: 'error' };
      if (isSecret) this.enableSecret = pw;
      else this.enablePassword = pw;
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'service', 4) && this._matchWord(c1, 'password-encryption', 4)) {
      this.servicePasswordEncryption = !isNo;
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'banner', 3) && this._matchWord(c1, 'motd', 3)) {
      if (isNo) {
        this.bannerMotd = null;
        return { output: '', status: 'ok' };
      }
      const rest = line.replace(/^\s*banner\s+\S+\s+/i, '');
      if (rest.length < 2) return { output: '% Incomplete banner.', status: 'error' };
      const delim = rest[0];
      const endIdx = rest.indexOf(delim, 1);
      this.bannerMotd = endIdx > 0 ? rest.slice(1, endIdx) : rest.replace(/^['"#]|['"#]$/g, '');
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'line', 3)) {
      if (this._matchWord(c1, 'console', 3) && cmdTokens[2] === '0') {
        this.activeLine = 'con0';
        this.mode = 'config-line';
        return { output: '', status: 'ok' };
      }
      if (this._matchWord(c1, 'vty', 3)) {
        this.activeLine = 'vty';
        this.mode = 'config-line';
        return { output: '', status: 'ok' };
      }
      return { output: '% Invalid line specification.', status: 'error' };
    }

    if (this.kind === 'switch' && this._matchWord(c0, 'vlan', 3)) {
      const vid = Number(cmdTokens[1]);
      if (!Number.isInteger(vid) || vid < 1 || vid > 4094) {
        return { output: '% Invalid VLAN ID (1-4094).', status: 'error' };
      }
      if (isNo) {
        if (vid === 1) return { output: '% Default VLAN 1 may not be deleted.', status: 'error' };
        delete this.vlans[vid];
        return { output: '', status: 'ok' };
      }
      if (!this.vlans[vid]) {
        this.vlans[vid] = { id: vid, name: `VLAN${String(vid).padStart(4, '0')}`, status: 'active' };
      }
      this.activeVlan = vid;
      this.mode = 'config-vlan';
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'interface', 3)) {
      if (this._matchWord(c1, 'range', 2)) {
        const expr = cmdTokens.slice(2).join(' ');
        const list = expandInterfaceRange(expr, this.interfaces);
        if (!list.length) return { output: `% Invalid interface range: "${expr}"`, status: 'error' };
        this.activeInterfaces = list;
        this.mode = 'config-if';
        return { output: '', status: 'ok' };
      }
      const rawIf = cmdTokens.slice(1).join('');
      const full = normaliseIfName(rawIf);
      if (!full) return { output: `% Invalid interface type and number: "${rawIf}"`, status: 'error' };

      // Allow dynamic creation of 802.1Q subinterfaces (e.g. Gi0/0.10), Loopbacks, and SVIs (Vlan10)
      if (!this.interfaces[full]) {
        if (full.includes('.')) {
          const parent = full.split('.')[0];
          if (!this.interfaces[parent]) return { output: `% Parent interface ${parent} does not exist.`, status: 'error' };
          this.interfaces[full] = {
            name: full,
            description: '',
            adminUp: true,
            physicalConnected: true,
            errDisabled: false,
            ip: null,
            mask: null,
            encapDot1q: null,
            switchportMode: 'subif',
            natRole: null,
            aclIn: null,
            aclOut: null
          };
        } else if (full.startsWith('Vlan') || full.startsWith('Loopback')) {
          this.interfaces[full] = {
            name: full,
            description: '',
            adminUp: full.startsWith('Loopback'),
            physicalConnected: true,
            errDisabled: false,
            ip: null,
            mask: null,
            switchportMode: full.startsWith('Vlan') ? 'svi' : 'routed',
            natRole: null,
            aclIn: null,
            aclOut: null
          };
        } else {
          return { output: `% Interface ${full} is not present on this chassis.`, status: 'error' };
        }
      }
      this.activeInterfaces = [full];
      this.mode = 'config-if';
      return { output: '', status: 'ok' };
    }

    if (this.kind === 'router' && this._matchWord(c0, 'router', 4) && this._matchWord(c1, 'ospf', 3)) {
      const pid = Number(cmdTokens[2] || 1);
      if (!Number.isInteger(pid) || pid < 1 || pid > 65535) {
        return { output: '% Invalid OSPF process ID.', status: 'error' };
      }
      if (isNo) {
        this.ospf = { processId: null, routerId: null, networks: [], passiveInterfaces: new Set() };
        return { output: '', status: 'ok' };
      }
      this.ospf.processId = pid;
      this.activeOspfPid = pid;
      this.mode = 'config-router';
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'access-list', 6)) {
      const id = cmdTokens[1];
      const action = (cmdTokens[2] || '').toLowerCase();
      if (!id) return { output: '% Incomplete access-list command.', status: 'error' };
      if (isNo) {
        delete this.acls[id];
        return { output: '', status: 'ok' };
      }
      const num = Number(id);
      const isStd = (num >= 1 && num <= 99) || (num >= 1300 && num <= 1999);
      if (!this.acls[id]) this.acls[id] = { name: id, type: isStd ? 'standard' : 'extended', rules: [] };
      const parsed = this._parseAclRule(cmdTokens.slice(2), isStd ? 'standard' : 'extended');
      if (parsed.error) return { output: parsed.error, status: 'error' };
      this.acls[id].rules.push(parsed.rule);
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'ip', 2)) {
      if (this._matchWord(c1, 'default-gateway', 7)) {
        if (isNo) { this.ipDefaultGateway = null; return { output: '', status: 'ok' }; }
        if (ipToInt(cmdTokens[2]) === null) return { output: '% Invalid gateway IP address.', status: 'error' };
        this.ipDefaultGateway = cmdTokens[2];
        return { output: '', status: 'ok' };
      }

      if (this._matchWord(c1, 'route', 3)) {
        const dest = cmdTokens[2];
        const mask = cmdTokens[3];
        const nh = cmdTokens[4];
        const cidr = maskToCidr(mask);
        if (ipToInt(dest) === null || cidr === null || !nh) {
          return { output: '% Usage: ip route <prefix> <mask> <next-hop-ip | exit-interface>', status: 'error' };
        }
        const netInt = (ipToInt(dest) & ipToInt(mask)) >>> 0;
        const canonDest = intToIp(netInt);
        if (isNo) {
          this.staticRoutes = this.staticRoutes.filter((r) => !(r.dest === canonDest && r.mask === mask));
          return { output: '', status: 'ok' };
        }
        const normIf = normaliseIfName(nh);
        if (ipToInt(nh) === null && (!normIf || !this.interfaces[normIf])) {
          return { output: '% Invalid next-hop address or exit interface.', status: 'error' };
        }
        this.staticRoutes = this.staticRoutes.filter((r) => !(r.dest === canonDest && r.mask === mask));
        this.staticRoutes.push({ dest: canonDest, mask, cidr, nextHop: normIf || nh });
        return { output: '', status: 'ok' };
      }

      if (this._matchWord(c1, 'access-list', 6)) {
        const kindWord = (cmdTokens[2] || '').toLowerCase();
        const aclName = cmdTokens[3];
        if (!aclName || (!this._matchWord(kindWord, 'standard', 2) && !this._matchWord(kindWord, 'extended', 2))) {
          return { output: '% Usage: ip access-list {standard | extended} <name>', status: 'error' };
        }
        if (isNo) {
          delete this.acls[aclName];
          return { output: '', status: 'ok' };
        }
        const type = this._matchWord(kindWord, 'standard', 2) ? 'standard' : 'extended';
        if (!this.acls[aclName]) this.acls[aclName] = { name: aclName, type, rules: [] };
        this.activeAcl = this.acls[aclName];
        this.mode = 'config-acl';
        return { output: '', status: 'ok' };
      }

      // ip nat inside source list <acl> interface <if> overload
      if (this._matchWord(c1, 'nat', 3) && this._matchWord(cmdTokens[2], 'inside', 2) && this._matchWord(cmdTokens[3], 'source', 3)) {
        if (isNo) {
          this.natRule = null;
          this.natTranslations = [];
          return { output: '', status: 'ok' };
        }
        const listIdx = cmdTokens.findIndex((t) => this._matchWord(t, 'list', 3));
        const ifIdx = cmdTokens.findIndex((t) => this._matchWord(t, 'interface', 3));
        const aclId = listIdx > -1 ? cmdTokens[listIdx + 1] : null;
        const outIf = ifIdx > -1 ? normaliseIfName(cmdTokens[ifIdx + 1]) : null;
        const overload = cmdTokens.some((t) => this._matchWord(t, 'overload', 4));
        if (!aclId || !outIf || !this.interfaces[outIf]) {
          return { output: '% Usage: ip nat inside source list <acl> interface <outside-if> overload', status: 'error' };
        }
        this.natRule = { acl: aclId, outInterface: outIf, overload };
        return { output: '', status: 'ok' };
      }
    }

    return { output: `% Invalid input detected: "${line}"`, status: 'error' };
  }

  _runIfConfig(line, tokens) {
    const isNo = tokens[0].toLowerCase() === 'no';
    const cmdTokens = isNo ? tokens.slice(1) : tokens;
    if (!cmdTokens.length) return { output: '% Incomplete command.', status: 'error' };
    const c0 = cmdTokens[0].toLowerCase();
    const c1 = (cmdTokens[1] || '').toLowerCase();
    const targets = this.activeInterfaces.map((n) => this.interfaces[n]).filter(Boolean);

    if (this._matchWord(c0, 'description', 4)) {
      const desc = isNo ? '' : line.replace(/^\s*desc\S*\s+/i, '');
      targets.forEach((iface) => { iface.description = desc; });
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'shutdown', 2) && cmdTokens.length === 1) {
      const notes = [];
      targets.forEach((iface) => {
        if (isNo) {
          iface.adminUp = true;
          iface.errDisabled = false;
          iface.errReason = '';
          notes.push(`%LINK-3-UPDOWN: Interface ${iface.name}, changed state to ${this.isInterfaceUp(iface) ? 'up' : 'down'}`);
        } else {
          iface.adminUp = false;
          notes.push(`%LINK-5-CHANGED: Interface ${iface.name}, changed state to administratively down`);
        }
      });
      return { output: notes.join('\n'), status: 'sys' };
    }

    if (this._matchWord(c0, 'encapsulation', 3) && this._matchWord(c1, 'dot1Q', 4)) {
      const vid = Number(cmdTokens[2]);
      if (!Number.isInteger(vid) || vid < 1 || vid > 4094) return { output: '% Invalid 802.1Q VLAN ID.', status: 'error' };
      targets.forEach((iface) => { iface.encapDot1q = isNo ? null : vid; });
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'ip', 2)) {
      if (this._matchWord(c1, 'address', 3)) {
        if (isNo) {
          targets.forEach((iface) => { iface.ip = null; iface.mask = null; });
          return { output: '', status: 'ok' };
        }
        const ip = cmdTokens[2];
        const mask = cmdTokens[3];
        if (ipToInt(ip) === null || maskToCidr(mask) === null) {
          return { output: '% Bad IP address or subnet mask.', status: 'error' };
        }
        for (const iface of targets) {
          if (iface.switchportMode === 'access' || iface.switchportMode === 'trunk') {
            return { output: '% IP addresses may not be configured on Layer 2 switchports (use SVI "interface vlan <id>").', status: 'error' };
          }
          if (iface.name.includes('.') && !iface.encapDot1q) {
            return { output: '% Configuring IP routing on a LAN subinterface is only allowed if configured with 802.1Q encapsulation ("encapsulation dot1Q <vlan>").', status: 'error' };
          }
          iface.ip = ip;
          iface.mask = mask;
        }
        return { output: '', status: 'ok' };
      }

      if (this._matchWord(c1, 'nat', 3)) {
        const dir = (cmdTokens[2] || '').toLowerCase();
        if (!this._matchWord(dir, 'inside', 2) && !this._matchWord(dir, 'outside', 3)) {
          return { output: '% Usage: ip nat {inside | outside}', status: 'error' };
        }
        targets.forEach((iface) => {
          iface.natRole = isNo ? null : (this._matchWord(dir, 'inside', 2) ? 'inside' : 'outside');
        });
        return { output: '', status: 'ok' };
      }

      if (this._matchWord(c1, 'access-group', 7)) {
        const aclId = cmdTokens[2];
        const dir = (cmdTokens[3] || '').toLowerCase();
        if (!aclId || (dir !== 'in' && dir !== 'out')) {
          return { output: '% Usage: ip access-group <acl-name-or-num> {in | out}', status: 'error' };
        }
        targets.forEach((iface) => {
          if (dir === 'in') iface.aclIn = isNo ? null : aclId;
          else iface.aclOut = isNo ? null : aclId;
        });
        return { output: '', status: 'ok' };
      }
    }

    if (this._matchWord(c0, 'speed', 3)) {
      const val = (cmdTokens[1] || '').toLowerCase();
      if (!['10', '100', '1000', 'auto'].includes(val) && !isNo) return { output: '% Invalid speed.', status: 'error' };
      targets.forEach((iface) => { iface.speed = isNo ? 'auto' : val; });
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'duplex', 3)) {
      const val = (cmdTokens[1] || '').toLowerCase();
      if (!['full', 'half', 'auto'].includes(val) && !isNo) return { output: '% Invalid duplex.', status: 'error' };
      targets.forEach((iface) => { iface.duplex = isNo ? 'auto' : val; });
      return { output: '', status: 'ok' };
    }

    if (this.kind === 'switch' && this._matchWord(c0, 'spanning-tree', 4)) {
      if (this._matchWord(c1, 'portfast', 4)) {
        targets.forEach((iface) => { iface.portfast = !isNo; });
        return { output: isNo ? '' : '%Warning: portfast should only be enabled on ports connected to a single host.', status: 'sys' };
      }
      if (this._matchWord(c1, 'bpduguard', 4)) {
        const act = (cmdTokens[2] || '').toLowerCase();
        targets.forEach((iface) => { iface.bpduguard = !isNo && act !== 'disable'; });
        return { output: '', status: 'ok' };
      }
    }

    if (this.kind === 'switch' && this._matchWord(c0, 'switchport', 2)) {
      if (this._matchWord(c1, 'mode', 1)) {
        const m = (cmdTokens[2] || '').toLowerCase();
        if (this._matchWord(m, 'access', 1)) {
          targets.forEach((iface) => { iface.switchportMode = 'access'; });
          return { output: '', status: 'ok' };
        }
        if (this._matchWord(m, 'trunk', 1)) {
          targets.forEach((iface) => { iface.switchportMode = 'trunk'; });
          return { output: '', status: 'ok' };
        }
        return { output: '% Usage: switchport mode {access | trunk}', status: 'error' };
      }

      if (this._matchWord(c1, 'access', 1) && this._matchWord(cmdTokens[2], 'vlan', 1)) {
        const vid = Number(cmdTokens[3]);
        if (!Number.isInteger(vid) || vid < 1 || vid > 4094) return { output: '% Invalid VLAN ID.', status: 'error' };
        let autoMsg = '';
        if (!this.vlans[vid]) {
          this.vlans[vid] = { id: vid, name: `VLAN${String(vid).padStart(4, '0')}`, status: 'active' };
          autoMsg = `% Access VLAN does not exist. Creating vlan ${vid}`;
        }
        targets.forEach((iface) => { iface.accessVlan = isNo ? 1 : vid; });
        return { output: autoMsg, status: autoMsg ? 'sys' : 'ok' };
      }

      if (this._matchWord(c1, 'trunk', 1)) {
        const sub = (cmdTokens[2] || '').toLowerCase();
        if (this._matchWord(sub, 'native', 2) && this._matchWord(cmdTokens[3], 'vlan', 1)) {
          const vid = Number(cmdTokens[4]);
          if (!Number.isInteger(vid) || vid < 1 || vid > 4094) return { output: '% Invalid native VLAN.', status: 'error' };
          targets.forEach((iface) => { iface.trunkNativeVlan = isNo ? 1 : vid; });
          return { output: '', status: 'ok' };
        }
        if (this._matchWord(sub, 'allowed', 2) && this._matchWord(cmdTokens[3], 'vlan', 1)) {
          const spec = (cmdTokens[4] || '').toLowerCase();
          if (!spec && !isNo) return { output: '% Specify "all" or comma-separated VLAN IDs (e.g. 10,20,99).', status: 'error' };
          targets.forEach((iface) => { iface.trunkAllowedVlans = isNo || spec === 'all' ? 'all' : spec; });
          return { output: '', status: 'ok' };
        }
      }

      if (this._matchWord(c1, 'port-security', 4)) {
        const sub = (cmdTokens[2] || '').toLowerCase();
        for (const iface of targets) {
          if (iface.switchportMode !== 'access') {
            return { output: `Command rejected: ${shortIfName(iface.name)} is a dynamic or trunk port (set "switchport mode access" first).`, status: 'error' };
          }
        }
        if (!sub) {
          targets.forEach((iface) => { iface.portSecurity = !isNo; });
          return { output: '', status: 'ok' };
        }
        if (this._matchWord(sub, 'maximum', 3)) {
          const max = Number(cmdTokens[3]);
          if (!Number.isInteger(max) || max < 1 || max > 32) return { output: '% Maximum secure MAC addresses (1-32).', status: 'error' };
          targets.forEach((iface) => { iface.portSecurityMax = isNo ? 1 : max; });
          return { output: '', status: 'ok' };
        }
        if (this._matchWord(sub, 'violation', 3)) {
          const v = (cmdTokens[3] || '').toLowerCase();
          const match = ['protect', 'restrict', 'shutdown'].find((opt) => opt.startsWith(v));
          if (!match && !isNo) return { output: '% Usage: switchport port-security violation {protect | restrict | shutdown}', status: 'error' };
          targets.forEach((iface) => { iface.portSecurityViolation = isNo ? 'shutdown' : match; });
          return { output: '', status: 'ok' };
        }
        if (this._matchWord(sub, 'mac-address', 3)) {
          const arg = (cmdTokens[3] || '').toLowerCase();
          if (this._matchWord(arg, 'sticky', 3)) {
            targets.forEach((iface) => { iface.portSecuritySticky = !isNo; });
            return { output: '', status: 'ok' };
          }
          if (arg) {
            targets.forEach((iface) => {
              if (isNo) iface.secureMacs = iface.secureMacs.filter((m) => m !== arg);
              else if (!iface.secureMacs.includes(arg)) iface.secureMacs.push(arg);
            });
            return { output: '', status: 'ok' };
          }
        }
      }
    }

    return { output: `% Invalid interface command: "${line}"`, status: 'error' };
  }

  _runVlanConfig(line, tokens) {
    if (this._matchWord(tokens[0], 'name', 2) && tokens[1]) {
      this.vlans[this.activeVlan].name = tokens.slice(1).join('_');
      return { output: '', status: 'ok' };
    }
    return { output: `% Invalid VLAN command: "${line}"`, status: 'error' };
  }

  _runRouterConfig(line, tokens) {
    const isNo = tokens[0].toLowerCase() === 'no';
    const cmdTokens = isNo ? tokens.slice(1) : tokens;
    const c0 = (cmdTokens[0] || '').toLowerCase();

    if (this._matchWord(c0, 'router-id', 6)) {
      if (ipToInt(cmdTokens[1]) === null && !isNo) return { output: '% Invalid OSPF router-id.', status: 'error' };
      this.ospf.routerId = isNo ? null : cmdTokens[1];
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'passive-interface', 7) && cmdTokens[1]) {
      const full = normaliseIfName(cmdTokens[1]);
      if (!full || !this.interfaces[full]) return { output: '% Invalid interface.', status: 'error' };
      if (isNo) this.ospf.passiveInterfaces.delete(full);
      else this.ospf.passiveInterfaces.add(full);
      return { output: '', status: 'ok' };
    }

    if (this._matchWord(c0, 'network', 3)) {
      const net = cmdTokens[1];
      const wc = cmdTokens[2];
      const areaKw = (cmdTokens[3] || '').toLowerCase();
      const area = cmdTokens[4];
      if (ipToInt(net) === null || ipToInt(wc) === null || areaKw !== 'area' || area === undefined) {
        return { output: '% Usage: network <ip> <wildcard-mask> area <area-id>', status: 'error' };
      }
      if (isNo) {
        this.ospf.networks = this.ospf.networks.filter((n) => !(n.net === net && n.wildcard === wc));
      } else {
        this.ospf.networks.push({ net, wildcard: wc, area: String(area) });
      }
      return { output: '', status: 'ok' };
    }

    return { output: `% Invalid OSPF command: "${line}"`, status: 'error' };
  }

  _runAclConfig(line, tokens) {
    const isNo = tokens[0].toLowerCase() === 'no';
    if (isNo) {
      this.activeAcl.rules.pop();
      return { output: '', status: 'ok' };
    }
    const parsed = this._parseAclRule(tokens, this.activeAcl.type);
    if (parsed.error) return { output: parsed.error, status: 'error' };
    this.activeAcl.rules.push(parsed.rule);
    return { output: '', status: 'ok' };
  }

  _runLineConfig(line, tokens) {
    const c0 = tokens[0].toLowerCase();
    if (this._matchWord(c0, 'password', 4) && tokens[1]) {
      const pw = tokens.slice(1).join(' ');
      if (this.activeLine === 'con0') this.consolePassword = pw;
      else this.vtyPassword = pw;
      return { output: '', status: 'ok' };
    }
    if (this._matchWord(c0, 'login', 3)) {
      if (this.activeLine === 'con0') this.consoleLogin = true;
      else this.vtyLogin = true;
      return { output: '', status: 'ok' };
    }
    if (this._matchWord(c0, 'transport', 4)) {
      return { output: '', status: 'ok' };
    }
    return { output: `% Invalid line command: "${line}"`, status: 'error' };
  }

  _parseAclRule(tokens, aclType) {
    const action = (tokens[0] || '').toLowerCase();
    if (action !== 'permit' && action !== 'deny') {
      return { error: '% ACL rule must begin with "permit" or "deny".' };
    }
    if (aclType === 'standard') {
      const addr = this._consumeAclAddress(tokens, 1);
      if (!addr) return { error: '% Usage: {permit | deny} {any | host <ip> | <ip> <wildcard>}' };
      return {
        rule: {
          action,
          proto: 'ip',
          src: addr.ip,
          srcWildcard: addr.wildcard,
          dst: 'any',
          dstWildcard: '255.255.255.255',
          dstPort: null,
          matches: 0,
          raw: tokens.join(' ')
        }
      };
    }

    const proto = (tokens[1] || '').toLowerCase();
    if (!['ip', 'tcp', 'udp', 'icmp'].includes(proto)) {
      return { error: '% Extended ACL requires protocol: {ip | tcp | udp | icmp}' };
    }
    const src = this._consumeAclAddress(tokens, 2);
    if (!src) return { error: '% Invalid source specification in extended ACL.' };
    const dst = this._consumeAclAddress(tokens, src.nextIdx);
    if (!dst) return { error: '% Invalid destination specification in extended ACL.' };

    let dstPort = null;
    if ((tokens[dst.nextIdx] || '').toLowerCase() === 'eq' && tokens[dst.nextIdx + 1]) {
      const pMap = { www: 80, http: 80, https: 443, ssh: 22, telnet: 23, dns: 53, domain: 53, smtp: 25 };
      const rawP = tokens[dst.nextIdx + 1].toLowerCase();
      dstPort = pMap[rawP] || Number(rawP);
      if (!Number.isInteger(dstPort)) return { error: `% Unknown TCP/UDP port "${rawP}".` };
    }
    return {
      rule: {
        action,
        proto,
        src: src.ip,
        srcWildcard: src.wildcard,
        dst: dst.ip,
        dstWildcard: dst.wildcard,
        dstPort,
        matches: 0,
        raw: tokens.join(' ')
      }
    };
  }

  _consumeAclAddress(tokens, idx) {
    const t = (tokens[idx] || '').toLowerCase();
    if (!t) return null;
    if (t === 'any') return { ip: 'any', wildcard: '255.255.255.255', nextIdx: idx + 1 };
    if (t === 'host' && ipToInt(tokens[idx + 1]) !== null) {
      return { ip: tokens[idx + 1], wildcard: '0.0.0.0', nextIdx: idx + 2 };
    }
    if (ipToInt(tokens[idx]) !== null && ipToInt(tokens[idx + 1]) !== null) {
      return { ip: tokens[idx], wildcard: tokens[idx + 1], nextIdx: idx + 2 };
    }
    if (ipToInt(tokens[idx]) !== null) {
      return { ip: tokens[idx], wildcard: '0.0.0.0', nextIdx: idx + 1 };
    }
    return null;
  }

  /* -------------------- Live Packet & Frame Simulators -------------------- */

  triggerPortFrame(ifName, macAddress, vlanId) {
    const full = normaliseIfName(ifName) || ifName;
    const iface = this.interfaces[full];
    if (!iface) return { allowed: false, reason: 'Interface missing' };
    if (!iface.adminUp) return { allowed: false, reason: 'Port is administratively down' };
    if (iface.errDisabled) return { allowed: false, reason: `Port is err-disabled (${iface.errReason})` };

    const mac = macAddress.toLowerCase();
    const vid = vlanId || iface.accessVlan;

    if (iface.portSecurity) {
      const known = iface.secureMacs.includes(mac);
      if (!known) {
        if (iface.secureMacs.length < iface.portSecurityMax) {
          iface.secureMacs.push(mac);
        } else {
          iface.violationCount += 1;
          if (iface.portSecurityViolation === 'shutdown') {
            iface.errDisabled = true;
            iface.errReason = 'psecure-violation';
            return {
              allowed: false,
              violation: 'shutdown',
              output: `%PM-4-ERR_DISABLE: psecure-violation error detected on ${shortIfName(iface.name)}, putting ${shortIfName(iface.name)} in err-disable state\n%PORT_SECURITY-2-PSECURE_VIOLATION: Security violation occurred, caused by MAC address ${mac} on port ${iface.name}.`
            };
          }
          if (iface.portSecurityViolation === 'restrict') {
            return {
              allowed: false,
              violation: 'restrict',
              output: `%PORT_SECURITY-2-PSECURE_VIOLATION: Frame from ${mac} dropped on ${shortIfName(iface.name)} (violation counter incremented to ${iface.violationCount}).`
            };
          }
          return { allowed: false, violation: 'protect', output: `Frame from ${mac} silently dropped by port-security (protect mode).` };
        }
      }
    }

    if (!this.macTable.some((e) => e.mac === mac && e.port === shortIfName(iface.name))) {
      this.macTable.push({ vlan: vid, mac, type: iface.portSecurity && iface.portSecuritySticky ? 'STATIC' : 'DYNAMIC', port: shortIfName(iface.name) });
    }
    return { allowed: true, vlan: vid };
  }

  _evaluateAcl(aclId, pkt) {
    const acl = this.acls[aclId];
    if (!acl) return { permitted: true };
    const srcInt = ipToInt(pkt.srcIp);
    const dstInt = ipToInt(pkt.dstIp);

    for (const rule of acl.rules) {
      const protoOk = rule.proto === 'ip' || rule.proto === pkt.proto;
      const srcOk = wildcardMatch(srcInt, rule.src, rule.srcWildcard);
      const dstOk = wildcardMatch(dstInt, rule.dst, rule.dstWildcard);
      const portOk = rule.dstPort === null || rule.dstPort === pkt.dstPort;
      if (protoOk && srcOk && dstOk && portOk) {
        rule.matches += 1;
        return { permitted: rule.action === 'permit', matchedRule: rule.raw };
      }
    }
    return { permitted: false, matchedRule: 'implicit deny ip any any' };
  }

  getActiveRoutes() {
    const routes = [];
    // 1. Directly connected interfaces that are UP
    for (const iface of Object.values(this.interfaces)) {
      if (iface.ip && iface.mask && this.isInterfaceUp(iface)) {
        const cidr = maskToCidr(iface.mask);
        const netInt = (ipToInt(iface.ip) & ipToInt(iface.mask)) >>> 0;
        routes.push({
          code: 'C',
          dest: intToIp(netInt),
          mask: iface.mask,
          cidr,
          outIf: iface.name,
          nextHop: 'directly connected',
          ad: 0
        });
        routes.push({
          code: 'L',
          dest: iface.ip,
          mask: '255.255.255.255',
          cidr: 32,
          outIf: iface.name,
          nextHop: 'directly connected',
          ad: 0
        });
      }
    }

    // 2. Static routes whose exit interface or next-hop subnet is UP
    for (const sr of this.staticRoutes) {
      const reachableIf = this._findConnectedOutIf(sr.nextHop);
      if (reachableIf) {
        routes.push({
          code: sr.dest === '0.0.0.0' && sr.cidr === 0 ? 'S*' : 'S',
          dest: sr.dest,
          mask: sr.mask,
          cidr: sr.cidr,
          outIf: reachableIf,
          nextHop: sr.nextHop,
          ad: 1
        });
      }
    }

    // 3. Dynamic OSPFv2 routes (ONLY when an active local interface matches an OSPF network statement AND reaches a peer OSPF neighbor!)
    for (const adj of this._activeOspfAdjacencies()) {
      for (const adv of adj.advertisedSubnets || []) {
        const cidr = maskToCidr(adv.mask);
        routes.push({
          code: 'O',
          dest: adv.dest,
          mask: adv.mask,
          cidr,
          outIf: adj.localIf,
          nextHop: adj.neighborIp,
          cost: adv.cost || 11,
          ad: 110
        });
      }
    }

    return routes;
  }

  _findConnectedOutIf(nextHopOrIf) {
    if (this.interfaces[nextHopOrIf] && this.isInterfaceUp(this.interfaces[nextHopOrIf])) {
      return nextHopOrIf;
    }
    const nhInt = ipToInt(nextHopOrIf);
    if (nhInt === null) return null;
    for (const iface of Object.values(this.interfaces)) {
      if (iface.ip && iface.mask && this.isInterfaceUp(iface)) {
        const m = ipToInt(iface.mask);
        if (((ipToInt(iface.ip) & m) >>> 0) === ((nhInt & m) >>> 0)) return iface.name;
      }
    }
    return null;
  }

  _activeOspfAdjacencies() {
    if (!this.ospf.processId || !this.ospf.networks.length) return [];
    const active = [];
    for (const peer of this.peerOspfRouters) {
      const peerInt = ipToInt(peer.neighborIp);
      if (peerInt === null) continue;
      for (const iface of Object.values(this.interfaces)) {
        if (!iface.ip || !iface.mask || !this.isInterfaceUp(iface)) continue;
        if (this.ospf.passiveInterfaces.has(iface.name)) continue;
        const m = ipToInt(iface.mask);
        const sameSubnet = ((ipToInt(iface.ip) & m) >>> 0) === ((peerInt & m) >>> 0);
        if (!sameSubnet) continue;
        const covered = this.ospf.networks.some((n) =>
          wildcardMatch(ipToInt(iface.ip), n.net, n.wildcard) && n.area === String(peer.area ?? '0')
        );
        if (covered) {
          active.push({ ...peer, localIf: iface.name });
        }
      }
    }
    return active;
  }

  simulatePacketFlow({ srcIp, dstIp, proto = 'tcp', dstPort = 443, srcPort = 51420 }) {
    const steps = [];
    const srcInt = ipToInt(srcIp);
    const dstInt = ipToInt(dstIp);
    if (srcInt === null || dstInt === null) {
      return { ok: false, steps: ['Invalid source or destination IPv4 address.'] };
    }

    // 1. Identify ingress interface by source subnet
    const inIf = Object.values(this.interfaces).find((iface) => {
      if (!iface.ip || !iface.mask || !this.isInterfaceUp(iface)) return false;
      const m = ipToInt(iface.mask);
      return ((ipToInt(iface.ip) & m) >>> 0) === ((srcInt & m) >>> 0);
    });
    if (!inIf) {
      return { ok: false, steps: [`Ingress failed: no UP interface on ${this.hostname} serves source subnet of ${srcIp}.`] };
    }
    steps.push(`1. Ingress on ${shortIfName(inIf.name)} (${inIf.ip}) from ${srcIp}.`);

    // 2. Inbound ACL check
    if (inIf.aclIn) {
      const aclRes = this._evaluateAcl(inIf.aclIn, { srcIp, dstIp, proto, dstPort });
      if (!aclRes.permitted) {
        steps.push(`2. DENIED inbound on ${shortIfName(inIf.name)} by ACL "${inIf.aclIn}" (${aclRes.matchedRule}).`);
        return { ok: false, blockedByAcl: inIf.aclIn, steps };
      }
      steps.push(`2. Permitted inbound by ACL "${inIf.aclIn}" (${aclRes.matchedRule}).`);
    }

    // 3. Longest-prefix routing lookup (exclude L /32 unless exact self)
    const routes = this.getActiveRoutes()
      .filter((r) => r.code !== 'L' || r.dest === dstIp)
      .filter((r) => {
        const m = ipToInt(r.mask);
        return ((dstInt & m) >>> 0) === (ipToInt(r.dest) >>> 0);
      })
      .sort((a, b) => b.cidr - a.cidr || a.ad - b.ad);

    if (!routes.length) {
      steps.push(`3. Dropped: no route in routing table matches ${dstIp} (ICMP Destination Unreachable).`);
      return { ok: false, steps };
    }

    const best = routes[0];
    const outIf = this.interfaces[best.outIf];
    steps.push(`3. Route matched: [${best.code}] ${best.dest}/${best.cidr} via ${best.nextHop} (${shortIfName(best.outIf)}).`);

    // 4. Outbound ACL check
    if (outIf && outIf.aclOut) {
      const aclRes = this._evaluateAcl(outIf.aclOut, { srcIp, dstIp, proto, dstPort });
      if (!aclRes.permitted) {
        steps.push(`4. DENIED outbound on ${shortIfName(outIf.name)} by ACL "${outIf.aclOut}" (${aclRes.matchedRule}).`);
        return { ok: false, blockedByAcl: outIf.aclOut, steps };
      }
      steps.push(`4. Permitted outbound by ACL "${outIf.aclOut}" (${aclRes.matchedRule}).`);
    }

    // 5. NAT / PAT translation check
    let translatedSrc = srcIp;
    if (inIf.natRole === 'inside' && outIf?.natRole === 'outside' && this.natRule && this.natRule.outInterface === outIf.name) {
      const natMatch = this._evaluateAcl(this.natRule.acl, { srcIp, dstIp, proto, dstPort });
      if (natMatch.permitted && outIf.ip) {
        translatedSrc = `${outIf.ip}:${srcPort}`;
        this.natTranslations.unshift({
          proto,
          insideGlobal: `${outIf.ip}:${srcPort}`,
          insideLocal: `${srcIp}:${srcPort}`,
          outsideLocal: `${dstIp}:${dstPort || 0}`,
          outsideGlobal: `${dstIp}:${dstPort || 0}`
        });
        if (this.natTranslations.length > 12) this.natTranslations.pop();
        steps.push(`5. PAT applied: Inside Local ${srcIp}:${srcPort} -> Inside Global ${translatedSrc}.`);
      } else {
        steps.push(`5. Warning: packet exited outside interface ${shortIfName(outIf.name)} WITHOUT NAT translation (private RFC 1918 source ${srcIp} will be dropped by ISP).`);
      }
    }

    steps.push(`6. Delivered: ${proto.toUpperCase()}${dstPort ? '/' + dstPort : ''} reached ${dstIp} and reply returned.`);
    return { ok: true, route: best, translatedSrc, steps };
  }

  runPing(targetIp) {
    const dstInt = ipToInt(targetIp);
    if (dstInt === null) {
      return { output: `% Unrecognised host or IPv4 address "${targetIp}".`, status: 'error' };
    }

    // Local own UP interface?
    const ownUp = Object.values(this.interfaces).find((i) => i.ip === targetIp && this.isInterfaceUp(i));
    if (ownUp) {
      return {
        output: `Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${targetIp}, timeout is 2 seconds:\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms`,
        status: 'ok'
      };
    }

    if (this.kind === 'switch') {
      const svi = Object.values(this.interfaces).find((i) => i.name.startsWith('Vlan') && i.ip && i.mask && this.isInterfaceUp(i));
      if (!svi) {
        return {
          output: `Sending 5, 100-byte ICMP Echos to ${targetIp}, timeout is 2 seconds:\n.....\nSuccess rate is 0 percent (0/5) (switch has no active SVI IP configured)`,
          status: 'error'
        };
      }
      const m = ipToInt(svi.mask);
      const sameSub = ((ipToInt(svi.ip) & m) >>> 0) === ((dstInt & m) >>> 0);
      const hasGw = Boolean(this.ipDefaultGateway);
      const peerExists = this.peers.some((p) => p.ip === targetIp && (sameSub || hasGw));
      if (peerExists) {
        return {
          output: `Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${targetIp}, timeout is 2 seconds:\n.!!!!\nSuccess rate is 80 percent (4/5), round-trip min/avg/max = 1/2/4 ms`,
          status: 'ok'
        };
      }
      return {
        output: `Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${targetIp}, timeout is 2 seconds:\n.....\nSuccess rate is 0 percent (0/5)`,
        status: 'error'
      };
    }

    // Router ping: check active routing table + peers
    const routes = this.getActiveRoutes()
      .filter((r) => r.code !== 'L')
      .filter((r) => ((dstInt & ipToInt(r.mask)) >>> 0) === (ipToInt(r.dest) >>> 0))
      .sort((a, b) => b.cidr - a.cidr);

    if (routes.length) {
      const outIf = this.interfaces[routes[0].outIf];
      if (outIf?.aclOut) {
        const aclRes = this._evaluateAcl(outIf.aclOut, { srcIp: outIf.ip, dstIp: targetIp, proto: 'icmp', dstPort: 0 });
        if (!aclRes.permitted) {
          return {
            output: `Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${targetIp}, timeout is 2 seconds:\nUUUUU\nSuccess rate is 0 percent (0/5) (blocked by outbound ACL ${outIf.aclOut})`,
            status: 'error'
          };
        }
      }
      const knownPeer = this.peers.length === 0 || this.peers.some((p) => p.ip === targetIp);
      if (knownPeer) {
        return {
          output: `Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${targetIp}, timeout is 2 seconds:\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 2/3/6 ms`,
          status: 'ok'
        };
      }
    }
    return {
      output: `Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${targetIp}, timeout is 2 seconds:\n.....\nSuccess rate is 0 percent (0/5)`,
      status: 'error'
    };
  }

  runTraceroute(targetIp) {
    const p = this.runPing(targetIp);
    if (p.status !== 'ok') {
      return { output: `Tracing the route to ${targetIp}\n  1  *  *  *  (no active route or destination unreachable)`, status: 'error' };
    }
    const dstInt = ipToInt(targetIp);
    const routes = this.getActiveRoutes()
      .filter((r) => r.code !== 'L')
      .filter((r) => ((dstInt & ipToInt(r.mask)) >>> 0) === (ipToInt(r.dest) >>> 0))
      .sort((a, b) => b.cidr - a.cidr);
    const r = routes[0];
    if (!r || r.code === 'C') {
      return { output: `Tracing the route to ${targetIp}\n  1 ${targetIp} 1 msec 1 msec 1 msec`, status: 'ok' };
    }
    return {
      output: `Tracing the route to ${targetIp}\n  1 ${r.nextHop} 2 msec 2 msec 2 msec\n  2 ${targetIp} 5 msec 4 msec 5 msec`,
      status: 'ok'
    };
  }

  /* -------------------- Renderers for Authentic `show` Outputs -------------------- */

  renderIpInterfaceBrief() {
    const rows = ['Interface              IP-Address      OK? Method Status                Protocol'];
    for (const iface of Object.values(this.interfaces)) {
      const up = this.isInterfaceUp(iface);
      const status = iface.errDisabled
        ? 'err-disabled'
        : (!iface.adminUp ? 'administratively down' : (up ? 'up' : 'down'));
      const proto = up ? 'up' : 'down';
      const ipStr = iface.ip || 'unassigned';
      rows.push(
        `${iface.name.padEnd(22)} ${ipStr.padEnd(15)} YES manual ${status.padEnd(21)} ${proto}`
      );
    }
    return rows.join('\n');
  }

  renderVlanBrief() {
    const rows = [
      'VLAN Name                             Status    Ports',
      '---- -------------------------------- --------- -------------------------------'
    ];
    for (const v of Object.values(this.vlans).sort((a, b) => a.id - b.id)) {
      const ports = Object.values(this.interfaces)
        .filter((i) => i.switchportMode === 'access' && i.accessVlan === v.id)
        .map((i) => shortIfName(i.name))
        .join(', ');
      rows.push(`${String(v.id).padEnd(4)} ${v.name.padEnd(32)} ${v.status.padEnd(9)} ${ports}`);
    }
    return rows.join('\n');
  }

  renderInterfacesStatus() {
    const rows = [
      'Port      Name               Status       Vlan       Duplex  Speed Type',
      '--------- ------------------ ------------ ---------- ------- ----- ------------'
    ];
    for (const iface of Object.values(this.interfaces)) {
      if (iface.name.startsWith('Vlan')) continue;
      const up = this.isInterfaceUp(iface);
      const st = iface.errDisabled
        ? 'err-disabled'
        : (!iface.adminUp ? 'disabled' : (up ? 'connected' : 'notconnect'));
      const vlanCol = iface.switchportMode === 'trunk' ? 'trunk' : String(iface.accessVlan);
      const dup = iface.duplex === 'auto' ? (up ? 'a-full' : 'auto') : iface.duplex;
      const spd = iface.speed === 'auto'
        ? (up ? (iface.name.startsWith('Gig') ? 'a-1000' : 'a-100') : 'auto')
        : iface.speed;
      const media = iface.name.startsWith('Gig') ? '10/100/1000' : '10/100BaseTX';
      rows.push(
        `${shortIfName(iface.name).padEnd(9)} ${(iface.description || '').slice(0, 18).padEnd(18)} ${st.padEnd(12)} ${vlanCol.padEnd(10)} ${dup.padEnd(7)} ${spd.padEnd(5)} ${media}`
      );
    }
    return rows.join('\n');
  }

  renderInterfacesTrunk() {
    const trunks = Object.values(this.interfaces).filter((i) => i.switchportMode === 'trunk');
    if (!trunks.length) return 'No trunk ports currently configured.';
    const rows = [
      'Port        Mode         Encapsulation  Status        Native vlan',
      '----------- ------------ -------------- ------------- -----------'
    ];
    for (const t of trunks) {
      rows.push(`${shortIfName(t.name).padEnd(11)} on           802.1q         trunking      ${t.trunkNativeVlan}`);
    }
    rows.push('\nPort        Vlans allowed on trunk');
    for (const t of trunks) {
      rows.push(`${shortIfName(t.name).padEnd(11)} ${t.trunkAllowedVlans === 'all' ? '1-4094' : t.trunkAllowedVlans}`);
    }
    return rows.join('\n');
  }

  renderPortSecuritySummary() {
    const secPorts = Object.values(this.interfaces).filter((i) => i.portSecurity);
    if (!secPorts.length) return 'Port Security is not enabled on any interface.';
    const rows = [
      'Secure Port  MaxSecureAddr  CurrentAddr  SecurityViolation  Security Action',
      '               (Count)        (Count)          (Count)',
      '---------------------------------------------------------------------------'
    ];
    for (const p of secPorts) {
      rows.push(
        `${shortIfName(p.name).padEnd(12)} ${String(p.portSecurityMax).padStart(13)}  ${String(p.secureMacs.length).padStart(11)}  ${String(p.violationCount).padStart(17)}  ${p.portSecurityViolation}`
      );
    }
    return rows.join('\n');
  }

  renderPortSecurityDetail(ifName) {
    const p = this.interfaces[ifName];
    if (!p) return '% Invalid interface.';
    return [
      `Port Security              : ${p.portSecurity ? 'Enabled' : 'Disabled'}`,
      `Port Status                : ${p.errDisabled ? 'Secure-shutdown' : (this.isInterfaceUp(p) ? 'Secure-up' : 'Secure-down')}`,
      `Violation Mode             : ${p.portSecurityViolation}`,
      `Maximum MAC Addresses      : ${p.portSecurityMax}`,
      `Total MAC Addresses        : ${p.secureMacs.length}`,
      `Sticky MAC Addresses       : ${p.portSecuritySticky ? p.secureMacs.length : 0}`,
      `Last Source Address:Vlan   : ${p.secureMacs[p.secureMacs.length - 1] || '0000.0000.0000'}:${p.accessVlan}`,
      `Security Violation Count   : ${p.violationCount}`
    ].join('\n');
  }

  renderMacTable() {
    const rows = [
      '          Mac Address Table',
      '-------------------------------------------',
      'Vlan    Mac Address       Type        Ports',
      '----    -----------       --------    -----'
    ];
    for (const e of this.macTable) {
      rows.push(`${String(e.vlan).padStart(4)}    ${e.mac.padEnd(17)} ${e.type.padEnd(11)} ${e.port}`);
    }
    rows.push(`Total Mac Addresses for this criterion: ${this.macTable.length}`);
    return rows.join('\n');
  }

  renderSingleInterface(iface) {
    const up = this.isInterfaceUp(iface);
    const st = iface.errDisabled ? 'err-disabled' : (!iface.adminUp ? 'administratively down' : (up ? 'up' : 'down'));
    return [
      `${iface.name} is ${st}, line protocol is ${up ? 'up' : 'down'}`,
      iface.description ? `  Description: ${iface.description}` : null,
      iface.ip ? `  Internet address is ${iface.ip}/${maskToCidr(iface.mask)}` : '  Internet protocol processing disabled',
      iface.encapDot1q ? `  Encapsulation 802.1Q Virtual LAN, Vlan ID ${iface.encapDot1q}.` : null,
      `  ${iface.duplex === 'auto' ? 'Full-duplex' : iface.duplex + '-duplex'}, ${iface.speed === 'auto' ? '1000Mb/s' : iface.speed + 'Mb/s'}`
    ].filter(Boolean).join('\n');
  }

  renderIpRoute() {
    const header = [
      'Codes: L - local, C - connected, S - static, O - OSPF, * - candidate default\n'
    ];
    const routes = this.getActiveRoutes();
    if (!routes.length) {
      return header.concat(['Gateway of last resort is not set', '(No active Layer 3 interfaces or routes)']).join('\n');
    }
    const def = routes.find((r) => r.code === 'S*');
    header.push(def ? `Gateway of last resort is ${def.nextHop} to network 0.0.0.0\n` : 'Gateway of last resort is not set\n');
    for (const r of routes) {
      if (r.code === 'C' || r.code === 'L') {
        header.push(`${r.code.padEnd(5)} ${r.dest}/${r.cidr} is directly connected, ${r.outIf}`);
      } else if (r.code.startsWith('S')) {
        const via = this.interfaces[r.nextHop] ? `is directly connected, ${r.nextHop}` : `[1/0] via ${r.nextHop}, ${r.outIf}`;
        header.push(`${r.code.padEnd(5)} ${r.dest}/${r.cidr} ${via}`);
      } else if (r.code === 'O') {
        header.push(`O     ${r.dest}/${r.cidr} [110/${r.cost}] via ${r.nextHop}, 00:04:12, ${r.outIf}`);
      }
    }
    return header.join('\n');
  }

  renderOspfNeighbors() {
    if (!this.ospf.processId) return '% OSPF process is not enabled.';
    const adjs = this._activeOspfAdjacencies();
    if (!adjs.length) return 'No active OSPF neighbors (verify interface is UP and covered by a "network" statement).';
    const rows = ['Neighbor ID     Pri   State           Dead Time   Address         Interface'];
    for (const a of adjs) {
      rows.push(`${(a.routerId || a.neighborIp).padEnd(15)}   1   FULL/DR         00:00:36    ${a.neighborIp.padEnd(15)} ${a.localIf}`);
    }
    return rows.join('\n');
  }

  renderNatTranslations() {
    if (!this.natTranslations.length) {
      return this.natRule
        ? 'NAT is configured; translation table is currently empty (send inside-to-outside traffic to populate).'
        : 'IP NAT is not configured.';
    }
    const rows = ['Pro Inside global          Inside local           Outside local          Outside global'];
    for (const t of this.natTranslations) {
      rows.push(
        `${t.proto.padEnd(3)} ${t.insideGlobal.padEnd(22)} ${t.insideLocal.padEnd(22)} ${t.outsideLocal.padEnd(22)} ${t.outsideGlobal}`
      );
    }
    return rows.join('\n');
  }

  renderAccessLists() {
    const list = Object.values(this.acls);
    if (!list.length) return 'No IP access lists configured.';
    const out = [];
    for (const acl of list) {
      out.push(`${acl.type === 'standard' ? 'Standard' : 'Extended'} IP access list ${acl.name}`);
      acl.rules.forEach((r, idx) => {
        out.push(`    ${(idx + 1) * 10} ${r.raw}${r.matches ? ` (${r.matches} matches)` : ''}`);
      });
    }
    return out.join('\n');
  }

  renderRunningConfig() {
    const maskPw = (pw) => (this.servicePasswordEncryption ? `7 0822455D0A16` : `0 ${pw}`);
    const out = [
      'Building configuration...',
      'Current configuration :',
      '!',
      'version 17.9',
      this.servicePasswordEncryption ? 'service password-encryption' : 'no service password-encryption',
      '!',
      `hostname ${this.hostname}`,
      '!'
    ];
    if (this.enableSecret) out.push(`enable secret 9 $9$ntwiHashValue99`);
    if (this.enablePassword) out.push(`enable password ${maskPw(this.enablePassword)}`);
    if (this.bannerMotd) out.push(`banner motd ^C${this.bannerMotd}^C`);

    if (this.kind === 'switch') {
      for (const v of Object.values(this.vlans).sort((a, b) => a.id - b.id)) {
        if (v.id === 1) continue;
        out.push('!', `vlan ${v.id}`, ` name ${v.name}`);
      }
    }

    for (const iface of Object.values(this.interfaces)) {
      out.push('!', `interface ${iface.name}`);
      if (iface.description) out.push(` description ${iface.description}`);
      if (iface.encapDot1q) out.push(` encapsulation dot1Q ${iface.encapDot1q}`);
      if (iface.ip && iface.mask) out.push(` ip address ${iface.ip} ${iface.mask}`);
      if (iface.natRole) out.push(` ip nat ${iface.natRole}`);
      if (iface.aclIn) out.push(` ip access-group ${iface.aclIn} in`);
      if (iface.aclOut) out.push(` ip access-group ${iface.aclOut} out`);
      if (this.kind === 'switch' && !iface.name.startsWith('Vlan')) {
        out.push(` switchport mode ${iface.switchportMode}`);
        if (iface.switchportMode === 'access' && iface.accessVlan !== 1) {
          out.push(` switchport access vlan ${iface.accessVlan}`);
        }
        if (iface.switchportMode === 'trunk') {
          if (iface.trunkNativeVlan !== 1) out.push(` switchport trunk native vlan ${iface.trunkNativeVlan}`);
          if (iface.trunkAllowedVlans !== 'all') out.push(` switchport trunk allowed vlan ${iface.trunkAllowedVlans}`);
        }
        if (iface.portSecurity) {
          out.push(' switchport port-security');
          if (iface.portSecurityMax !== 1) out.push(` switchport port-security maximum ${iface.portSecurityMax}`);
          if (iface.portSecurityViolation !== 'shutdown') out.push(` switchport port-security violation ${iface.portSecurityViolation}`);
          if (iface.portSecuritySticky) out.push(' switchport port-security mac-address sticky');
          iface.secureMacs.forEach((m) => out.push(` switchport port-security mac-address ${m}`));
        }
        if (iface.portfast) out.push(' spanning-tree portfast');
        if (iface.bpduguard) out.push(' spanning-tree bpduguard enable');
      }
      if (!iface.adminUp) out.push(' shutdown');
    }

    if (this.ipDefaultGateway) out.push('!', `ip default-gateway ${this.ipDefaultGateway}`);
    for (const sr of this.staticRoutes) {
      out.push(`ip route ${sr.dest} ${sr.mask} ${sr.nextHop}`);
    }
    if (this.natRule) {
      out.push(`ip nat inside source list ${this.natRule.acl} interface ${this.natRule.outInterface}${this.natRule.overload ? ' overload' : ''}`);
    }
    if (this.ospf.processId) {
      out.push('!', `router ospf ${this.ospf.processId}`);
      if (this.ospf.routerId) out.push(` router-id ${this.ospf.routerId}`);
      for (const p of this.ospf.passiveInterfaces) out.push(` passive-interface ${p}`);
      for (const n of this.ospf.networks) out.push(` network ${n.net} ${n.wildcard} area ${n.area}`);
    }
    for (const acl of Object.values(this.acls)) {
      out.push('!', `ip access-list ${acl.type} ${acl.name}`);
      for (const r of acl.rules) out.push(` ${r.raw}`);
    }
    out.push('!', 'line con 0');
    if (this.consolePassword) out.push(` password ${maskPw(this.consolePassword)}`);
    if (this.consoleLogin) out.push(' login');
    out.push('line vty 0 4');
    if (this.vtyPassword) out.push(` password ${maskPw(this.vtyPassword)}`);
    if (this.vtyLogin) out.push(' login');
    out.push('!', 'end');
    return out.join('\n');
  }
}

/**
 * Helper controller binding an IosDevice to DOM terminal elements with
 * Up/Down command history, Tab completion, inline `?` help, and callback hooks.
 */
export function bindIosTerminal({ device, outputEl, promptEl, inputEl, onCommand }) {
  const history = [];
  let histIdx = -1;

  function appendLine(text, kind = '') {
    if (!text && kind !== 'cmd') return;
    const div = document.createElement('div');
    if (kind) div.className = `ntwi-term-line--${kind}`;
    div.textContent = text;
    outputEl.appendChild(div);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function syncPrompt() {
    promptEl.textContent = device.getPrompt();
    const masked = device.mode === 'console-login' || device.mode === 'enable-auth';
    inputEl.type = masked ? 'password' : 'text';
  }

  function runCommand(raw, echo = true) {
    const promptBefore = device.getPrompt();
    const masked = device.mode === 'console-login' || device.mode === 'enable-auth';
    if (echo) {
      appendLine(`${promptBefore} ${masked ? '********' : raw}`, 'cmd');
    }
    if (raw.trim() && !masked) {
      history.push(raw);
      histIdx = history.length;
    }
    const res = device.execute(raw);
    if (res.output) {
      const cls = res.status === 'error' ? 'err' : (res.status === 'sys' ? 'sys' : (res.status === 'ok' ? '' : ''));
      appendLine(res.output, cls);
    }
    syncPrompt();
    if (onCommand) onCommand(raw, res, device);
    return res;
  }

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = inputEl.value;
      inputEl.value = '';
      runCommand(val, true);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      inputEl.value = device.tabComplete(inputEl.value);
    } else if (e.key === '?' && device.mode !== 'console-login' && device.mode !== 'enable-auth') {
      e.preventDefault();
      const partial = inputEl.value;
      appendLine(`${device.getPrompt()} ${partial}?`, 'cmd');
      appendLine(device.getContextHelp(partial), '');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length && histIdx > 0) {
        histIdx -= 1;
        inputEl.value = history[histIdx];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx < history.length - 1) {
        histIdx += 1;
        inputEl.value = history[histIdx];
      } else {
        histIdx = history.length;
        inputEl.value = '';
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (device.mode.startsWith('config')) {
        inputEl.value = '';
        runCommand('end', true);
      }
    }
  });

  syncPrompt();
  return { appendLine, syncPrompt, runCommand, clearOutput: () => { outputEl.innerHTML = ''; } };
}
