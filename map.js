
const stops = [
  {
    name: 'King Albert Park MRT',
    lat: 1.3354,
    lng: 103.7832,
    description:
      'Our starting point sits near the old railway corridor in Bukit Timah. The surrounding neighbourhood shares its name with a Belgian monarch, an unusual detail in Singapore’s place-name history.',
    question: 'Who was King Albert?',
    answer:
      'King Albert I of Belgium. The nearby estate was named after him, and the name lives on in the MRT station.',
    preview: 'Named after King Albert I of Belgium.',
    image: 'assets/stop-1.jpg',
    credit: 'Zhenkang · CC BY-SA 4.0',
    creditUrl:
      'https://commons.wikimedia.org/wiki/File:DT6_King_Albert_Park_Exit_A.jpg'
  },
  {
    name: 'Bukit Timah Railway Station',
    lat: 1.3383,
    lng: 103.7810,
    description:
      'This preserved station recalls the trains that once passed through Bukit Timah. The former railway line stopped operating in 2011, and parts of its heritage remain visible along the corridor.',
    question: 'Why is the station still here?',
    answer:
      'It has been retained as a heritage landmark, helping visitors see what this former transport route looked like.',
    preview: 'A preserved piece of railway history.',
    image: 'assets/stop-2.jpg',
    credit: 'Wikimedia Commons · See image licence',
    creditUrl:
      'https://commons.wikimedia.org/wiki/File:Old_Bukit_Timah_Railway_Station,_Singapore.jpg'
  },
  {
    name: 'Upper Bukit Timah railway bridge',
    lat: 1.3472,
    lng: 103.7734,
    description:
      'The steel railway bridge is one of the corridor’s recognisable industrial features. Its open truss structure contrasts with the surrounding greenery and recalls the route’s working railway days.',
    question: 'Why are there triangles in the bridge?',
    answer:
      'Triangular trusses help distribute forces through the steel structure, making the bridge strong without a solid wall of metal.',
    preview: 'A bridge with distinctive steel trusses.',
    image: 'assets/stop-3.jpg',
    credit: 'Hillview1 · CC BY-SA 3.0',
    creditUrl:
      'https://commons.wikimedia.org/wiki/File:Railway_bridge_across_Upper_Bukit_Timah_Road,_Singapore_-_20110704.jpg'
  },
  {
    name: 'Rail Mall / Hillview area',
    lat: 1.3578,
    lng: 103.7675,
    description:
      'The walk ends where the green corridor meets the low-rise shops of Rail Mall. It is a natural transition from railway heritage and nature to a relaxed lunch stop at Springleaf Prata Place.',
    question: 'Why does this shopping stretch have “Rail” in its name?',
    answer:
      'It sits beside the former railway corridor, whose history still shapes the character of this part of Upper Bukit Timah.',
    preview: 'Where the railway trail meets Rail Mall.',
    image: 'assets/stop-4.jpg',
    credit: 'Wikimedia Commons · See image licence',
    creditUrl:
      'https://commons.wikimedia.org/wiki/File:Rail_Mall_Bukit_Timah_Singapore_Feb23_D72_25186.jpg'
  }
];

// Preload landmark photos once.
const stopImages = stops.map(stop => {
  if (!stop.image) return null;

  const image = new Image();
  image.src = stop.image;

  return image;
});

const list = document.getElementById('stoplist');
const mapPanel = document.getElementById('mapPanel');
const placeholder = 'PASTE_YOUR_MAPTILER_API_KEY_HERE';

let map;
let markers = [];
let selectedStop = 0;

function showFailure(message) {
  mapPanel.classList.add('mapfail');

  const fallback = mapPanel.querySelector('.fallback');
  fallback.firstChild.textContent = message + ' ';
}

