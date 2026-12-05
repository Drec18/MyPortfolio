const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
menu.addEventListener('click', () => { const open = links.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { links.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }));
document.querySelector('#year').textContent = new Date().getFullYear();
// Remove tracking parameters from the website URL
(() => {
    const url = new URL(window.location.href);

    for (const key of [...url.searchParams.keys()]) {
        if (key.startsWith("utm_")) {
            url.searchParams.delete(key);
        }
    }

    window.history.replaceState(
        window.history.state,
        "",
        url.toString()
    );
})();