
'use strict';

/* =========================================
   RAIL CORRIDOR MEMORIES
   Interactive Collage Editor
   ========================================= */

const canvas = document.getElementById('collage');
const ctx = canvas.getContext('2d');

const WIDTH = 1080;
const HEIGHT = 1350;

const MAX_FILE_BYTES = 12 * 1024 * 1024;
const MAX_IMAGE_PIXELS = 24_000_000;
const MAX_NAME_LENGTH = 22;
const MAX_CAPTION_LENGTH = 26;

const allowedTypes = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif'
]);

const shapes = [
  {
    x: 137, y: 283,
    w: 807, h: 381,
    a: -0.025,
    lx: 165, ly: 601, lw: 300
  },
  {
    x: 89, y: 730,
    w: 377, h: 368,
    a: 0.052,
    lx: 104, ly: 1032, lw: 270
  },
  {
    x: 612, y: 724,
    w: 374, h: 369,
    a: -0.042,
    lx: 636, ly: 1030, lw: 295
  }
];

const titles = [
  'Railway Landmark',
  'Nature & Scenery',
  'Favourite Moment'
];

const photos = [null, null, null];
const captions = [...titles];

const transforms = Array.from(
  { length: 3 },
  () => ({ z: 1, dx: 0, dy: 0 })
);

const base = new Image();
const badge = new Image();

let baseReady = false;
let badgeReady = false;

const slots = document.getElementById('slots');
const hotspots = document.getElementById('photoHotspots');
const nameInput = document.getElementById('name');
const badgeToggle = document.getElementById('badge-toggle');

const dialog = document.getElementById('photoDialog');
const editCanvas = document.getElementById('editCanvas');
const editCtx = editCanvas.getContext('2d');
const editZoom = document.getElementById('editZoom');

let editingIndex = -1;
let previousFocus = null;

const fileInputs = [];
const captionLabels = [];
const hotspotButtons = [];

/* =========================================
   INPUT VALIDATION
   ========================================= */

function cleanText(value, maxLength) {
  return String(value ?? '')
    .normalize('NFC')
    .replace(
      /[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g,
      ''
    )
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, maxLength);
}

function enforceInput(input, maxLength) {
  const safe = cleanText(input.value, maxLength);

  if (input.value !== safe) {
    input.value = safe;
  }

  return safe;
}

/* =========================================
   DRAWING HELPERS
   ========================================= */

function roundedRect(context, x, y, w, h, radius) {
  context.beginPath();
  context.roundRect(x, y, w, h, radius);
}

function drawImageInFrame(context, image, shape, transform) {
  const scale = Math.max(
    shape.w / image.naturalWidth,
    shape.h / image.naturalHeight
  ) * transform.z;

  context.save();

  context.translate(
    shape.x + shape.w / 2,
    shape.y + shape.h / 2
  );

  context.rotate(shape.a);

  roundedRect(
    context,
    -shape.w / 2,
    -shape.h / 2,
    shape.w,
    shape.h,
    19
  );

  context.clip();

  context.drawImage(
    image,
    -image.naturalWidth * scale / 2 + transform.dx,
    -image.naturalHeight * scale / 2 + transform.dy,
    image.naturalWidth * scale,
    image.naturalHeight * scale
  );

  context.restore();
}

function drawCaption(context, index) {
  const shape = shapes[index];
  const caption = cleanText(
    captions[index],
    MAX_CAPTION_LENGTH
  ).trim();

  const number = String(index + 1).padStart(2, '0');

  const label = caption
    ? `${number} · ${caption}`
    : number;

  context.save();

  context.translate(
    shape.lx + shape.lw / 2,
    shape.ly + 23
  );

  context.rotate(shape.a);

  context.fillStyle = '#f7f6f0';

  roundedRect(
    context,
    -shape.lw / 2,
    -20,
    shape.lw,
    42,
    22
  );

  context.fill();

  context.fillStyle = '#2e503f';
  context.font = '600 18px Lato, Arial, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';

  context.fillText(
    label,
    0,
    1,
    shape.lw - 18
  );

  context.restore();
}

function drawName(context) {
  const name = cleanText(
    nameInput.value,
    MAX_NAME_LENGTH
  ).trim();

  context.save();

  context.fillStyle = '#365943';
  context.textAlign = 'center';
  context.textBaseline = 'middle';

  // One clean label, drawn by JavaScript.
  context.font = '600 19px Lato, Arial, sans-serif';
  context.fillText('Memories by', 895, 1155);

  if (name) {
    let size = 23;

    context.font =
      `700 ${size}px Lato, Arial, sans-serif`;

    while (
      context.measureText(name).width > 190 &&
      size > 13
    ) {
      size--;

      context.font =
        `700 ${size}px Lato, Arial, sans-serif`;
    }

    context.fillText(name, 895, 1187);
  }

  context.restore();
}

function drawBadge(context) {
  if (!badgeToggle.checked || !badgeReady) return;

  const size = 125;

  context.save();

  context.translate(715, 1225);
  context.rotate(-0.1);

  context.drawImage(
    badge,
    -size / 2,
    -size / 2,
    size,
    size
  );

  context.restore();
}

