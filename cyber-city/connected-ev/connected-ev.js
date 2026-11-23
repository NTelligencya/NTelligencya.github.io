(function () {
  'use strict';

  var STOPS = [
    {
      idx: 0,
      name: 'Stop 1: Residence 2 Driveway',
      time: '07:30:00',
      lat: '-12.3790',
      lon: '130.8760',
      speed: 0,
      ismControl: 'ISM-2099 (Bluetooth phone pairing)',
      socNote: 'SOC Mirror Taps: 0 EV packets (4G outside city switches)',
      img: '../assets/trotec%20city%20models/home2.jpeg',
      imgCaption: 'Stop 1 at Residence 2 (home2.jpeg): Jordan pairs a work phone over Bluetooth before backing out.',
      event: 'Jordan pairs a work phone over Bluetooth in the Residence 2 driveway. Contacts, call history, and calendar previews sync into the Pi Zero 2 WH head unit.',
      leakPhone: 'Work contact list (48 Defence & contractor numbers) synced on pair_phone and POSTed to 198.51.100.20:8000',
      leakMedia: 'Initial ignition GPS fix (-12.3790, 130.8760) published to ev/EVU-0417/telemetry'
    },
    {
      idx: 1,
      name: 'Stop 2: Charles Darwin University Car Park',
      time: '07:41:00',
      lat: '-12.3720',
      lon: '130.8690',
      speed: 0,
      ismControl: 'ISM-2100 (Cabin & perimeter optical capture)',
      socNote: 'SOC Mirror Taps: 0 EV packets (ute uses built-in 4G, not CDU Wi-Fi)',
      img: '../assets/trotec%20city%20models/Uni-front-entrance.png',
      imgCaption: 'Stop 2 at CDU car park (Uni-front-entrance.png): cabin_photo event uploads over 4G.',
      event: 'Jordan pauses at the CDU campus car park. Camera Module 3 triggers a cabin/windscreen snapshot (`cabin_photo`) and uploads it over 4G without ever touching campus VLAN 301.',
      leakPhone: 'Paired device ID "Jordan_Work" attached to campus stop coordinates',
      leakMedia: 'JPEG frame from Camera Module 3 uploaded over plain HTTP to 198.51.100.20:8000/upload'
    },
    {
      idx: 2,
      name: 'Stop 3: Port of Darwin Corridor',
      time: '07:58:00',
      lat: '-12.4690',
      lon: '130.8480',
      speed: 40,
      ismControl: 'ISM-2101 (Hands-free cabin audio)',
      socNote: 'SOC Mirror Taps: 0 EV packets (cellular path bypasses OT & Core switches)',
      img: '../assets/trotec%20city%20models/Hwy-signs.png',
      imgCaption: 'Stop 3 passing Stuart Highway / Port approach (Hwy-signs.png) at 40 km/h.',
      event: 'Driving past the Port of Darwin supply corridor at 40 km/h, Jordan takes a hands-free work call. The OTG USB microphone (`plughw:1,0`) captures a 5-second voice-assistant audio sample (`cabin_audio`).',
      leakPhone: 'Active call metadata + daily commute pattern linking Residence 2, CDU, and Port',
      leakMedia: '5s WAV clip from USB mic (`cabin_audio`) POSTed to 198.51.100.20:8000'
    },
    {
      idx: 3,
      name: 'Stop 4: Defence Base Gatehouse (Dual Detection)',
      time: '08:25:00',
      lat: '-12.4150',
      lon: '130.8770',
      speed: 5,
      ismControl: 'ISM-2100 & Dual Detection Contrast',
      socNote: 'SOC sees Gate PIR UDP 514 (10.20.1.30), yet 0 EV 4G packets!',
      img: '../assets/trotec%20city%20models/police-vehicle.jpeg',
      imgCaption: 'Stop 4 at Defence Base gatehouse (08:25:00): physical PIR logs to SOC while 4G GPS streams overseas.',
      event: 'Approaching the Defence gatehouse at 5 km/h. Gate PIR (`10.20.1.30`) sends UDP 514 syslog to SOC (`10.20.9.10`), while the ute simultaneously streams gatehouse coordinates to Overseas (`198.51.100.20`).',
      leakPhone: 'Restricted Defence gate arrival timestamp correlated with "Jordan_Work"',
      leakMedia: 'Gatehouse pass-check audio & camera frame sent via 203.0.113.250 Subsea CLS'
    },
    {
      idx: 4,
      name: 'Stop 5: Defence Base Car Park (Remote Unlock & CAN)',
      time: '08:27:00',
      lat: '-12.4152',
      lon: '130.8772',
      speed: 0,
      ismControl: 'ISM-2099 to ISM-2101 + Remote Actuation',
      socNote: 'SOC Mirror Taps: 0 packets (inbound MQTT UNLOCK arrives over 4G)',
      img: '../assets/trotec%20city%20models/data-centre.jpeg',
      imgCaption: 'Stop 5 parked inside Defence (-12.4152, 130.8772): live overseas MQTT -> CAN 0x2A0 channel.',
      event: 'Parked inside the hardened Defence enclave (`10.20.1.0/24`). External scans against Defence fail completely, yet the ute holds an outbound 4G MQTT subscription to `ev/EVU-0417/cmd` on `198.51.100.20`.',
      leakPhone: 'Internal Defence car park bay coordinates + paired phone presence',
      leakMedia: 'Subscribed to ev/EVU-0417/cmd -> /dev/ttyUSB0 (115200) -> Gateway ECU -> CAN ID 0x2A0'
    }
  ];

  var state = {
    stopIdx: 0,
    ismPolicy: false,
    tlsMqtt: false,
    signedCmd: false,
    canFilter: false,
    cablePulled: false,
    doorUnlocked: false
  };

  var elStopTitle = document.getElementById('evStopTitle');
  var elStopEvent = document.getElementById('evStopEvent');
  var elStopImg = document.getElementById('evStopImg');
  var elStopCap = document.getElementById('evStopCap');
  var elMqttLog = document.getElementById('evMqttLog');
  var elExposure = document.getElementById('evExposure');
  var elDoorStatus = document.getElementById('evDoorStatus');
  var elSocNote = document.getElementById('evSocNote');
  var elServoHorn = document.getElementById('evServoHorn');
  var elCmdResult = document.getElementById('evCmdResult');

  function render() {
    var s = STOPS[state.stopIdx];
    elStopTitle.textContent = s.name + ' (' + s.time + ')';
    elStopEvent.textContent = s.event;
    elStopImg.setAttribute('src', s.img);
    elStopCap.textContent = '// MODEL SCENE: ' + s.imgCaption;
    elSocNote.textContent = s.socNote;

    document.querySelectorAll('[data-stop]').forEach(function (btn) {
      btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-stop'), 10) === state.stopIdx);
    });

    var phoneField = state.ismPolicy ? 'null' : '"Jordan_Work"';
    var jsonLine = '{"vehicle_id":"EVU-0417","time":"' + s.time + '","lat":' + s.lat + ',"lon":' + s.lon + ',"speed_kmh":' + s.speed + ',"paired_phone":' + phoneField + '}';

    if (state.cablePulled) {
      elMqttLog.textContent =
        '// SUBSEA CABLE UNPLUGGED AT CLS 203.0.113.250 <-> 198.51.100.1\n' +
        'MQTT broker 198.51.100.20: unreachable (timeout)\n' +
        'can0 (500 kbit/s): (000.004) can0 3B0#00' + (s.speed < 16 ? '0' : '') + s.speed.toString(16).toUpperCase() + '000000000000 [Local ECU bus normal]';
      elExposure.textContent = 'Subsea link physically disconnected at the Data Centre CLS. Zero telemetry reaches 198.51.100.20, while local CAN bus driving and dashboard gauges keep operating.';
    } else if (state.tlsMqtt) {
      elMqttLog.textContent =
        '// TRANSIT CAPTURE ON 203.0.113.60 -> 198.51.100.20:8883 (TLS 1.3)\n' +
        'Application Data: [192 bytes encrypted via Cyber City CA]\n\n' +
        '// DECODED ON OVERSEAS BROKER 198.51.100.20:\n' + jsonLine;
      elExposure.textContent = state.ismPolicy
        ? 'Transit sniffing is blocked by TLS 8883, and ' + s.ismControl + ' kept work phone contacts and sensitive cabin talk out of the ute. Note: the overseas broker itself still receives vehicle GPS coordinates.'
        : 'TLS 8883 hides packets from local Wireshark capture, yet the overseas broker still receives ' + s.leakPhone + '. Apply ' + s.ismControl + ' alongside encryption.';
    } else {
      elMqttLog.textContent =
        '// CLEARTEXT MQTT PUBLISH 198.51.100.20:1883 (ev/EVU-0417/telemetry)\n' +
        jsonLine + '\n\n' +
        '// CLEARTEXT HTTP POST 198.51.100.20:8000\n' +
        (state.ismPolicy ? 'No work phone paired; cabin audio/photo disabled under ' + s.ismControl + '.' : s.leakPhone + '\n' + s.leakMedia);
      elExposure.textContent = state.ismPolicy
        ? s.ismControl + ' prevented work phone contacts and classified talk entering the cabin, though GPS coordinates still cross port 1883 in cleartext.'
        : 'FULL EXPOSURE (' + s.ismControl + '): Transit eavesdroppers AND 198.51.100.20 read GPS, ' + s.leakPhone + ', and cabin media.';
    }

    if (state.doorUnlocked) {
      elDoorStatus.textContent = 'SG90 D6: UNLOCKED (90 deg · 0x2A0#00)';
      elDoorStatus.style.color = '#f472b6';
      if (elServoHorn) {
        elServoHorn.setAttribute('x2', '52');
        elServoHorn.setAttribute('y2', '26');
        elServoHorn.setAttribute('stroke', '#f472b6');
      }
    } else {
      elDoorStatus.textContent = 'SG90 D6: LOCKED (0 deg · 0x2A0#0F)';
      elDoorStatus.style.color = '#59e0df';
      if (elServoHorn) {
        elServoHorn.setAttribute('x2', '30');
        elServoHorn.setAttribute('y2', '6');
        elServoHorn.setAttribute('stroke', '#1ac9c9');
      }
    }
  }

  document.querySelectorAll('[data-stop]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.stopIdx = parseInt(btn.getAttribute('data-stop'), 10);
      state.doorUnlocked = false;
      elCmdResult.textContent = '// Ready: test either an Overseas MQTT UNLOCK or a local CAN bus replay below.';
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
      elCmdResult.textContent = 'BLOCKED (Subsea CLS Unplugged): 198.51.100.20 cannot reach 203.0.113.60 across the severed subsea cable.';
    } else if (state.signedCmd) {
      state.doorUnlocked = false;
      elCmdResult.textContent = 'BLOCKED (Signed Nonce Check): Head unit rejected unsigned mosquitto_pub on ev/EVU-0417/cmd.';
    } else if (state.canFilter) {
      state.doorUnlocked = false;
      elCmdResult.textContent = 'BLOCKED (Gateway ECU Allow-List): Pi Zero received "UNLOCK", but Gateway Arduino dropped serial actuation toward CAN ID 0x2A0.';
    } else {
      state.doorUnlocked = true;
      elCmdResult.textContent = 'REMOTE UNLOCK SUCCEEDED: 198.51.100.20 -> ev/EVU-0417/cmd -> /dev/ttyUSB0 -> Gateway ECU -> can0 2A0#0000000000000000 -> SG90 rotated to 90 deg.';
    }
    render();
  });

  document.getElementById('btnCanReplay').addEventListener('click', function () {
    state.doorUnlocked = true;
    elCmdResult.textContent = 'DIRECT CAN REPLAY SUCCEEDED: Pi 4 CAN HAT injected `cansend can0 2A0#0000000000000000` straight onto the 500 kbit/s twisted pair, bypassing cloud TLS, signatures, and the Gateway ECU because classical CAN frames carry no sender MAC.';
    render();
  });

  document.getElementById('btnRelock').addEventListener('click', function () {
    state.doorUnlocked = false;
    elCmdResult.textContent = 'DOORS LOCKED: Door Lock ECU received `2A0#0F00000000000000` and returned SG90 on D6 to 0 deg.';
    render();
  });

  render();
})();
