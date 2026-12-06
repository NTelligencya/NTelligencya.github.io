# Subnetting from Zero

Page: `/simulations/networking/subnetting-from-zero/index.html`
Built 7 December 2026. Last changed 7 December 2026.

## What it teaches and for whom

Takes a student from no knowledge of binary or IP addressing to working out subnet masks, block sizes, host counts, network addresses and broadcast addresses by hand. Written for anyone learning networking, from a first-time student to a lecturer refreshing the skill. Each step says why the number matters on a real network, with the security reasons carried through to the drills.

## What it covers

**What subnetting is and why we use it**

- What an IP address is; what a network and a router are.
- Binary and the octet, with an eight-bit builder (select bits or type a number from 0 to 255).
- The address as 32 bits (figure: `192.168.10.37` in decimal and binary).
- What a subnet mask does (figure: address and mask with network and host parts marked).
- Why networks are divided: broadcast traffic, separating groups of devices, boundaries for firewall rules (figure: one shared clinic network compared with three subnets).
- Why the numbers matter for security: a rule written against the wrong range (table), a mask one bit too wide, a mask nobody can read.
- The RFC 1918 private ranges (table).

**How the calculation works**

- CIDR notation and prefix length.
- Prefix explorer: address fields and a prefix slider (/8 to /30). Mask in binary and dotted decimal, block size, addresses, usable hosts, network, broadcast, first and last host, and a strip of blocks in the octet where the mask changes all update together.
- The method in six steps, rewritten live for the explorer's values: write the mask, find the block size, find the network address, find the broadcast address, count the hosts, read the host range.
- The seven values a partly filled mask octet can hold (table).
- Why the network and broadcast addresses cannot be given to hosts; /31 and /32 noted as special cases and left out.
- Prefix reference table, /16 to /30.

**Quiz drills**

- Four practice sets: masks and prefixes; block size and host counts; network, broadcast and which subnet; all question types.
- Eight question types: mask from prefix, prefix from mask, smallest mask for a number of devices, usable hosts, block size, network address, broadcast address, and whether a logged address is inside a subnet.
- Every question shows the situation, why the engineer is doing the job, and why the numbers matter for security there. The working appears after each answer, in the same steps as the method.
- The score is kept in memory for the visit only. Nothing is stored.

## Data and where it came from

- No external data. Every address, mask, block size and count on the page is calculated in the browser by the code between `/* ==== CORE START ====` and `/* ==== CORE END ==== */`.
- The nine drill scenarios are fictional: Stringybark Bay Health Clinic (East Arnhem Land), Ironwood Shire Council depot (Katherine), Woollybutt Lodge (near Kakadu), Spinifex Flat School (Tennant Creek), Barkly Ridge Mine (the Barkly), Mudskipper Freight (Darwin port), a CDU TAFE networking lab (Darwin), Desert Rose Art Centre (near Alice Springs) and Kensington Pride Packing Shed (Humpty Doo). The names were invented for this tool. CDU TAFE is real; its lab addressing here is invented.
- All addresses are in the RFC 1918 private ranges.

## Sources

All are RFCs published by the RFC Editor (rfc-editor.org). Titles and dates were checked on 7 December 2026.

- RFC 791, Internet Protocol, September 1981 (address is four octets, 32 bits).
- RFC 826, An Ethernet Address Resolution Protocol, November 1982 (broadcast request for an address).
- RFC 919, Broadcasting Internet Datagrams, October 1984 (local broadcasts are not forwarded).
- RFC 950, Internet Standard Subnetting Procedure, August 1985 (the address mask).
- RFC 1122, Requirements for Internet Hosts, Communication Layers, October 1989, section 3.2.1.3 (host numbers of all 0 bits and all 1 bits).
- RFC 1918, Address Allocation for Private Internets, February 1996, section 3 (private ranges).
- RFC 3021, Using 31-Bit Prefixes on IPv4 Point-to-Point Links, December 2000.
- RFC 4632, Classless Inter-domain Routing (CIDR), August 2006, section 3.1 (prefix notation).

## How to edit the content

- **Drill scenarios:** the `SCENARIOS` array in `index.html`, between `/* ==== SCENARIO BANK ====` and `/* ==== END SCENARIO BANK ==== */`. Each scenario has `place`, `site` (the private block it draws from), `who` (the situation), `segments` (each with a `label`, a `min` and `max` number of devices, and a `job` sentence) and three `risk` sentences. `risk.mask` shows with mask, prefix and host-count questions; `risk.rule` with block size, network and broadcast questions; `risk.log` with "is this address inside" questions. Do not type addresses or masks; the code works them out from `site`, `min` and `max`.
- **Question wording and working:** `buildQuestion` and the `step...` functions in the same block.
- **Practice sets:** the `LEVELS` array in the second script block.
- **Fixed examples:** `drawStaticFigures` holds the three typed starting values (`192.168.10.37`, `10.20.30.0/26` and the RFC 1918 blocks). Everything shown from them is calculated.
- **Prose:** plain HTML in the three `<section class="part">` blocks.

## Checking the numbers after an edit

From the repo root:

```
node tools/tests/subnetting-from-zero/gen_cases.js simulations/networking/subnetting-from-zero/index.html > /tmp/subnet-cases.json
python3 tools/tests/subnetting-from-zero/verify.py /tmp/subnet-cases.json simulations/networking/subnetting-from-zero/index.html
```

The first command runs the page's own calculation code in Node. The second checks every result against Python's `ipaddress` module: all prefixes from /8 to /30, 300 generated questions for each scenario, segment and question type, and every arithmetic statement in the written working. It must end with `FAILURES: 0`.

## Links in and out

- In: card in the Networking group of `/simulations/index.html`.
- Out: `../04-ip-calculator.html` (IPv4 CIDR, Binary and VLSM Workbench) as the practice calculator; the simulation catalogue; the site home page; the eight RFC pages.

## Technical notes

- Single file, no external JavaScript, no timers, no storage. Works from `file://`. The only external request is the Google Fonts stylesheet; without it the page falls back to system fonts.
- Styles are inline and use the same tokens as `simulations/networking/shared/ntwi-net.css`, limited to teal, steel blue, sage and mint.
- Network and host bits are told apart by underline style (solid or dashed) and by label, not by colour alone.
