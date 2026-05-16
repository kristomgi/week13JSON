const images = ['cv_portree.jpg', 'pilt2.png', 'pilt3.jpg', 'pilt4.jpg'];
const targetImage = document.getElementById('carousel-image');
let currentIndex = 0;

const get = id => document.getElementById(id);
const setText = (id, value) => {
  const element = get(id);
  if (element) element.textContent = value ?? '';
};

const transitionImage = src => {
  if (!targetImage) return;
  targetImage.style.opacity = '0';
  setTimeout(() => {
    targetImage.src = `images/${src}`;
    targetImage.style.opacity = '1';
  }, 200);
};

const changeImage = direction => {
  currentIndex = (currentIndex + direction + images.length) % images.length;
  transitionImage(images[currentIndex]);
};

get('next-btn')?.addEventListener('click', () => changeImage(1));
get('prev-btn')?.addEventListener('click', () => changeImage(-1));

const renderCards = (containerId, items, className = 'skill-card') => {
  const container = get(containerId);
  if (!container || !Array.isArray(items)) return;
  container.innerHTML = items.map(item => `<div class="${className}">${item}</div>`).join('');
};

const renderContactItems = (containerId, items) => {
  const container = get(containerId);
  if (!container || !Array.isArray(items)) return;
  container.innerHTML = items
    .map(([label, value]) => `
      <div class="contact-item">
        <span class="checkbox"></span>
        <span class="contact-label">${label}</span>
        <span class="contact-value">${value || ''}</span>
      </div>
    `)
    .join('');
};

const formatDateRange = item => {
  const start = item.startDate || item.startYear || '';
  const end = item.endDate || item.endYear || 'praegu';
  return `${start} - ${end}`.trim();
};

const renderInfoList = (containerId, items, titleKey, subtitleKey) => {
  const container = get(containerId);
  if (!container || !Array.isArray(items)) return;

  container.innerHTML = items
    .map(item => `
      <div class="info-row">
        <div class="info-mini">${formatDateRange(item)}</div>
        <div class="info-main">
          <strong>${item[titleKey] || ''}</strong><br>
          ${item[subtitleKey] || ''}
          ${item.description ? `<br><small>${item.description}</small>` : ''}
        </div>
      </div>
    `)
    .join('');
};

async function loadProfileData() {
  try {
    const response = await fetch('data.json');
    if (!response.ok) {
      throw new Error('JSON-faili laadimine ebaõnnestus: ' + response.status);
    }

    const data = await response.json();

    [
      ['full-name', `${data.firstName || ''} ${data.lastName || ''}`.trim()],
      ['title', data.title],
      ['summary', data.summary],
    ].forEach(([id, value]) => setText(id, value));

    renderContactItems('contact-list', [
      ['Email:', data.email],
      ['Vanus:', data.age ? `${data.age}` : ''],
      ['Telefon:', data.phone],
      ['Asukoht:', data.location],
      ['LinkedIn:', data.linkedin],
    ]);

    renderCards('skills', data.skills);
    renderCards('languages', data.languages);
    renderInfoList('education-list', data.education, 'institution', 'degree');
    renderInfoList('experience-list', data.experience, 'position', 'company');
  } catch (error) {
    console.error(error);
  }
}

loadProfileData();
