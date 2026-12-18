// Cohort pop-up, shared by every page. Edit the copy, links and timing here.
(function () {
  var POPUP = {
    // Change this key to show the pop-up again to people who already closed it.
    storageKey: 'tgp-cohort-popup-dismissed-v1',
    // Delay before the pop-up opens, in milliseconds.
    delayMs: 3000,
    headline: 'Your 50+ adults are your church\u2019s greatest untapped resource.',
    paragraphs: [
      'A six-week virtual Grand Plan cohort gives you a proven pathway to help them find their place \u2014 and you get clarity about your own calling along the way.',
      'Experience the Grand Plan in one of our cohorts beginning January 20 and February 23.'
    ],
    button: { text: 'Learn More and Sign Up', href: '/cohorts' },
    secondary: { text: 'Questions? Schedule a Conversation', href: '/contact' },
    // Pages where the pop-up never shows (paths without .html or trailing slash).
    excludePaths: ['/cohorts']
  };

  var path = window.location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  if (POPUP.excludePaths.indexOf(path) !== -1) return;

  function wasDismissed() {
    try { return window.localStorage.getItem(POPUP.storageKey) === '1'; }
    catch (error) { return true; } // No storage: skip rather than show it on every page.
  }

  function remember() {
    try { window.localStorage.setItem(POPUP.storageKey, '1'); } catch (error) {}
  }

  if (wasDismissed()) return;
  if (typeof HTMLDialogElement !== 'function') return;

  var css = '' +
    '.tgp-popup{width:min(560px,calc(100% - 32px));max-width:none;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);margin:auto;padding:0;border:0;background:#1B538D;color:#fff;overflow:visible;box-shadow:0 18px 60px rgba(0,0,0,.35)}' +
    '.tgp-popup::backdrop{background:rgba(10,31,54,.72)}' +
    '.tgp-popup-inner{max-height:inherit;overflow:auto;padding:48px 44px 40px;text-align:center}' +
    '.tgp-popup-title{margin:0 0 18px;font-family:var(--sans,\'Montserrat\',system-ui,sans-serif);font-weight:700;font-size:clamp(24px,3.2vw,30px);line-height:1.2;color:#fff}' +
    '.tgp-popup-text{margin:0 0 14px;font-family:var(--body,\'Montserrat\',system-ui,sans-serif);font-size:16.5px;line-height:1.62;color:#fff}' +
    '.tgp-popup-actions{display:flex;flex-direction:column;align-items:center;gap:18px;margin-top:28px}' +
    '.tgp-popup .tgp-popup-btn{display:inline-block;max-width:100%;padding:16px 26px;border:0;background:#C1C549;color:#1B538D;font-family:var(--sans,\'Montserrat\',system-ui,sans-serif);font-size:12.5px;font-weight:700;letter-spacing:.09em;line-height:1.4;text-transform:uppercase;text-align:center;text-decoration:none;white-space:normal;transition:filter .15s ease}' +
    '.tgp-popup .tgp-popup-btn:hover{filter:brightness(1.08)}' +
    '.tgp-popup .tgp-popup-link{font-family:var(--sans,\'Montserrat\',system-ui,sans-serif);font-size:12.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#fff;text-decoration:underline;text-underline-offset:4px}' +
    '.tgp-popup .tgp-popup-link:hover{color:#C1C549}' +
    '.tgp-popup-close{position:absolute;top:-16px;right:-16px;display:flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border:3px solid #fff;border-radius:50%;background:#0A1F36;color:#fff;font:700 22px/1 system-ui,sans-serif;cursor:pointer}' +
    '.tgp-popup-close:hover{background:#000}' +
    '.tgp-popup a:focus-visible,.tgp-popup-close:focus-visible{outline:3px solid #C1C549;outline-offset:3px}' +
    '@media (max-width:600px){.tgp-popup-inner{padding:40px 24px 30px}.tgp-popup-close{top:-12px;right:-8px}}';

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var dialog = document.createElement('dialog');
    dialog.className = 'tgp-popup';
    dialog.setAttribute('aria-labelledby', 'tgp-popup-title');

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'tgp-popup-close';
    close.setAttribute('aria-label', 'Close');
    close.textContent = '\u00d7';

    var inner = document.createElement('div');
    inner.className = 'tgp-popup-inner';

    var title = document.createElement('h2');
    title.id = 'tgp-popup-title';
    title.className = 'tgp-popup-title';
    title.textContent = POPUP.headline;
    inner.appendChild(title);

    POPUP.paragraphs.forEach(function (copy) {
      var p = document.createElement('p');
      p.className = 'tgp-popup-text';
      p.textContent = copy;
      inner.appendChild(p);
    });

    var actions = document.createElement('div');
    actions.className = 'tgp-popup-actions';
    var button = document.createElement('a');
    button.className = 'tgp-popup-btn';
    button.href = POPUP.button.href;
    button.textContent = POPUP.button.text;
    var link = document.createElement('a');
    link.className = 'tgp-popup-link';
    link.href = POPUP.secondary.href;
    link.textContent = POPUP.secondary.text;
    actions.appendChild(button);
    actions.appendChild(link);
    inner.appendChild(actions);

    dialog.appendChild(close);
    dialog.appendChild(inner);
    document.body.appendChild(dialog);

    var previousOverflow;
    button.addEventListener('click', remember);
    link.addEventListener('click', remember);
    close.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) {
      if (event.target !== dialog) return;
      var box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    dialog.addEventListener('close', function () {
      remember();
      document.documentElement.style.overflow = previousOverflow;
    });

    // Don't interrupt another open dialog (such as the About letter preview).
    if (document.querySelector('dialog[open]')) return;
    previousOverflow = document.documentElement.style.overflow;
    dialog.showModal();
    close.focus({ preventScroll: true });
    document.documentElement.style.overflow = 'hidden';
  }

  function schedule() { window.setTimeout(build, POPUP.delayMs); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
})();