function selectStop(index, pan = true) {
  const stop = stops[index];
  if (!stop) return;

  selectedStop = index;

  document.getElementById('stopTitle').textContent =
    `${String(index + 1).padStart(2, '0')} · ${stop.name}`;

  document.getElementById('stopDescription').textContent =
    stop.description;

  document.getElementById('question').textContent =
    stop.question;

  document.getElementById('answer').textContent =
    stop.answer;

  document.getElementById('storyCounter').textContent =
    `STOP ${String(index + 1).padStart(2, '0')} / ${String(stops.length).padStart(2, '0')}`;

  // Display preloaded landmark photograph.
  const figure = document.getElementById('storyFigure');
  const image = document.getElementById('storyImage');
  const credit = document.getElementById('storyCredit');
  
  const cachedImage = stopImages[index];
  
  if (cachedImage) {
    figure.hidden = false;
  
    image.alt = `Photograph of ${stop.name}`;
  
    image.onerror = () => {
      figure.hidden = true;
    };
  
    image.onload = () => {
      figure.hidden = false;
    };
  
    // Only update the image when changing photographs.
    if (image.getAttribute('src') !== stop.image) {
      image.src = stop.image;
    }
  
    credit.textContent = `${stop.credit} ↗`;
    credit.href = stop.creditUrl;
  
  } else {
    figure.hidden = true;
    image.removeAttribute('src');
  }

  // Highlight selected stop.
  list.querySelectorAll('button').forEach((button, i) => {
    button.setAttribute(
      'aria-pressed',
      String(i === index)
    );
  });

  // Update map position and popup.
  if (pan && map) {
    map.flyTo(
      [stop.lat, stop.lng],
      16,
      { duration: 0.65 }
    );

    map.once('moveend', () => {
      markers[index]?.openPopup();
    });
  }

  markers.forEach((marker, i) => {
    marker.setOpacity(i === index ? 1 : 0.8);
  });
}

// Create landmark selection buttons.
stops.forEach((stop, index) => {
  const button = document.createElement('button');

  button.className = 'stopbutton';
  button.type = 'button';

  button.textContent =
    `${String(index + 1).padStart(2, '0')} · ${stop.name}`;

  button.setAttribute('aria-pressed', 'false');

  button.addEventListener('click', () => {
    selectStop(index);
  });

  list.appendChild(button);
});

// Display first story by default.
selectStop(0, false);

function initMap() {
  if (map) return;

  if (
    !MAPTILER_API_KEY ||
    MAPTILER_API_KEY === placeholder
  ) {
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
    'https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=' +
      encodeURIComponent(MAPTILER_API_KEY),
    {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors ' +
        '&copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a>',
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

  // Add numbered markers with compact previews.
  stops.forEach((stop, index) => {
    const marker = L.marker(
      [stop.lat, stop.lng],
      {
        icon: L.divIcon({
          className: '',
          html: `<span class="badgepoint">${index + 1}</span>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        })
      }
    ).addTo(map);

    const popup = document.createElement('div');
    popup.className = 'stop-popup';

    const heading = document.createElement('strong');
    heading.textContent =
      `${String(index + 1).padStart(2, '0')} · ${stop.name}`;

    const summary = document.createElement('p');
    summary.textContent = stop.preview;

    popup.append(heading, summary);

    marker.bindPopup(popup, {
      maxWidth: 190,
      minWidth: 155,
      autoPan: true,
      autoPanPadding: [18, 18],
      offset: [0, -8]
    });

    marker.on('click', () => {
      selectStop(index);
    });

    markers.push(marker);
  });

  const bounds = L.latLngBounds(
    stops.map(stop => [stop.lat, stop.lng])
  );

  document.getElementById('resetMap')
    .addEventListener('click', () => {
      map.closePopup();

      map.fitBounds(
        bounds.pad(0.12),
        { maxZoom: 14 }
      );
    });

  map.fitBounds(
    bounds.pad(0.12),
    { maxZoom: 14 }
  );
}

// Initialise or resize map when guide tab opens.
window.activateRailMap = () => {
  initMap();

  if (map) {
    setTimeout(() => {
      map.invalidateSize();
    }, 70);
  }
};
