(function () {
  'use strict';

  var STOPS = [
    {
      idx: 0,
      name: 'Stop 1: Residence 2 (Howard Springs Fringe)',
      time: '07:15:00',
      lat: '-12.4824',
      lon: '131.0412',
      speed: 0,
      img: '../assets/trotec%20city%20models/home2.jpeg',
      imgCaption: 'Stop 1 at Residence 2 (home2.jpeg): Jordan pairs a work phone with the new EV ute in the driveway.',
      event: 'Jordan pairs a work phone over Bluetooth before backing out of Residence 2. Contacts and recent message previews sync into the head unit.',
      leakPhone: 'Work contact list (48 Defence & contractor numbers) + calendar preview uploaded to 198.51.100.20:8000',
      leakMedia: 'Driveway cabin snapshot + 5s mic sample uploaded over plain HTTP'
    },
    {
      idx: 1,
      name: 'Stop 2: Charles Darwin University Car Park',
      time: '07:31:20',
      lat: '-12.3721',
      lon: '130.8689',
      speed: 0,
      img: '../assets/trotec%20city%20models/Uni-front-entrance.png',
      imgCaption: 'Stop 2 at CDU campus (Uni-front-entrance.png): telemetry continues over 4G independent of campus Wi-Fi.',
      event: 'Jordan drops off equipment at CDU. Even without joining campus Wi-Fi, the ute\'s built-in 4G modem publishes MQTT location packets every 3 seconds.',
      leakPhone: 'Paired phone identifier "Jordan work" tagged on every GPS coordinate',
      leakMedia: 'Hands-free call metadata and 5s cabin audio clip uploaded in plain text'
    },
    {
      idx: 2,
      name: 'Stop 3: Stuart Highway & Port Approach',
      time: '07:44:05',
      lat: '-12.4634',
      lon: '130.8456',
      speed: 62,
      img: '../assets/trotec%20city%20models/Hwy-signs.png',
      imgCaption: 'Stop 3 along the Stuart Highway corridor (Hwy-signs.png) passing the Port supply route.',
      event: 'Cruising past the Stuart Highway signage toward the Port and Defence precinct. Repeating this route daily builds an exact contractor pattern-of-life.',
      leakPhone: 'Route timing correlation linking Residence 2, CDU, and Port corridor',
      leakMedia: 'Continuous speed and heading stream over unencrypted MQTT port 1883'
    },
    {
      idx: 3,
      name: 'Stop 4: Defence Base Gatehouse',
      time: '07:52:10',
      lat: '-12.4288',
      lon: '130.8920',
      speed: 5,
      img: '../assets/trotec%20city%20models/police-vehicle.jpeg',
      imgCaption: 'Stop 4 at the hardened Government & Defence perimeter (police-vehicle.jpeg fleet aesthetic).',
      event: 'Gate PIR sensor (10.20.1.30) logs the arrival to the SOC, while the ute simultaneously uploads a gatehouse photo and GPS fix to 198.51.100.20.',
      leakPhone: 'Arrival timestamp at restricted Defence perimeter tied to "Jordan work"',
      leakMedia: 'Cabin camera frame looking past the gatehouse + pass-check conversation audio'
    },
    {
      idx: 4,
      name: 'Stop 5: Defence Base Car Park (Remote Unlock)',
      time: '07:56:40',
      lat: '-12.4295',
      lon: '130.8944',
      speed: 0,
      img: '../assets/trotec%20city%20models/data-centre.jpeg',
      imgCaption: 'Stop 5 parked inside Defence: traffic crosses the Cable Landing Station (data-centre.jpeg) to 198.51.100.20 without touching Defence switches.',
      event: 'Parked inside the base. The Defence firewall blocks external scans, and the SOC sees nothing on its mirror ports, yet the overseas broker has a live command channel straight into the ute.',
      leakPhone: 'Exact internal parking bay coordinates + paired work phone presence',
      leakMedia: 'Ready to receive remote MQTT topic ev/EVU-0417/cmd -> USB serial -> CAN ID 0x2A0'
    }
  ];

  var state = {
    stopIdx: 0,
    ismPolicy: false,   // ISM-2099, 2100, 2101
    tlsMqtt: false,     // Port 8883 TLS
    signedCmd: false,   // Signed command + anti-replay
    canFilter: false,   // Gateway ECU allow-list
    cablePulled: false, // Subsea CLS unplugged
    doorUnlocked: false
  };

  var elStopTitle = document.getElementById('evStopTitle');
  var elStopEvent = document.getElementById('evStopEvent');
  var elStopImg = document.getElementById('evStopImg');
  var elStopCap = document.getElementById('evStopCap');
  var elMqttLog = document.getElementById('evMqttLog');
  var elExposure = document.getElementById('evExposure');
  var elDoorStatus = document.getElementById('evDoorStatus');
  var elCmdResult = document.getElementById('evCmdResult');

  function render() {
    var s = STOPS[state.stopIdx];
    elStopTitle.textContent = s.name + ' (' + s.time + ')';
    elStopEvent.textContent = s.event;
    elStopImg.setAttribute('src', s.img);
    elStopCap.textContent = '// MODEL SCENE: ' + s.imgCaption;

    document.querySelectorAll('[data-stop]').forEach(function (btn) {
      btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-stop'), 10) === state.stopIdx);
    });

    var phoneField = state.ismPolicy ? 'null (ISM-2099: work phone never paired)' : '"Jordan work"';
    var jsonLine = '{"vehicle_id": "EVU-0417", "time": "' + s.time + '", "lat": ' + s.lat + ', "lon": ' + s.lon + ', "speed_kmh": ' + s.speed + ', "paired_phone": ' + phoneField + '}';

    if (state.cablePulled) {
      elMqttLog.textContent = '// SUBSEA CABLE UNPLUGGED AT 203.0.113.250 <-> 198.51.100.1\nConnection to overseas broker 198.51.100.20 timed out.\nLocal CAN bus (500 kbit/s): ONLINE. Ute continues driving normally.';
      elExposure.textContent = 'Overseas link severed at the Cable Landing Station. Zero packets reach 198.51.100.20, while local driving controls keep working.';
    } else if (state.tlsMqtt) {
      elMqttLog.textContent = '// WIRESHARK CAPTURE ON 203.0.113.60 -> 198.51.100.20:8883 (TLS 1.3)\n[Encrypted Application Data: 184 bytes]\n\n// Manufacturer server still receives:\n' + jsonLine;
      elExposure.textContent = state.ismPolicy
        ? 'Wire eavesdroppers see encrypted TLS bytes only, and ISM-2099/2100/2101 kept work contacts and sensitive conversations out of the cabin. Note: the manufacturer still learns vehicle GPS unless mobile connectivity is disabled.'
        : 'TLS hides traffic from local packet capture on the wire, yet the overseas manufacturer server still receives ' + s.leakPhone + '. Policy (ISM-2099/2100/2101) is required alongside encryption.';
    } else {
      elMqttLog.textContent = '// PLAIN-TEXT MQTT PUBLISH ON PORT 1883 (ev/EVU-0417/telemetry)\n' + jsonLine + '\n\n// HTTP POST 198.51.100.20:8000\n' + (state.ismPolicy ? 'Cabin conversation held outside vehicle (ISM-2101); no work phone synced (ISM-2099).' : s.leakPhone + ' | ' + s.leakMedia);
      elExposure.textContent = state.ismPolicy
        ? 'ISM-2099/2100/2101 prevented work phone contacts and classified talk entering the ute, though vehicle GPS still crosses port 1883 in plain text.'
        : 'HIGH EXPOSURE: Anyone capturing on the mobile/ISP path AND the overseas server reads GPS, ' + s.leakPhone + ', cabin photo, and microphone audio.';
    }

    elDoorStatus.textContent = state.doorUnlocked ? 'SG90 SERVO: UNLOCKED (0x2A0#00)' : 'SG90 SERVO: LOCKED (0x2A0#0F)';
    elDoorStatus.style.color = state.doorUnlocked ? '#f472b6' : '#4ddcdc';
  }

  document.querySelectorAll('[data-stop]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.stopIdx = parseInt(btn.getAttribute('data-stop'), 10);
      state.doorUnlocked = false;
      elCmdResult.textContent = '// Ready: click "Send Overseas UNLOCK" to test the command pipeline at this stop.';
      render();
    });
  });

  function bindToggle(btnId, key) {
    var b = document.getElementById(btnId);
    b.addEventListener('click', function () {
      state[key] = !state[key];
      b.classList.toggle('is-active', state[key]);
      state.doorUnlocked = false;
      render();
    });
  }

  bindToggle('togIsm', 'ismPolicy');
  bindToggle('togTls', 'tlsMqtt');
  bindToggle('togSig', 'signedCmd');
  bindToggle('togCan', 'canFilter');
  bindToggle('togCable', 'cablePulled');

  document.getElementById('btnRemoteUnlock').addEventListener('click', function () {
    if (state.cablePulled) {
      state.doorUnlocked = false;
      elCmdResult.textContent = 'BLOCKED (Physical): Subsea cable at 203.0.113.250 is unplugged; 198.51.100.20 cannot reach the ute.';
    } else if (state.signedCmd) {
      state.doorUnlocked = false;
      elCmdResult.textContent = 'BLOCKED (Authentication): Unsigned / replayed mosquitto_pub rejected by head unit signature & nonce check.';
    } else if (state.canFilter) {
      state.doorUnlocked = false;
      elCmdResult.textContent = 'BLOCKED (Gateway ECU): Head unit received "UNLOCK", but Gateway Arduino dropped unauthorized CAN ID 0x2A0 from infotainment serial.';
    } else {
      state.doorUnlocked = true;
      elCmdResult.textContent = 'DOOR UNLOCKED: Topic ev/EVU-0417/cmd -> USB serial 115200 -> Gateway ECU -> CAN 2A0#0000000000000000 -> Door SG90 servo turned to unlock.';
    }
    render();
  });

  render();
})();
