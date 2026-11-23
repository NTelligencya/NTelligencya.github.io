(function () {
  'use strict';

  var sats = [
    { id: 'sat1', x: 220, y: 146, code: 'SAT-B', next: 'SAT-C', islPoints: '220,146 338,132 456,132 596,142' },
    { id: 'sat2', x: 338, y: 132, code: 'SAT-C', next: 'SAT-D', islPoints: '338,132 456,132 596,142' },
    { id: 'sat3', x: 456, y: 132, code: 'SAT-D', next: 'SAT-B', islPoints: '456,132 596,142' }
  ];
  var activeIdx = 0;
  var laserHop = false;
  var geoCompare = false;

  var uplinkBeam = document.getElementById('uplinkBeam');
  var islBeam = document.getElementById('islBeam');
  var downlinkBeam = document.getElementById('downlinkBeam');
  var stormLayer = document.getElementById('stormLayer');
  var geoLayer = document.getElementById('geoLayer');

  var valSat = document.getElementById('valSat');
  var valWindow = document.getElementById('valWindow');
  var valLatency = document.getElementById('valLatency');
  var valPath = document.getElementById('valPath');
  var simCaptionLead = document.getElementById('simCaptionLead');
  var simCaptionBody = document.getElementById('simCaptionBody');
  var simModeLabel = document.getElementById('simModeLabel');

  var btnNextSat = document.getElementById('btnNextSat');
  var btnLaserHop = document.getElementById('btnLaserHop');
  var btnCompareGeo = document.getElementById('btnCompareGeo');

  function renderSim() {
    var current = sats[activeIdx];

    sats.forEach(function (s, idx) {
      var bus = document.getElementById(s.id + 'Bus');
      var lbl = document.getElementById(s.id + 'Label');
      if (idx === activeIdx) {
        bus.setAttribute('fill', '#1ac9c9');
        bus.setAttribute('stroke', '#f5f5f7');
        lbl.setAttribute('fill', '#4ddcdc');
        lbl.textContent = s.code + ' [ACTIVE]';
      } else if (laserHop && idx > activeIdx) {
        bus.setAttribute('fill', '#0b5555');
        bus.setAttribute('stroke', '#4ddcdc');
        lbl.setAttribute('fill', '#4ddcdc');
        lbl.textContent = s.code + ' [ISL HOP]';
      } else {
        bus.setAttribute('fill', '#17171b');
        bus.setAttribute('stroke', '#9b9ba0');
        lbl.setAttribute('fill', '#9b9ba0');
        lbl.textContent = s.code + ' (STANDBY)';
      }
    });

    var sat4Bus = document.getElementById('sat4Bus');
    var sat4Lbl = document.getElementById('sat4Label');

    uplinkBeam.setAttribute('x2', current.x);
    uplinkBeam.setAttribute('y2', current.y);

    if (laserHop) {
      islBeam.setAttribute('points', current.islPoints);
      islBeam.setAttribute('opacity', '1');
      downlinkBeam.setAttribute('x1', 596);
      downlinkBeam.setAttribute('y1', 142);
      stormLayer.setAttribute('opacity', '1');
      sat4Bus.setAttribute('fill', '#0b5555');
      sat4Bus.setAttribute('stroke', '#4ddcdc');
      sat4Lbl.setAttribute('fill', '#4ddcdc');
      sat4Lbl.textContent = 'SAT-E [LASER RELAY]';
    } else {
      islBeam.setAttribute('opacity', '0');
      downlinkBeam.setAttribute('x1', current.x);
      downlinkBeam.setAttribute('y1', current.y);
      stormLayer.setAttribute('opacity', '0');
      sat4Bus.setAttribute('fill', '#17171b');
      sat4Bus.setAttribute('stroke', '#9b9ba0');
      sat4Lbl.setAttribute('fill', '#9b9ba0');
      sat4Lbl.textContent = 'SAT-E (RELAY)';
    }

    geoLayer.setAttribute('opacity', geoCompare ? '1' : '0');

    if (geoCompare) {
      simModeLabel.textContent = '// mode: leo (550 km) vs geostationary (35,786 km)';
      valSat.textContent = current.code + ' vs GEO';
      valWindow.textContent = '2 to 4 min vs Fixed';
      valLatency.textContent = '30 ms vs ~600 ms';
      valPath.textContent = 'LEO Fleet vs Single GEO';
      simCaptionLead.textContent = 'Why Starlink needs thousands of low satellites: ';
      simCaptionBody.textContent = 'A geostationary satellite (such as NBN Sky Muster at 35,786 km) matches Earth\'s spin so one dish can point at one spot forever, at the cost of ~600 ms round-trip lag. Dropping down ~65 times closer to 550 km cuts lag to ~25 to 35 ms, so satellites whip across Darwin\'s sky and hand off continuously.';
    } else if (laserHop) {
      simModeLabel.textContent = '// mode: optical inter-satellite laser link (200 gbps isl)';
      valSat.textContent = current.code + ' -> SAT-E';
      valWindow.textContent = '1.6 to 4.0 min';
      valLatency.textContent = '28 to 40 ms';
      valPath.textContent = 'Dish -> Laser -> Gateway';
      simCaptionLead.textContent = 'Space-laser mesh hop: ';
      simCaptionBody.textContent = 'When a local gateway sits hundreds of kilometres south or under heavy Top End wet-season rain, ' + current.code + ' relays packets along the orbital plane at up to 200 Gbps via near-infrared laser to SAT-E, which drops the link into a clear Australian fibre gateway.';
    } else {
      simModeLabel.textContent = '// mode: active leo pass over darwin';
      valSat.textContent = current.code + ' (550 km LEO)';
      valWindow.textContent = '1.6 to 4.0 min';
      valLatency.textContent = '25 to 35 ms';
      valPath.textContent = 'Ku/Ka RF to AU Gateway';
      simCaptionLead.textContent = 'Active pass over Darwin: ';
      simCaptionBody.textContent = 'Residence 2\'s flat phased-array dish steers its radio beam electronically to ' + current.code + ' with zero moving parts. In roughly two to four minutes, it hands the connection seamlessly to ' + current.next + ' while staying completely outside Cyber City\'s internal VLANs.';
    }
  }

  btnNextSat.addEventListener('click', function () {
    activeIdx = (activeIdx + 1) % sats.length;
    geoCompare = false;
    btnCompareGeo.classList.remove('is-active');
    btnNextSat.classList.add('is-active');
    renderSim();
  });

  btnLaserHop.addEventListener('click', function () {
    laserHop = !laserHop;
    if (laserHop) {
      geoCompare = false;
      btnCompareGeo.classList.remove('is-active');
    }
    btnLaserHop.classList.toggle('is-active', laserHop);
    renderSim();
  });

  btnCompareGeo.addEventListener('click', function () {
    geoCompare = !geoCompare;
    if (geoCompare) {
      laserHop = false;
      btnLaserHop.classList.remove('is-active');
    }
    btnCompareGeo.classList.toggle('is-active', geoCompare);
    renderSim();
  });

  /* Also allow clicking SAT-B, SAT-C, SAT-D directly on the SVG */
  sats.forEach(function (s, idx) {
    var node = document.getElementById(s.id);
    if (node) {
      node.style.cursor = 'pointer';
      node.addEventListener('click', function () {
        activeIdx = idx;
        geoCompare = false;
        btnCompareGeo.classList.remove('is-active');
        btnNextSat.classList.add('is-active');
        renderSim();
      });
    }
  });

  var STORAGE_KEY = 'ntwi_cybercity_starlink_checks_v1';
  var listEl = document.getElementById('starlinkChecklist');
  var statusEl = document.getElementById('checklistStatus');
  var saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch (e) {
    saved = {};
  }

  var items = listEl.querySelectorAll('li[data-idx]');
  function updateChecklistCount() {
    var done = listEl.querySelectorAll('li.done').length;
    statusEl.textContent = '// visitor check-off: ' + done + ' of ' + items.length + ' explained';
  }

  items.forEach(function (li) {
    var idx = li.getAttribute('data-idx');
    if (saved[idx]) li.classList.add('done');
    li.addEventListener('click', function () {
      li.classList.toggle('done');
      saved[idx] = li.classList.contains('done');
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch (e) {}
      updateChecklistCount();
    });
  });

  updateChecklistCount();
  renderSim();
})();
