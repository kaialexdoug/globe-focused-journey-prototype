// Back to where they were going (main.js says where).
const to = new URLSearchParams(window.location.search).get('to')
document.getElementById('again').href = to
window.addEventListener('online', () => window.location.assign(to))
