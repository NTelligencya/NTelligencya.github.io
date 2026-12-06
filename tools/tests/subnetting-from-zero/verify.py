"""Checks every number the page can produce against Python's ipaddress module.
Usage, from the repo root, after gen_cases.js has written /tmp/subnet-cases.json:
  python3 tools/tests/subnetting-from-zero/verify.py /tmp/subnet-cases.json simulations/networking/subnetting-from-zero/index.html"""
import json, sys, re, ipaddress as ipa

d = json.load(open(sys.argv[1]))
html = open(sys.argv[2], encoding='utf8').read()
fail = 0
def bad(*a):
    global fail; fail += 1
    if fail <= 25: print('FAIL', *a)

PRIVATE = [ipa.ip_network(n) for n in ('10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16')]
def is_private(net): return any(net.subnet_of(p) for p in PRIVATE)

# 1. Core calculation, all prefixes 8 to 30
for c in d['calc']:
    net = ipa.ip_network(f"{c['ip']}/{c['p']}", strict=False)
    hosts = (net.network_address + 1, net.broadcast_address - 1)
    exp = dict(mask=str(net.netmask), network=str(net.network_address), broadcast=str(net.broadcast_address),
               first=str(hosts[0]), last=str(hosts[1]), total=net.num_addresses, usable=net.num_addresses - 2)
    for k, v in exp.items():
        if c[k] != v: bad('calc', c['ip'], c['p'], k, c[k], v)
    idx = min(3, c['p'] // 8)
    mo = int(str(net.netmask).split('.')[idx]); block = 256 - mo
    ov = int(c['ip'].split('.')[idx])
    start = int(str(net.network_address).split('.')[idx]); end = int(str(net.broadcast_address).split('.')[idx])
    if (c['idx'], c['maskOct'], c['block'], c['octetValue'], c['blockStart'], c['blockEnd']) != (idx, mo, block, ov, start, end):
        bad('block', c)
print('calc cases checked:', len(d['calc']))

# 2. Smallest subnet for n hosts
for n, p in d['fit']:
    exp = next(32 - h for h in range(2, 25) if 2 ** h - 2 >= n)
    if p != exp: bad('fit', n, p, exp)
print('fit cases checked:', len(d['fit']))

# 3. Every arithmetic statement inside the written working
def check_arith(text, where):
    t = re.sub(r'2<sup>(\d+)</sup>', lambda m: str(2 ** int(m.group(1))) , text)   # powers of two become their value
    n = 0
    for code in re.findall(r'<code>(.*?)</code>', t):
        code = re.sub(r'(?<=\d),(?=\d{3})', '', code)
        if '=' not in code: continue
        left, right = [x.strip() for x in code.split('=')]
        try:
            if '÷' in left:
                a, b = [int(x) for x in left.split('÷')]; val = a // b
            elif '×' in left:
                a, b = [int(x) for x in left.split('×')]; val = a * b
            elif ' - ' in left:
                a, b = [int(x) for x in left.split(' - ')]; val = a - b
            elif '+' in left:
                val = sum(int(x) for x in left.split('+'))
            else:
                val = int(left)
            # "192 = 128 + 64" form
            rv = sum(int(x) for x in right.split('+'))
        except ValueError:
            bad('unparsed arithmetic', where, code); continue
        n += 1
        if val != rv: bad('arithmetic', where, code)
    # remainder statements: "<code>77 ÷ 4 = 19</code> remainder 1"
    for a, b, q, r in re.findall(r'<code>(\d+) ÷ (\d+) = (\d+)</code> remainder (\d+)', t):
        if int(a) != int(b) * int(q) + int(r) or int(r) >= int(b): bad('remainder', where, a, b, q, r)
    return n
arith = sum(check_arith(s, 'explorer step') for s in d['steps'])

# 4. Quiz questions
seen = set()
for q in d['questions']:
    p = q['data']['prefix']; net = ipa.ip_network(f"{q['data']['net']}/{p}")   # strict: must be a true network address
    site = ipa.ip_network(q['site'])
    host = ipa.ip_address(q['data']['host'])
    seen.add((q['sc'], q['seg'], q['type']))
    if not is_private(site): bad('site not RFC 1918', q['site'])
    if not net.subnet_of(site): bad('subnet outside site', q)
    if not (q['min'] <= q['data']['hosts'] <= q['max']): bad('device count outside range', q)
    if net.num_addresses - 2 < q['data']['hosts']: bad('subnet too small', q)
    if p < 30 and ipa.ip_network(f"{q['data']['net']}/{p+1}").num_addresses - 2 >= q['data']['hosts']: bad('subnet not smallest', q)
    if not (net.network_address < host < net.broadcast_address): bad('host not usable', q)
    t = q['type']
    if t in ('mask', 'fit'): exp = str(net.netmask)
    elif t == 'prefix': exp = str(p)
    elif t == 'hosts': exp = str(net.num_addresses - 2)
    elif t == 'block': exp = str(256 - int(str(net.netmask).split('.')[min(3, p // 8)]))
    elif t == 'network': exp = str(ipa.ip_network(f"{host}/{p}", strict=False).network_address)
    elif t == 'broadcast': exp = str(ipa.ip_network(f"{host}/{p}", strict=False).broadcast_address)
    elif t == 'member':
        addr = ipa.ip_address(q['data']['addr'])
        exp = 'yes' if addr in net else 'no'
        if not is_private(ipa.ip_network(f"{addr}/32")): bad('log address not private', q)
        if addr not in site: bad('log address outside site', q)
    if q['answer'] != exp: bad('answer', t, q['data'], q['answer'], exp)
    if q['selfCheck'] is not True: bad('checkAnswer rejects its own answer', q)
    # numbers quoted in the prompt must match the data
    for cidr in re.findall(r'<code>(\d+\.\d+\.\d+\.\d+)/(\d+)</code>', q['prompt']):
        if int(cidr[1]) != p: bad('prompt prefix', q)
    arith += sum(check_arith(s, 'quiz step ' + t) for s in q['steps'])
    # every dotted address in the working must be private, and the final answer must appear in it
    for a in re.findall(r'\d+\.\d+\.\d+\.\d+', ' '.join(q['steps'])):
        if not a.startswith('255.') and not is_private(ipa.ip_network(a + '/32')): bad('non-private address in working', a)
    if t != 'member' and q['answerText'] not in re.sub(r'<[^>]+>', '', ' '.join(q['steps'])): bad('answer missing from working', q)
print('quiz questions checked:', len(d['questions']), '| scenario x segment x type combinations:', len(seen))
print('arithmetic statements in working checked:', arith)
mem = [q for q in d['questions'] if q['type'] == 'member']
print('membership answers yes/no:', sum(q['answer'] == 'yes' for q in mem), sum(q['answer'] == 'no' for q in mem))
from collections import Counter
print('prefixes used in drills:', dict(sorted(Counter(q['data']['prefix'] for q in d['questions']).items())))

# 5. Addresses typed into the page source (examples drawn by code still start from typed values)
static = re.sub(r'/\* ==== CORE START[\s\S]*?CORE END ==== \*/', '', html)
for a in sorted(set(re.findall(r"(?<!section )(?<![\d.])(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})(?:/(\d+))?", static))):
    ip = ipa.ip_address(a[0])
    ok = a[0].startswith('255.') or is_private(ipa.ip_network(a[0] + '/32'))
    print('  typed address in page:', a[0] + ('/' + a[1] if a[1] else ''), 'private or mask' if ok else 'NOT PRIVATE')
    if not ok: bad('typed address not private', a)
for sc in d['scenarios']:
    if not is_private(ipa.ip_network(sc['site'])): bad('scenario site', sc['id'])

print('FAILURES:', fail)
sys.exit(1 if fail else 0)
