const registrationModal = document.getElementById('registrationModal');
const registrationForm = document.getElementById('registrationForm');
const mainContent = document.getElementById('mainContent');

const allPlayBtns = document.querySelectorAll('.play-btn');
const sessionCards = document.querySelectorAll('.session-card');

// Enable or disable interactive elements based on user login
function setSiteInteractivity(enabled) {
  allPlayBtns.forEach(btn => btn.disabled = !enabled);
  sessionCards.forEach(card => card.style.pointerEvents = enabled ? 'auto' : 'none');
  sessionCards.forEach(card => card.style.opacity = enabled ? '1' : '0.6');
}

// On page load check user registration status
window.addEventListener('DOMContentLoaded', () => {
  const registeredUser = localStorage.getItem('registeredUser');
  if (registeredUser) {
    registrationModal.classList.remove('active');
    mainContent.classList.remove('hidden');
    setSiteInteractivity(true);
  } else {
    registrationModal.classList.add('active');
    mainContent.classList.add('hidden');
    setSiteInteractivity(false);
  }
});

// Registration form submit handler
registrationForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = e.target.regName.value.trim();
  const email = e.target.regEmail.value.trim();
  const password = e.target.regPassword.value;

  if (!name || !email || !password || password.length < 6) {
    alert('Please enter valid name, email, and password (at least 6 characters)');
    return;
  }

  // Save user info locally (for demo only)
  const userData = { name, email };
  localStorage.setItem('registeredUser', JSON.stringify(userData));

  alert(`Welcome, ${name}! You are now registered. Enjoy your sessions and music.`);

  registrationModal.classList.remove('active');
  mainContent.classList.remove('hidden');
  setSiteInteractivity(true);

  // Reset form fields
  e.target.reset();
});

// Workout playlist player logic
document.querySelectorAll('.playlist-section').forEach(playlist => {
  let currentAudio = null;
  let currentPlayBtn = null;
  playlist.querySelectorAll('.track').forEach(track => {
    const btn = track.querySelector('.play-btn');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (currentAudio && currentAudio !== track.audio) {
        currentAudio.pause();
        currentPlayBtn.textContent = '►';
      }
      if (!track.audio) {
        track.audio = new Audio(track.dataset.src);
        track.audio.addEventListener('ended', () => btn.textContent = '►');
      }
      if (track.audio.paused) {
        track.audio.play();
        btn.textContent = '❚❚';
        currentAudio = track.audio;
        currentPlayBtn = btn;
      } else {
        track.audio.pause();
        btn.textContent = '►';
      }
    });
    track.addEventListener('click', () => btn.click());
  });
});

// Location cards info display
const locationCards = document.querySelectorAll('.location-card');
const locationInfoBox = document.querySelector('.location-info-box p');
locationCards.forEach(card => {
  card.addEventListener('click', () => {
    locationCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    locationInfoBox.textContent = card.dataset.info;
  });
});
window.addEventListener('DOMContentLoaded', () => {
  const active = document.querySelector('.location-card.active');
  if (active) locationInfoBox.textContent = active.dataset.info;
});

// Smooth scroll
document.getElementById('btn-view-schedule').addEventListener('click', () => {
  document.getElementById('weekly').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('btn-get-started').addEventListener('click', () => {
  document.querySelector('.get-in-touch').scrollIntoView({ behavior: 'smooth' });
});

// Register coaching button alert
document.getElementById('btn-register').addEventListener('click', () => {
  alert('Thank you for registering for coaching! We will contact you shortly.');
});