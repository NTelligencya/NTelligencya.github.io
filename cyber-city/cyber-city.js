(function () {
  'use strict';

  var STATIONS = {
    port: {
      id: 'port',
      name: 'Port of Darwin',
      zone: 'Vital OT',
      zoneKey: 'ot',
      subnet: '10.10.1.0/24 (VLAN 101)',
      address: 'PLC 10.10.1.20 · HMI 10.10.1.10',
      summary: 'Supply chain crane model, with a boom gate and navigation lights driven by OpenPLC over Modbus TCP on the dedicated OT backbone switch.',
      hardware: 'Raspberry Pi 4 running OpenPLC + SG90 boom gate servo + status LEDs; wired to TP-Link TL-SG108E OT backbone switch.',
      weakness: 'Before hardening, the university zone can reach TCP port 502 (Modbus has no authentication); one pymodbus coil write opens the boom gate.',
      control: 'Default-deny on the city firewall, PLC host firewall allowing only HMI 10.10.1.10, Suricata alert on unauthorised Modbus, and physical OT isolation plinth.',
      code: '# Attacker test (before): open boom gate coil 1 on TCP 502\npython3 -c "from pymodbus.client import ModbusTcpClient; c=ModbusTcpClient(\'10.10.1.20\'); c.write_coil(1, True)"\n\n# Blue team host rule on Port PLC (accept HMI only)\nsudo nft add rule inet filter input tcp dport 502 ip saddr != 10.10.1.10 drop',
      img: 'assets/trotec%20city%20models/port-of-darwin-mockup.png',
      imgCaption: '3 mm MDF Port of Darwin OpenPLC shed, SG90 boom gate, and STS gantry crane (port-of-darwin-mockup.png).',
      svgCut: 'assets/Laser%20files/port-of-darwin-high-fidelity.svg',
      svgLabel: 'Download port-of-darwin-high-fidelity.svg',
      pageUrl: 'port-of-darwin/index.html',
      pageLabel: 'Open Port of Darwin Page'
    },
    power: {
      id: 'power',
      name: 'Power and Water (Bagot Rd Tower)',
      zone: 'Vital OT',
      zoneKey: 'ot',
      subnet: '10.10.3.0/24 (VLAN 103)',
      address: 'PLC 10.10.3.20',
      summary: 'Iconic Bagot Road water tower, pump house, and street-light feed that every other zone in Cyber City depends on.',
      hardware: 'Raspberry Pi 4 with OpenPLC driving three tank-level LEDs, pump output, and optional street-light relay.',
      weakness: 'Unauthenticated Modbus register writes on port 502 if OT segmentation is absent; critical-customer dependency across all zones.',
      control: 'OT backbone isolation (ASD CI Fortify), host firewalling on the controller, and offline golden SD card image for rapid rebuild.',
      code: '# CI Fortify check: verify OT backbone stays operational when uplink plinth is pulled\nping -c 2 10.10.3.20',
      img: 'assets/trotec%20city%20models/iconic-watertower-bagot-rd.jpeg',
      imgCaption: 'Unpainted and painted 3 mm MDF Bagot Road iconic water tower (iconic-watertower-bagot-rd.jpeg).',
      svgCut: 'assets/Laser%20files/watertower-high-fidelity.svg',
      svgLabel: 'Download watertower-high-fidelity.svg',
      pageUrl: 'power-and-water/index.html',
      pageLabel: 'Open Power and Water Page'
    },
    hospital: {
      id: 'hospital',
      name: 'Royal Darwin Hospital',
      zone: 'Vital OT',
      zoneKey: 'ot',
      subnet: '10.10.4.0/24 (VLAN 104)',
      address: 'PLC 10.10.4.20',
      summary: 'Emergency tower, St John ambulance bay, and backup generator changeover controller that must operate even when the city network is down.',
      hardware: 'Raspberry Pi 4 with OpenPLC driving a mains/generator changeover relay that rests on backup power, and Emergency canopy indicator LEDs.',
      weakness: 'Exposed Modbus TCP coils before zone isolation; teaches fail-safe local generator changeover.',
      control: 'Isolated VLAN 104 on the OT backbone switch; local automatic transfer logic independent of external network links.',
      code: '# Check Modbus TCP exposure from inside Vital OT vs Community\nnmap -p 502 10.10.4.20',
      img: 'assets/trotec%20city%20models/Royal-Darwin-Hospital.jpeg',
      imgCaption: 'Unpainted and painted 3 mm MDF Royal Darwin Hospital and St John Ambulance model (Royal-Darwin-Hospital.jpeg).',
      svgCut: 'assets/Laser%20files/hospital-high-fidelity.svg',
      svgLabel: 'Download hospital-high-fidelity.svg',
      pageUrl: 'royal-darwin-hospital/index.html',
      pageLabel: 'Open Royal Darwin Hospital Page'
    },
    bus: {
      id: 'bus',
      name: 'Darwinbus & Airport Transit',
      zone: 'Vital OT',
      zoneKey: 'ot',
      subnet: '10.10.5.0/24 (VLAN 105) & 10.10.2.0/24 (VLAN 102)',
      address: 'Signals PLC 10.10.5.20 · Runway PLC 10.10.2.20',
      summary: 'Route 111 Darwinbus, traffic signal intersections, and shared civil/Defence airport runway lighting.',
      hardware: 'Laser-cut 150 x 55 x 60 mm 3 mm MDF Darwinbus (5 mm headlight LED holes, 12 mm floor cable port) + OpenPLC signal controller.',
      weakness: 'Traffic signals must fail to flashing amber or safe all-red, never conflicting green; shared runway creates a Defence dependency.',
      control: 'Hardware-interlocked safe state in PLC ladder logic plus OT backbone segmentation.',
      code: '# Regenerate parametric Darwinbus 3 mm MDF SVG cut sheet\ncd "cyber-city/assets/Laser files/Generator" && python3 gen.py',
      img: 'assets/trotec%20city%20models/bus.jpeg',
      imgCaption: '3 mm MDF finger-jointed Route 111 Darwinbus model (bus.jpeg), ready for Trotec test cut.',
      svgCut: 'assets/Laser%20files/bus-high-fidelity.svg',
      svgLabel: 'Download bus-high-fidelity.svg',
      pageUrl: 'darwinbus-and-airport/index.html',
      pageLabel: 'Open Darwinbus & Airport Page'
    },
    core: {
      id: 'core',
      name: 'Network Core & OT Isolation Point',
      zone: 'Network Equipment',
      zoneKey: 'mgmt',
      subnet: '10.99.0.0/24 (VLAN 999)',
      address: 'Firewall 10.99.0.1 · OT Switch .2 · Core Switch .3',
      summary: 'Four-box spine south of the Stuart Highway: OT backbone switch, physical OT isolation plinth, Linux nftables firewall, and shared core switch.',
      hardware: 'TP-Link TL-SG108E (OT), TP-Link TL-SG116E (Core), 4-NIC Linux firewall PC, and labelled single-cable OT isolation plinth.',
      weakness: 'Government (Parliament/Police) and Community (University/Shopping) intentionally share the core switch via 802.1Q VLANs, contrasted against Defence on its own firewall port.',
      control: 'Default-deny nftables ruleset, mirror ports feeding Suricata at the SOC, and one-cable physical OT isolation (ASD CI Fortify).',
      code: '# Inspect live zone-to-zone firewall rules and watch blocked University-to-OT probes\nsudo nft list ruleset\nsudo journalctl -kf | grep "UNI-to-OT"',
      img: 'assets/trotec%20city%20models/Hwy-signs.png',
      imgCaption: '3 mm MDF laser-engraved Stuart Highway distance signs along the network spine (Hwy-signs.png).',
      svgCut: 'assets/Laser%20files/hwy-signs-high-fidelity.svg',
      svgLabel: 'Download hwy-signs-high-fidelity.svg',
      pageUrl: 'network-core/index.html',
      pageLabel: 'Open Network Core Page'
    },
    datacentre: {
      id: 'datacentre',
      name: 'Data Centre & Cable Landing Station',
      zone: 'Data and Cloud',
      zoneKey: 'cloud',
      subnet: '10.40.1.0/24 (VLAN 401) & BMS 10.10.6.0/24 (VLAN 106)',
      address: 'BMS 10.10.6.20 · CLS 203.0.113.250 / 198.51.100.1',
      summary: 'Split facility housing city colocation/backups in Data and Cloud (Orange), cooling BMS in Vital OT (Pink), and the subsea cable landing station to overseas.',
      hardware: 'Windowless 3 mm MDF tower with rack LEDs, DS18B20 temperature sensor, 5 V cooling fan, red over-temp alarm, and physical overseas subsea cable.',
      weakness: 'Plain-text HTTP vendor cooling dashboard allowing an attacker or hijacked vendor session to switch hall cooling off.',
      control: 'Move BMS dashboard behind city CA HTTPS + jump-host MFA, isolate VLAN 106 from VLAN 401, and fit independent thermal cutout.',
      code: '# Pull the subsea cable at 203.0.113.250 <-> 198.51.100.1 to test sovereign local continuity\nping -c 3 198.51.100.20',
      img: 'assets/trotec%20city%20models/data-centre.jpeg',
      imgCaption: 'Unpainted and painted 3 mm MDF Darwin Data Centre tower (data-centre.jpeg).',
      svgCut: 'assets/Laser%20files/data-centre-high-fidelity.svg',
      svgLabel: 'Download data-centre-high-fidelity.svg',
      pageUrl: 'data-centre/index.html',
      pageLabel: 'Open Data Centre Page'
    },
    defence: {
      id: 'defence',
      name: 'Defence Base',
      zone: 'Government and Defence',
      zoneKey: 'gov',
      subnet: '10.20.1.0/24 (Dedicated Firewall Port)',
      address: 'DC 10.20.1.10 · Gate Sensor 10.20.1.30',
      summary: 'Hardened enclave on its own physical firewall interface (not on the shared core switch), with a PIR gatehouse sensor and car park where Jordan parks the EV ute.',
      hardware: 'Gatehouse Pi Zero 2 WH with an HC-SR501 PIR motion sensor, dedicated switch inside HQ, and domain controller VM. Extension, not in the basic build: boom gate servo and Stage B camera on a Pi 5.',
      weakness: 'Network perimeter blocks external scans, so exposure arrives physically via Jordan\'s paired connected EV ute in the base car park (ISM-2099/2100/2101).',
      control: 'Dedicated physical switch and firewall port, syslog forwarding to SOC 10.20.9.10, and PSPF/ISM connected-vehicle mobile device policy.',
      code: '# Defence gate PIR event forwarded to SOC rsyslog (UDP 514)\nlogger -n 10.20.9.10 -P 514 "DEF-GATE: motion triggered at 10.20.1.30"',
      img: 'assets/trotec%20city%20models/defence-base-gate-mockup.png',
      imgCaption: '3 mm MDF Defence Base guardhouse, PIR mount, boom gate, and Stage B EV camera post (defence-base-gate-mockup.png).',
      svgCut: 'assets/Laser%20files/defence-base-gate-high-fidelity.svg',
      svgLabel: 'Download defence-base-gate-high-fidelity.svg',
      pageUrl: 'defence-base/index.html',
      pageLabel: 'Open Defence Base Page'
    },
    parliament: {
      id: 'parliament',
      name: 'NT Parliament House & Police',
      zone: 'Government and Defence',
      zoneKey: 'gov',
      subnet: '10.20.3.0/24 (VLAN 203) & 10.20.2.0/24 (VLAN 202)',
      address: 'Print/File Server 10.20.3.10',
      summary: 'Government offices and police station intentionally sharing the core switch with Community VLANs so students compare 802.1Q separation against physical separation.',
      hardware: '180 x 100 x 80 mm laser-cut Parliament House (houses a Raspberry Pi 4 on M2.5 mounts running a CUPS PDF print server) + MDF Police Hilux utility.',
      weakness: 'Shared core switch invites VLAN-hopping checks if trunk native VLANs or tagging are misconfigured; unrestricted CUPS printer share.',
      control: 'Tagged-only 802.1Q trunk with unused ports disabled on a dummy VLAN, default-deny firewalling, and group-restricted CUPS printing.',
      code: '# Scan from University toward Parliament & Police VLANs to verify trunk + firewall isolation\nnmap -sS 10.20.2.0/24 10.20.3.0/24',
      img: 'assets/trotec%20city%20models/parliament-house.jpeg',
      imgCaption: '3 mm MDF NT Parliament House model (parliament-house.jpeg), paired with public-building-high-fidelity.svg.',
      svgCut: 'assets/Laser%20files/public-building-high-fidelity.svg',
      svgLabel: 'Download public-building-high-fidelity.svg',
      svgCut2: 'assets/Laser%20files/police-vehicle-high-fidelity.svg',
      svgLabel2: 'Download police-vehicle-high-fidelity.svg',
      pageUrl: 'parliament-and-police/index.html',
      pageLabel: 'Open Parliament & Police Page'
    },
    soc: {
      id: 'soc',
      name: 'Security Operations Centre (SOC)',
      zone: 'Government and Defence',
      zoneKey: 'gov',
      subnet: '10.20.9.0/24 (VLAN 209)',
      address: 'SOC Log & IDS Host 10.20.9.10',
      summary: 'The laptop beside the board collecting rsyslog (UDP 514) and watching switch mirror ports via Suricata, plus an honest lesson in what it cannot see.',
      hardware: 'Wall-of-screens MDF facade + Linux SOC laptop with two IP-less USB Ethernet capture adapters plugged into OT and Core mirror ports.',
      weakness: 'Blind to traffic that never crosses city switches: Jordan\'s connected EV on 4G/5G and Residence 2\'s Starlink link never appear on SOC mirror ports.',
      control: 'Six custom Suricata rules (unauthorised Port/Supermarket Modbus, plain-text BMS login, dangerous defrost setpoint) + passive receive-only capture NICs.',
      code: '# Watch live Suricata alerts across both mirrored switches\ntail -f /var/log/suricata/fast.log',
      img: 'assets/trotec%20city%20models/data-centre.jpeg',
      imgCaption: 'Monitored city infrastructure feeding rsyslog and mirrored switch frames to 10.20.9.10.',
      svgCut: null,
      pageUrl: 'soc/index.html',
      pageLabel: 'Open SOC Page'
    },
    university: {
      id: 'university',
      name: 'Charles Darwin University',
      zone: 'Community',
      zoneKey: 'comm',
      subnet: '10.30.1.0/24 (VLAN 301) & DMZ 10.30.10.0/24 (VLAN 310)',
      address: 'Web DMZ 10.30.10.10 · AP 10.30.1.2 · RADIUS 10.30.1.5',
      summary: 'Open, busy campus network serving the city\'s public website and campus Wi-Fi, acting as the red team\'s initial foothold.',
      hardware: 'Laser-cut CDU entrance sign + campus building, Wi-Fi access point, nginx web VM, and FreeRADIUS server.',
      weakness: 'Starts with plain HTTP login (passwords readable via ARP poisoning/Wireshark) before migrating to HTTPS signed by the city CA and WPA2-Enterprise.',
      control: 'Screened DMZ subnet (VLAN 310), city-CA TLS certificate on nginx, FreeRADIUS 802.1X Wi-Fi authentication, and strict firewall block toward OT/Defence.',
      code: '# Verify HTTPS certificate chain issued by the Cyber City internal CA\nopenssl s_client -connect 10.30.10.10:443 -showcerts',
      img: 'assets/trotec%20city%20models/Uni-front-entrance.png',
      imgCaption: 'Laser-cut and engraved 3 mm MDF Charles Darwin University entrance sign (Uni-front-entrance.png).',
      svgCut: 'assets/Laser%20files/cdu-entrance-sign-high-fidelity.svg',
      svgLabel: 'Download cdu-entrance-sign-high-fidelity.svg',
      pageUrl: 'university/index.html',
      pageLabel: 'Open University & DMZ Page'
    },
    shopping: {
      id: 'shopping',
      name: 'Casuarina Square & Supermarket Refrigeration',
      zone: 'Community',
      zoneKey: 'comm',
      subnet: '10.30.2.0/24 (VLAN 302) -> Segmented 10.30.3.0/24 (VLAN 303)',
      address: 'Supervisor 10.30.2.30 -> 10.30.3.10 · Case 10.30.3.20',
      summary: 'Retail precinct and cold-chain freezer cabinet modelled on the October/November 2026 supermarket refrigeration attacks.',
      hardware: 'Pi 4 supervisor + two Pi Zero 2 WH controllers, DS18B20 temperature sensors, relay + 5 V compressor fan, defrost resistor heater, and independent alarm.',
      weakness: 'Port 8081 forwarded from public 203.0.113.2 with factory credentials and flat shop/fridge VLAN 302, allowing dangerous Modbus register 3 defrost writes.',
      control: 'Delete port forward, split refrigeration onto VLAN 303, enforce engineering limits on the case controller, and fit an out-of-band temperature alarm.',
      code: '# Red team external scan (before): discover exposed refrigeration supervisor on port 8081\nnmap -p 8000-8100 203.0.113.2',
      img: 'assets/trotec%20city%20models/shopping-centre.jpeg',
      imgCaption: 'Unpainted and painted 3 mm MDF Casuarina Square entrance and 4WD model (shopping-centre.jpeg).',
      svgCut: 'assets/Laser%20files/shopping-centre-high-fidelity.svg',
      svgLabel: 'Download shopping-centre-high-fidelity.svg',
      pageUrl: 'casuarina-and-supermarket/index.html',
      pageLabel: 'Open Casuarina & Supermarket Page'
    },
    carousel: {
      id: 'carousel',
      name: 'Waterfront Motorised Carousel',
      zone: 'Community',
      zoneKey: 'comm',
      subnet: '10.30.4.0/24 (VLAN 304)',
      address: 'Carousel Pi 4 Controller 10.30.4.20',
      summary: 'Hands-on 140 mm laser-cut fairground ride introducing GPIO outputs, button inputs, stepper motor drivers, OT segmentation, and physical emergency stops.',
      hardware: 'Raspberry Pi 4 + 28BYJ-48 5 V stepper motor & ULN2003 driver (GPIO 17,18,27,22), 4x PWM LEDs (GPIO 5,6,13,19), 3x buttons (GPIO 23,24,25), and physical power E-stop.',
      weakness: 'Remote start web page placed directly on the kiosk office network allows any office host to spin the ride at full speed.',
      control: 'Move ride controller off the office VLAN onto dedicated VLAN 304 and fit a hardwired power-cut emergency stop independent of software.',
      code: '# Smooth PWM LED + 28BYJ-48 stepper foundation using gpiozero\nfrom gpiozero import PWMLED, Button\nleds = [PWMLED(p) for p in (5, 6, 13, 19)]',
      img: 'assets/trotec%20city%20models/carosel2.png',
      imgCaption: 'Unpainted and painted 3 mm MDF Darwin Waterfront saltwater crocodile carousel and Tickets booth (carosel2.png), paired with the 792 x 492 mm waterfront-carousel-high-fidelity.svg sheet.',
      svgCut: 'assets/Laser%20files/waterfront-carousel-high-fidelity.svg',
      svgLabel: 'Download waterfront-carousel-high-fidelity.svg',
      pageUrl: 'waterfront-carousel/index.html',
      pageLabel: 'Open Motorised Carousel Lab'
    },
    residences: {
      id: 'residences',
      name: 'Residences 1 to 3 (Home Networks & Shodan)',
      zone: 'Outside the City Network',
      zoneKey: 'out',
      subnet: '192.168.1.0/24 each -> WAN 203.0.113.11, .12, .13',
      address: 'Res 1 .11 · Res 2 .12 · Res 3 .13 (Exposed Camera)',
      summary: 'Three Darwin tropical homes outside the city network teaching why NAT hides devices by accident rather than protecting them, and how one port forward lands on Shodan.',
      hardware: 'Three OpenWrt travel routers, three Pi Zero 2 WH smart devices, HC-SR501 front-door PIR + buzzer at Residence 1, and exposed camera bracket at Residence 3.',
      weakness: 'Residence 3 forwards an external port straight to a camera still using its factory login; Nmap across 203.0.113.11-13 exposes Residence 3 immediately.',
      control: 'Remove the port forward, disable UPnP, and replace factory credentials; all three homes safely reuse 192.168.1.0/24 behind separate NAT routers.',
      code: '# "What would Shodan see?" scan from the lab internet side\nnmap -sV 203.0.113.11-13',
      img: 'assets/trotec%20city%20models/home1.jpeg',
      imgCaption: 'Laser-cut 3 mm MDF Darwin elevated tropical residence on the workbench (home1.jpeg).',
      svgCut: 'assets/Laser%20files/home1-verandah-house-high-fidelity.svg',
      svgLabel: 'Download home1-verandah-house-high-fidelity.svg',
      pageUrl: 'residences-and-vendor/index.html',
      pageLabel: 'Open Residences & Vendor Page'
    },
    starlink: {
      id: 'starlink',
      name: 'Starlink LEO Satellite Internet (Residence 2)',
      zone: 'Outside the City Network',
      zoneKey: 'out',
      subnet: '192.168.1.0/24 -> CGNAT -> 203.0.113.12',
      address: '5 to 7 Ceiling LEO Cutouts (~550 km Shell)',
      summary: 'Purely demonstrative Top End connectivity station for school groups: a miniature Dishy on Residence 2\'s tin roof linking to ceiling-suspended LEO cutouts.',
      hardware: 'Two-piece slot-fit 3 mm MDF Starlink LEO cutouts (170 x 40 mm solar sail + 112 x 42 mm deck) on clear nylon monofilament + 18 x 12 mm rooftop Dishy.',
      weakness: 'None seeded: purely authentic NT infrastructure explainer. Bonus contrast: Starlink CGNAT blocks inbound port forwarding by default.',
      control: 'Demonstrates electronic phased-array beam steering (no motor), 1.6 to 4 minute LEO handoffs across Darwin\'s 110 degree cone, and 200 Gbps space lasers to AU fibre.',
      code: '# Normal home traceroute from Residence 2 across NAT/CGNAT to Cyber City public firewall\nping -c 4 203.0.113.1\ntraceroute 203.0.113.1',
      img: 'assets/trotec%20city%20models/home2.jpeg',
      imgCaption: 'Residence 2 elevated Darwin stilt house (home2.jpeg), paired with starlink-satellites-high-fidelity.svg.',
      svgCut: 'assets/Laser%20files/home2-stilt-house-high-fidelity.svg',
      svgLabel: 'Download home2-stilt-house-high-fidelity.svg',
      svgCut2: 'assets/Laser%20files/starlink-satellites-high-fidelity.svg',
      svgLabel2: 'Download starlink-satellites-high-fidelity.svg',
      pageUrl: 'starlink-satellite/index.html',
      pageLabel: 'Open Starlink LEO Interactive Page'
    },
    vendor: {
      id: 'vendor',
      name: 'Vendor Remote Access',
      zone: 'Outside the City Network',
      zoneKey: 'out',
      subnet: '203.0.113.50 -> WireGuard Jump Host',
      address: 'Contractor Tunnel wg0 (Off Until Approved)',
      summary: 'Third-party maintenance path for the port crane, data centre cooling, and supermarket refrigeration aligned to ASD Essentials for OT (PRO-20, PRO-13, DET-04, RES-03).',
      hardware: 'Contractor laptop VM on the internet side connecting through a time-limited WireGuard tunnel to a single MFA jump server (ISM-1387).',
      weakness: 'In the "before" city, an always-on flat VPN drops a compromised vendor account straight into Vital OT.',
      control: 'Tunnel disabled by default; when enabled for a ticket, terminates in a jump zone requiring key + phishing-resistant MFA, scoped to one asset and logged.',
      code: '# Emergency disconnect (ASD Essentials for OT RES-03)\nsudo wg-quick down wg0',
      img: 'assets/trotec%20city%20models/data-centre.jpeg',
      imgCaption: 'Controlled third-party maintenance path into Data Centre and Vital OT controllers.',
      svgCut: null,
      pageUrl: 'residences-and-vendor/index.html',
      pageLabel: 'Open Residences & Vendor Page'
    },
    ev: {
      id: 'ev',
      name: 'Connected EV Ute',
      zone: 'Outside the City Network',
      zoneKey: 'out',
      subnet: '203.0.113.60 (4G/5G) -> Overseas Cloud 198.51.100.20',
      address: 'MQTT 1883/8883 · Internal CAN Bus 500 kbit/s (ID 0x2A0)',
      summary: 'Jordan\'s connected ute reporting GPS, paired work-phone contacts, cabin photo, and mic audio overseas while parked at the Defence base, unlocking on remote command.',
      hardware: 'Pi Zero 2 WH head unit + Camera + USB mic, three Arduino ECUs with MCP2515 CAN modules (500 kbit/s), SG90 door-lock servo, and Pi 4 CAN HAT bench.',
      weakness: 'Plain-text MQTT/HTTP uploads to 198.51.100.20, unsigned remote UNLOCK commands, unfiltered Gateway ECU, and unauthenticated CAN bus frames.',
      control: 'ISM-2099/2100/2101 & PSPF 13.10.3 policy (no government phone pairing), TLS on port 8883, signed commands with replay protection, and Gateway ECU allow-listing.',
      code: '# Overseas cloud command that unlocks Jordan\'s ute while parked at Defence (before fix)\nmosquitto_pub -h 198.51.100.20 -t "ev/EVU-0417/cmd" -m "UNLOCK"',
      img: 'assets/trotec%20city%20models/ev-ute.jpeg',
      imgCaption: '3 mm MDF dual-cab Connected EV ute on the workbench (ev-ute.jpeg); interactive 5-stop lab linked below.',
      svgCut: 'assets/Laser%20files/connected-ev-ute-high-fidelity.svg',
      svgLabel: 'Download connected-ev-ute-high-fidelity.svg',
      pageUrl: 'connected-ev/index.html',
      pageLabel: 'Open Connected EV Interactive Lab'
    }
  };

  var ZONE_COLORS = {
    ot: '#f472b6',
    gov: '#a78bfa',
    comm: '#60a5fa',
    cloud: '#fb923c',
    mgmt: '#facc15',
    out: '#f5f5f7'
  };

  var activeStationId = 'ev';
  var activeView = 'physical';

  var inspZoneDot = document.getElementById('inspZoneDot');
  var inspZoneName = document.getElementById('inspZoneName');
  var inspTitle = document.getElementById('inspTitle');
  var inspSubnet = document.getElementById('inspSubnet');
  var inspAddress = document.getElementById('inspAddress');
  var inspSummary = document.getElementById('inspSummary');
  var inspHardware = document.getElementById('inspHardware');
  var inspWeakness = document.getElementById('inspWeakness');
  var inspControl = document.getElementById('inspControl');
  var inspCode = document.getElementById('inspCode');
  var inspImg = document.getElementById('inspImg');
  var inspImgCaption = document.getElementById('inspImgCaption');
  var inspActions = document.getElementById('inspActions');

  function renderInspector(id) {
    var st = STATIONS[id] || STATIONS.ev;
    activeStationId = st.id;

    inspZoneDot.style.background = ZONE_COLORS[st.zoneKey] || '#f5f5f7';
    inspZoneName.textContent = st.zone + ' · ' + st.subnet;
    inspTitle.textContent = st.name;
    inspSubnet.textContent = st.subnet;
    inspAddress.textContent = st.address;
    inspSummary.textContent = st.summary;
    inspHardware.textContent = st.hardware;
    inspWeakness.textContent = st.weakness;
    inspControl.textContent = st.control;
    inspCode.textContent = st.code;
    inspImg.setAttribute('src', st.img);
    inspImg.setAttribute('alt', st.name + ' 3 mm MDF model');
    inspImgCaption.textContent = '// ASSET: ' + st.imgCaption;
    if (st.photoStem) {
      (function (expectedId, stem, label) {
        var aliases = stem === 'waterfront-carousel' ? ['waterfront-carousel', 'crocodile-carousel', 'image2'] : [stem];
        var exts = ['.jpeg', '.jpg', '.png', '.webp'];
        var list = [];
        aliases.forEach(function (a) { exts.forEach(function (e) { list.push({ file: a + e, url: 'assets/trotec%20city%20models/' + encodeURIComponent(a) + e }); }); });
        (function tryExt(idx) {
          if (idx >= list.length) return;
          var candidate = list[idx].url;
          var p = new Image();
          p.onload = function () {
            if (activeStationId === expectedId) {
              inspImg.setAttribute('src', candidate);
              inspImgCaption.textContent = '// ASSET: 3 mm MDF workbench model (' + list[idx].file + ').';
            }
          };
          p.onerror = function () { tryExt(idx + 1); };
          p.src = candidate;
        })(0);
      })(st.id, st.photoStem, st.name);
    }

    while (inspActions.firstChild) {
      inspActions.removeChild(inspActions.firstChild);
    }

    if (st.pageUrl) {
      var pageBtn = document.createElement('a');
      pageBtn.className = 'btn btn-primary';
      pageBtn.setAttribute('href', st.pageUrl);
      pageBtn.textContent = st.pageLabel || 'Open Interactive Station';
      inspActions.appendChild(pageBtn);
    }

    if (st.svgCut) {
      var svgBtn = document.createElement('a');
      svgBtn.className = 'btn btn-download';
      svgBtn.setAttribute('href', st.svgCut);
      svgBtn.setAttribute('download', '');
      svgBtn.textContent = st.svgLabel || 'Download Trotec SVG';
      inspActions.appendChild(svgBtn);
    }

    if (st.svgCut2) {
      var svgBtn2 = document.createElement('a');
      svgBtn2.className = 'btn btn-download';
      svgBtn2.setAttribute('href', st.svgCut2);
      svgBtn2.setAttribute('download', '');
      svgBtn2.textContent = st.svgLabel2 || 'Download Companion SVG';
      inspActions.appendChild(svgBtn2);
    }

    document.querySelectorAll('[data-station]').forEach(function (el) {
      var match = el.getAttribute('data-station') === st.id;
      el.classList.toggle('is-selected', match);
    });
  }

  /* Two tabs on one page. A hash opens the tab that holds its target, so #models and
     older links such as #model-catalogue both land in the right place. With no script, both tabs show. */
  function showTab(name) {
    document.querySelectorAll('[data-tabpanel]').forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-tabpanel') !== name;
    });
    document.querySelectorAll('[data-tablink]').forEach(function (link) {
      if (link.getAttribute('data-tablink') === name) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function openFromHash() {
    var id = location.hash.slice(1);
    var target = id ? document.getElementById(id) : null;
    var panel = target && target.closest('[data-tabpanel]');
    if (!id || panel) showTab(panel ? panel.getAttribute('data-tabpanel') : 'city');
    if (panel === target && panel) window.scrollTo({ top: 0, behavior: 'instant' });
    else if (panel) target.scrollIntoView({ behavior: 'instant' });
  }

  document.querySelectorAll('[data-tablink]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      showTab(link.getAttribute('data-tablink'));
    });
  });
  window.addEventListener('hashchange', openFromHash);
  window.addEventListener('popstate', openFromHash);

  document.querySelectorAll('[data-station]').forEach(function (el) {
    el.addEventListener('click', function () {
      var id = el.getAttribute('data-station');
      renderInspector(id);
      /* The gallery cards sit on the other tab, so bring the map tab forward first */
      if (el.classList.contains('station-card-select')) {
        history.pushState(null, '', '#stationInspector');
        showTab('city');
      }
      var inspEl = document.getElementById('stationInspector');
      if (inspEl && el.classList.contains('station-card-select')) {
        inspEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  /* Map mode switcher: Physical / VLANs / CI Fortify Isolation */
  var viewNote = document.getElementById('mapViewNote');
  var isolationBanner = document.getElementById('isolationBanner');
  var otTrunkLine = document.getElementById('otTrunkLine');
  var subseaLine = document.getElementById('subseaLine');

  function setMapView(mode) {
    activeView = mode;
    document.querySelectorAll('[data-mapview]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-mapview') === mode);
    });

    if (mode === 'vlan') {
      if (otTrunkLine) otTrunkLine.setAttribute('stroke-dasharray', 'none');
      if (otTrunkLine) otTrunkLine.setAttribute('opacity', '1');
      if (subseaLine) subseaLine.setAttribute('opacity', '1');
      if (isolationBanner) isolationBanner.setAttribute('opacity', '0');
      viewNote.textContent = '// VLAN VIEW (10.ZONE.SITE.0/24): Vital OT sits on dedicated TL-SG108E hardware (VLANs 101-106); Defence uses a dedicated firewall port; Parliament, Police, University, Shopping, and Data Hall share the TL-SG116E core switch on tagged 802.1Q VLANs.';
    } else if (mode === 'fortify') {
      if (otTrunkLine) otTrunkLine.setAttribute('stroke-dasharray', '2,8');
      if (otTrunkLine) otTrunkLine.setAttribute('opacity', '0.25');
      if (subseaLine) subseaLine.setAttribute('opacity', '0.3');
      if (isolationBanner) isolationBanner.setAttribute('opacity', '1');
      viewNote.textContent = '// ASD CI FORTIFY ISOLATION ACTIVE: Single cable at the OT Isolation Plinth unplugged and WireGuard wg0 downed. Port crane, Bagot Rd water tower, Royal Darwin Hospital generator, and Darwinbus signals continue running locally on the OT backbone.';
    } else {
      if (otTrunkLine) otTrunkLine.setAttribute('stroke-dasharray', '6,4');
      if (otTrunkLine) otTrunkLine.setAttribute('opacity', '1');
      if (subseaLine) subseaLine.setAttribute('opacity', '1');
      if (isolationBanner) isolationBanner.setAttribute('opacity', '0');
      viewNote.textContent = '// PHYSICAL BOARD & DEPENDENCIES: Power & Water feeds all sites; Port supplies Defence; Airport shares its runway with Defence; Residence 2 links overhead via 5 to 7 ceiling Starlink cutouts; Connected EV reports overseas via the Cable Landing Station.';
    }
  }

  document.querySelectorAll('[data-mapview]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setMapView(btn.getAttribute('data-mapview'));
    });
  });

  /* Zone filter on gallery cards */
  document.querySelectorAll('[data-zonefilter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var z = btn.getAttribute('data-zonefilter');
      document.querySelectorAll('[data-zonefilter]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      document.querySelectorAll('.asset-card[data-zone]').forEach(function (card) {
        var show = (z === 'all') || (card.getAttribute('data-zone') === z);
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* Zone filter on 4-column Laser-Cut & Model Assembly Catalogue */
  document.querySelectorAll('[data-catfilter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var z = btn.getAttribute('data-catfilter');
      document.querySelectorAll('[data-catfilter]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      var shown = 0;
      document.querySelectorAll('.cat-row[data-catzone]').forEach(function (row) {
        var show = (z === 'all') || (row.getAttribute('data-catzone') === z);
        row.style.display = show ? '' : 'none';
        if (show) shown++;
      });
      var countEl = document.getElementById('catRowCount');
      if (countEl) {
        countEl.textContent = '// showing ' + shown + ' of 17 laser-cut city elements';
      }
    });
  });

  /* Persistent Cyber City build & learning checklist */
  var CHECK_KEY = 'ntwi_cybercity_hub_checklist_v1';
  var checkListEl = document.getElementById('hubChecklist');
  var checkStatusEl = document.getElementById('hubChecklistStatus');
  var savedChecks = {};
  try {
    savedChecks = JSON.parse(localStorage.getItem(CHECK_KEY) || '{}');
  } catch (e) {
    savedChecks = {};
  }

  if (checkListEl) {
    var lis = checkListEl.querySelectorAll('li[data-idx]');
    var updateCount = function () {
      var done = checkListEl.querySelectorAll('li.done').length;
      checkStatusEl.textContent = '// build & security progress: ' + done + ' of ' + lis.length + ' verified';
    };
    lis.forEach(function (li) {
      var k = li.getAttribute('data-idx');
      if (savedChecks[k]) li.classList.add('done');
      li.addEventListener('click', function () {
        li.classList.toggle('done');
        savedChecks[k] = li.classList.contains('done');
        try {
          localStorage.setItem(CHECK_KEY, JSON.stringify(savedChecks));
        } catch (e) {}
        updateCount();
      });
    });
    updateCount();
  }

  setMapView('physical');
  renderInspector('ev');
  openFromHash();
  /* Pictures and fonts that arrive late move the page, so settle on the target once more after loading,
     unless the reader has already started to scroll. */
  var readerMoved = false;
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (type) {
    window.addEventListener(type, function () { readerMoved = true; }, { once: true, passive: true });
  });
  window.addEventListener('load', function () {
    if (location.hash && !readerMoved) setTimeout(openFromHash, 60);
  });
})();