function paint() {
  if (!baseReady) return;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  ctx.drawImage(
    base,
    0,
    0,
    WIDTH,
    HEIGHT
  );

  shapes.forEach((shape, index) => {
    if (photos[index]) {
      drawImageInFrame(
        ctx,
        photos[index],
        shape,
        transforms[index]
      );
    }

    drawCaption(ctx, index);
  });

  drawName(ctx);
  drawBadge(ctx);
}

/* =========================================
   IMAGE LOADING
   ========================================= */

base.onload = () => {
  baseReady = true;
  paint();
};

base.onerror = () => {
  console.error('Collage template could not load.');
};

base.src = 'assets/collage-template.png';

badge.onload = () => {
  badgeReady = true;
  paint();
};

badge.onerror = () => {
  badgeReady = false;
  console.warn('Explorer badge could not load.');
};

badge.src = 'assets/explorer-badge.png';

/* =========================================
   PHOTO PICKER
   ========================================= */

async function loadPhoto(file, index) {
  if (!file) return;

  if (!allowedTypes.has(file.type)) {
    alert(
      'Please choose a JPG, PNG, WebP or supported HEIC photo.'
    );
    return;
  }

  if (file.size > MAX_FILE_BYTES) {
    alert('Please choose a photo under 12 MB.');
    return;
  }

  const url = URL.createObjectURL(file);
  const image = new Image();

  try {
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = url;
    });

    const pixels =
      image.naturalWidth * image.naturalHeight;

    if (
      !image.naturalWidth ||
      !image.naturalHeight ||
      pixels > MAX_IMAGE_PIXELS
    ) {
      throw new Error('Invalid image dimensions');
    }

    photos[index] = image;

    transforms[index] = {
      z: 1,
      dx: 0,
      dy: 0
    };

    updateHotspots();
    paint();

    if (editingIndex === index) {
      editZoom.value = '1';
      renderEditor();
    }

  } catch (error) {
    alert(
      'Unable to open this photo. Try a smaller JPG or PNG.'
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}

function choosePhoto(index) {
  const input = fileInputs[index];

  if (!input) return;

  input.value = '';
  input.click();
}

/* =========================================
   PHOTO HOTSPOTS
   ========================================= */

function updateHotspots() {
  hotspotButtons.forEach((button, index) => {
    const loaded = Boolean(photos[index]);

    button.classList.toggle('loaded', loaded);

    button.setAttribute(
      'aria-label',
      loaded
        ? `Edit photo ${index + 1}`
        : `Add photo ${index + 1}`
    );
  });
}

function createHotspots() {
  shapes.forEach((shape, index) => {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'photo-hotspot';

    button.style.left =
      `${shape.x / WIDTH * 100}%`;

    button.style.top =
      `${shape.y / HEIGHT * 100}%`;

    button.style.width =
      `${shape.w / WIDTH * 100}%`;

    button.style.height =
      `${shape.h / HEIGHT * 100}%`;

    const icon = document.createElement('span');
    icon.className = 'add-icon';
    icon.textContent = '+';

    button.appendChild(icon);

    button.addEventListener('click', () => {
      if (photos[index]) {
        openEditor(index);
      } else {
        choosePhoto(index);
      }
    });

    hotspots.appendChild(button);
    hotspotButtons.push(button);
  });

  updateHotspots();
}

/* =========================================
   CAPTION CONTROLS
   ========================================= */


function createCaptionControls() {
  titles.forEach((title, index) => {
    const row = document.createElement('div');
    row.className = 'caption-edit';

    // Fixed photo number
    const number = document.createElement('span');
    number.className = 'caption-number';
    number.textContent =
      String(index + 1).padStart(2, '0');

    // Caption display
    const text = document.createElement('span');
    text.className = 'caption-text';
    text.textContent = captions[index] || 'Number only';

    // Edit / Save button
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'caption-pencil';
    action.setAttribute('aria-label', `Edit caption ${index + 1}`);

    const pencilIcon = document.createElement('span');
    pencilIcon.className = 'pencil-icon';
    pencilIcon.textContent = '✏';
    action.appendChild(pencilIcon);

    // Editable input
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = MAX_CAPTION_LENGTH;
    input.value = captions[index];
    input.hidden = true;

    let editing = false;

    function setEditing(value) {
      editing = value;

      input.hidden = !editing;
      text.hidden = editing;

      action.replaceChildren();

      if (editing) {
        action.textContent = '✓';
        action.setAttribute('aria-label', `Save caption ${index + 1}`);
        action.classList.add('caption-save');

        input.focus();
        input.select();
      } else {
        action.appendChild(pencilIcon);
        action.setAttribute('aria-label', `Edit caption ${index + 1}`);
        action.classList.remove('caption-save');
      }
    }

    function saveCaption() {
      captions[index] = enforceInput(
        input,
        MAX_CAPTION_LENGTH
      );

      text.textContent =
        captions[index].trim() || 'Number only';

      setEditing(false);
      paint();
    }

    action.addEventListener('click', () => {
      if (editing) {
        saveCaption();
      } else {
        setEditing(true);
      }
    });

    input.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        saveCaption();
      }

      if (event.key === 'Escape') {
        input.value = captions[index];
        setEditing(false);
      }
    });

    row.append(number, text, input, action);
    slots.appendChild(row);

    // Hidden native photo picker
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.hidden = true;

    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      if (file) loadPhoto(file, index);
    });

    slots.appendChild(fileInput);
    fileInputs.push(fileInput);
  });
}

