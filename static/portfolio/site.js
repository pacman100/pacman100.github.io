const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const theme = $('#theme');
function setTheme(value) {
  root.dataset.theme = value;
  theme.setAttribute('aria-pressed', String(value === 'dark'));
}
setTheme(root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
theme.onclick = () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
};
for (const link of document.querySelectorAll('.top a')) {
  if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
}

const panel = $('#avatar');
const frame = panel.querySelector('iframe');
for (const link of document.querySelectorAll('[data-chat]')) {
  link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const topic = new URL(link.href).searchParams.get('topic');
    panel.querySelector('a').href = link.href;
    const dark = root.dataset.theme === 'dark';
    if (!frame.hasAttribute('src')) {
      const src = new URL(link.href);
      src.searchParams.set('embed', '1');
      src.searchParams.set('theme', root.dataset.theme);
      frame.src = src;
    } else {
      frame.contentWindow.postMessage({type:'theme', dark}, location.origin);
      if (topic) frame.contentWindow.postMessage({type:'suggest', topic}, location.origin);
    }
    panel.showModal();
  };
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
}

const gallery = $('#gallery');
const pictures = [...document.querySelectorAll('.prose img')];
let active;
function showImage(index) {
  active = (index + pictures.length) % pictures.length;
  const image = pictures[active];
  gallery.querySelector('img').src = image.src;
  gallery.querySelector('img').alt = image.alt;
  gallery.querySelector('a').href = image.src;
  gallery.querySelector('span').textContent = (active + 1) + ' / ' + pictures.length + '   ·   ' + image.alt;
  if (!gallery.open) gallery.showModal();
  history.replaceState(null, '', '#&gid=1&pid=' + (active + 1));
}
pictures.forEach((img, i) => {
  const button = document.createElement('button');
  button.className = 'zoom';
  button.setAttribute('aria-label', 'Enlarge ' + img.alt);
  img.replaceWith(button);
  button.append(img);
  button.onclick = () => showImage(i);
});
gallery.onclose = () => history.replaceState(null, '', location.pathname + location.search);
gallery.onkeydown = event => {
  if (event.key === 'ArrowRight') showImage(active + 1);
  if (event.key === 'ArrowLeft') showImage(active - 1);
};
for (const button of gallery.querySelectorAll('[data-step]')) {
  button.onclick = () => showImage(active + Number(button.dataset.step));
}
const pid = Number(new URLSearchParams(location.hash.slice(1)).get('pid'));
if (pictures[pid - 1]) showImage(pid - 1);

const search = $('#query');
if (search) {
  const rows = [...document.querySelectorAll('[data-search]')];
  search.value = new URLSearchParams(location.search).get('keyword') || '';
  search.oninput = () => {
    const words = search.value.toLowerCase().trim().split(/\s+/);
    for (const row of rows) row.hidden = !words.every(w => row.dataset.search.toLowerCase().includes(w));
    $('#empty').hidden = rows.some(row => !row.hidden);
    history.replaceState(null, '', '?keyword=' + encodeURIComponent(search.value));
  };
  search.oninput();
}

for (const image of document.querySelectorAll('.post-cover img')) {
  image.addEventListener('error', () => image.remove(), { once: true });
  if (image.complete && !image.naturalWidth) image.remove();
}
