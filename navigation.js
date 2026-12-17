
const collagePanel = document.getElementById('collagePanel');
const guidePanel = document.getElementById('guidePanel');
const collageTab = document.getElementById('tabCollage');
const guideTab = document.getElementById('tabGuide');

function showTab(tab, updateHash = true) {
  const guide = tab !== 'collage';

  guidePanel.hidden = !guide;
  collagePanel.hidden = guide;

  collageTab.classList.toggle('active', !guide);
  guideTab.classList.toggle('active', guide);

  collageTab.setAttribute('aria-selected', String(!guide));
  guideTab.setAttribute('aria-selected', String(guide));

  if (guide) {
    window.activateRailMap?.();
  }

  if (updateHash) {
    history.replaceState(
      null,
      '',
      guide ? '#guide' : '#collage'
    );
  }
}

collageTab.addEventListener('click', () => {
  showTab('collage');
});

guideTab.addEventListener('click', () => {
  showTab('guide');
});

window.addEventListener('hashchange', () => {
  showTab(
    location.hash === '#collage' ? 'collage' : 'guide',
    false
  );
});

// Walking Guide opens by default.
// Explicit #collage links still open the collage.
showTab(
  location.hash === '#collage' ? 'collage' : 'guide',
  false
);