/* =========================================
   PHOTO EDITING DIALOG
   ========================================= */

function openEditor(index) {
  if (!photos[index]) {
    choosePhoto(index);
    return;
  }

  previousFocus = document.activeElement;
  editingIndex = index;

  dialog.hidden = false;
  dialog.setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';

  editZoom.value = String(
    transforms[index].z
  );

  renderEditor();

  document.getElementById('editDone').focus();
}

function closeEditor() {
  dialog.hidden = true;
  dialog.setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';

  editingIndex = -1;

  previousFocus?.focus?.();
}

function renderEditor() {
  if (editingIndex < 0) return;

  const image = photos[editingIndex];
  if (!image) return;

  const shape = shapes[editingIndex];
  const transform = transforms[editingIndex];

  const w = editCanvas.width;
  const h = editCanvas.height;

  editCtx.clearRect(0, 0, w, h);

  editCtx.fillStyle = '#e8eee4';
  editCtx.fillRect(0, 0, w, h);

  const previewShape = {
    x: 0,
    y: 0,
    w,
    h,
    a: 0
  };

  const previewTransform = {
    z: transform.z,
    dx: transform.dx * (w / shape.w),
    dy: transform.dy * (h / shape.h)
  };

  drawImageInFrame(
    editCtx,
    image,
    previewShape,
    previewTransform
  );
}

editZoom.addEventListener('input', () => {
  if (editingIndex < 0) return;

  transforms[editingIndex].z =
    Number(editZoom.value);

  renderEditor();
  paint();
});

/* =========================================
   DRAG TO REPOSITION
   ========================================= */

let dragStart = null;

editCanvas.addEventListener('pointerdown', event => {
  if (editingIndex < 0) return;

  editCanvas.setPointerCapture(event.pointerId);

  dragStart = {
    x: event.clientX,
    y: event.clientY,
    dx: transforms[editingIndex].dx,
    dy: transforms[editingIndex].dy
  };
});

editCanvas.addEventListener('pointermove', event => {
  if (!dragStart || editingIndex < 0) return;

  const rect = editCanvas.getBoundingClientRect();
  const shape = shapes[editingIndex];

  const scaleX = shape.w / rect.width;
  const scaleY = shape.h / rect.height;

  transforms[editingIndex].dx =
    dragStart.dx +
    (event.clientX - dragStart.x) * scaleX;

  transforms[editingIndex].dy =
    dragStart.dy +
    (event.clientY - dragStart.y) * scaleY;

  renderEditor();
  paint();
});

function endDrag() {
  dragStart = null;
}

editCanvas.addEventListener('pointerup', endDrag);
editCanvas.addEventListener('pointercancel', endDrag);

document.getElementById('editClose')
  .addEventListener('click', closeEditor);

document.getElementById('editDone')
  .addEventListener('click', closeEditor);

document.getElementById('editReplace')
  .addEventListener('click', () => {
    if (editingIndex >= 0) {
      choosePhoto(editingIndex);
    }
  });

document.addEventListener('keydown', event => {
  if (
    event.key === 'Escape' &&
    !dialog.hidden
  ) {
    closeEditor();
  }
});

/* =========================================
   NAME AND BADGE
   ========================================= */

nameInput.addEventListener('input', () => {
  enforceInput(nameInput, MAX_NAME_LENGTH);
  paint();
});

badgeToggle.addEventListener('change', paint);

/* =========================================
   RESET
   ========================================= */

document.getElementById('reset')
  .addEventListener('click', () => {
    if (!confirm(
      'Clear all photos, captions and your name?'
    )) return;

    photos.fill(null);

    transforms.forEach(transform => {
      Object.assign(transform, {
        z: 1,
        dx: 0,
        dy: 0
      });
    });

    captions.splice(0, captions.length, ...titles);

    nameInput.value = '';
    badgeToggle.checked = true;

    slots.replaceChildren();
    hotspots.replaceChildren();

    fileInputs.length = 0;
    captionLabels.length = 0;
    hotspotButtons.length = 0;

    createCaptionControls();
    createHotspots();

    paint();
  });

/* =========================================
   PNG EXPORT
   ========================================= */

document.getElementById('download')
  .addEventListener('click', () => {
    if (photos.some(photo => !photo)) {
      alert(
        'Please add all three photos before downloading.'
      );
      return;
    }

    paint();

    canvas.toBlob(blob => {
      if (!blob) {
        alert('Could not generate the PNG.');
        return;
      }

      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'rail-corridor-memories.png';

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 3000);

    }, 'image/png');
  });

/* =========================================
   INITIALISE
   ========================================= */

createCaptionControls();
createHotspots();

document.fonts?.ready.then(paint);
