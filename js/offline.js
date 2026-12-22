// Generate an offline copy only when requested. Pages serves normal, cacheable files.
(() => {
  const button = document.getElementById('offline');
  const get = async (path) => {
    const response = await fetch(path);
    if (!response.ok) throw new Error('Download failed: ' + path);
    return response;
  };
  const readText = async (path) => (await get(path)).text();
  async function dataUrl(path) {
    const blob = await (await get(path)).blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(reader.error);
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  }
  async function saveGame() {
    // Read the original markup, never the player's live DOM or saved profile.
    const [html, game, base, menu, ...licenses] = await Promise.all(
      [
        './index.html',
        './dist/game.js',
        './css/style.css',
        './css/summit.css',
        './licenses/three.txt',
        './licenses/barlow-condensed.txt',
        './licenses/nunito-sans.txt',
      ].map(readText)
    );
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.documentElement.setAttribute('data-offline', '');
    const script = doc.querySelector('script[src="./dist/game.js"]');
    const sheet = doc.createElement('style');
    sheet.textContent = base + '\n' + menu;
    doc.head.append(sheet);
    doc.querySelectorAll('link[rel=stylesheet],script[src="./js/offline.js"]').forEach((el) => el.remove());
    script.removeAttribute('defer');
    script.removeAttribute('src');
    script.textContent = game.replace(/<\/script/gi, '<\\/script');
    doc.body.append(script);
    doc.body.append(doc.createComment(licenses.join('\n').replaceAll('--', '- -')));
    const markup = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
    const paths = /\.\.?\/(assets\/[\w-]+\/[\w.-]+)/g;
    const names = new Set(Array.from(markup.matchAll(paths), (match) => match[1]));
    const data = new Map(await Promise.all([...names].map(async (file) => [file, await dataUrl(file)])));
    const result = markup.replace(paths, (_, file) => data.get(file));
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([result], { type: 'text/html;charset=utf-8' }));
    link.download = 'Snow-Rush.html';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  }
  button.onclick = async () => {
    button.disabled = true;
    button.textContent = 'Preparing download…';
    try {
      await saveGame();
      button.textContent = 'Play offline';
    } catch (error) {
      console.error(error);
      button.textContent = 'Download failed · Retry';
    } finally {
      button.disabled = false;
    }
  };
})();
