
const stops = [
  {
    name: 'King Albert Park MRT',
    lat: 1.3354,
    lng: 103.7832,
    description: 'Our starting point, near the historic Bukit Timah railway area.',
    question: 'Who was King Albert?',
    answer: 'King Albert I of Belgium. The nearby estate was named after him in the 1930s.'
  },
  {
    name: 'Bukit Timah Railway Station',
    lat: 1.3383,
    lng: 103.7810,
    description: 'A preserved station building that recalls Singapore’s railway history.',
    question: 'What was this building used for?',
    answer: 'It served as a railway station on the former railway line.'
  },
  {
    name: 'Upper Bukit Timah railway bridge',
    lat: 1.3472,
    lng: 103.7734,
    description: 'A historic railway bridge along the former rail alignment. Confirm the bridge and access route on the official map.',
    question: 'Why the triangular steel framework?',
    answer: 'The truss design helps distribute loads across the bridge.'
  },
  {
    name: 'Rail Mall / Hillview area',
    lat: 1.3578,
    lng: 103.7675,
    description: 'Finish near Rail Mall for the planned lunch at Springleaf Prata Place.',
    question: 'What travelled along this corridor before it became a trail?',
    answer: 'Trains on the former railway line.'
  }
];

const list = document.getElementById('stoplist');
const mapPanel = document.getElementById('mapPanel');
const placeholder = 'PASTE_YOUR_MAPTILER_API_KEY_HERE';

let map;
let markers = [];

function showFailure(message) {
  mapPanel.classList.add('mapfail');
  const p = mapPanel.querySelector('.fallback');
  p.firstChild.textContent = message + ' ';
}

function selectStop(i, pan = true) {
  const s = stops[i];

  document.getElementById('stopTitle').textContent =
    `${String(i + 1).padStart(2, '0')} · ${s.name}`;

  document.getElementById('stopDescription').textContent =
    s.description;

  document.getElementById('question').textContent =
    s.question;

  document.getElementById('answer').textContent =
    s.answer;

  list.querySelectorAll('button').forEach((b, j) => {
    b.setAttribute('aria-pressed', String(i === j));
  });

  if (pan && map) {
    map.flyTo([s.lat, s.lng], 17, { duration: 0.7 });
  }

  markers.forEach((m, j) => {
    m.setOpacity(i === j ? 1 : 0.8);
  });
}

stops.forEach((s, i) => {
  const b = document.createElement('button');
  b.className = 'stopbutton';
  b.type = 'button';
  b.textContent = `${String(i + 1).padStart(2, '0')} · ${s.name}`;
  b.setAttribute('aria-pressed', 'false');
  b.addEventListener('click', () => selectStop(i));
  list.appendChild(b);
});

selectStop(0, false);

function initMap() {
  if (map) return;

  if (!MAPTILER_API_KEY || MAPTILER_API_KEY === placeholder) {
    showFailure('Map key has not been configured.');
    return;
  }

  if (typeof L === 'undefined') {
    showFailure('Map library could not load.');
    return;
  }

  map = L.map('map', {
    scrollWheelZoom: false
  }).setView([1.3468, 103.7753], 13);

  const tiles = L.tileLayer(
    `https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${encodeURIComponent(MAPTILER_API_KEY)}`,
    {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a>',
      maxZoom: 19,
      tileSize: 256,
      crossOrigin: true
    }
  );

  let loaded = false;
  let errors = 0;

  tiles.on('tileload', () => {
    loaded = true;
    mapPanel.classList.remove('mapfail');
  });

  tiles.on('tileerror', () => {
    if (!loaded && ++errors >= 2) {
      showFailure(
        'Map tiles could not load. Check your MapTiler browser key and allowed origins.'
      );
    }
  });

  tiles.addTo(map);

  stops.forEach((s, i) => {
    const marker = L.marker([s.lat, s.lng], {
      icon: L.divIcon({
        className: '',
        html: `<span class="badgepoint">${i + 1}</span>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      })
    }).addTo(map);

    marker.bindTooltip(s.name);
    marker.on('click', () => selectStop(i));
    markers.push(marker);
  });

  const bounds = L.latLngBounds(
    stops.map(s => [s.lat, s.lng])
  );

  document.getElementById('resetMap').addEventListener('click', () => {
    map.fitBounds(bounds.pad(0.12), { maxZoom: 14 });
  });

  map.fitBounds(bounds.pad(0.12), { maxZoom: 14 });
}

window.activateRailMap = () => {
  initMap();

  if (map) {
    setTimeout(() => map.invalidateSize(), 70);
  }
};
