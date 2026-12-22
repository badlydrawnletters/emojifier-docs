const DISCOVERY = 'https://emojifier-discovery.techdude.workers.dev';
const frame = document.getElementById('discovery');

const [, page = 'servers'] = location.pathname.match(/^\/discovery\/(servers|emojis)\//) || [];
frame.src = `${DISCOVERY}/discovery/${page}${location.search}`;

addEventListener('message', (event) => {
  if (event.origin !== DISCOVERY || event.source !== frame.contentWindow) return;
  const { type, path, title } = event.data || {};
  if (type !== 'discovery-page' || typeof path !== 'string' || !path.startsWith('/discovery/')) return;
  history.replaceState(null, '', path.replace(/^(\/discovery\/\w+)(?=\?|$)/, '$1/'));
  if (typeof title === 'string' && title) document.title = title;
});
