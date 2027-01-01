(() => {
  // This script lives at the site root, including when the site is in a subfolder.
  const siteRoot = new URL('.', document.currentScript.src);

  window.kalinaSiteURL = value => {
    if (!value.startsWith('/') || value.startsWith('//')) return value;
    return new URL(value.slice(1), siteRoot).href;
  };


  // Only reduced network sizes for this page are listed. Source links and the
  // zoom reader keep the original files and their full dimensions.
  const variants = JSON.parse(document.getElementById('display-files')?.textContent || '{}');
  const lookup = url => {
    const full = new URL(window.kalinaSiteURL(url), siteRoot).href;
    if (!full.startsWith(siteRoot.href)) return;
    return variants['/' + full.slice(siteRoot.href.length)];
  };
  const displayURL = file => new URL('assets/display/' + file,siteRoot).href;
  window.kalinaDisplayURL = (url,role) => {
    const size = lookup(url)?.[role];
    return size ? displayURL(size) : url;
  };
  // Give the initial markup and the enhanced gallery identical source
  // candidates. This avoids racing a full-resolution request on first paint.
  const artworkSizes = '(max-width: 1023px) 94vw, min(75vw, 1040px)';
  const artworkSet = url => {
    const staged = lookup(url)?.stage;
    if (!staged) return '';
    const [file,w,fullWidth] = staged;
    return displayURL(file) + ' ' + w + 'w, ' + window.kalinaSiteURL(url) + ' ' + fullWidth + 'w';
  };
  window.kalinaArtworkAttributes = url => {
    const set = artworkSet(url).replaceAll('&','&amp;').replaceAll('"','&quot;');
    return set ? 'sizes="' + artworkSizes + '" srcset="' + set + '" ' : '';
  };
  window.kalinaLoadArtwork = (art,url) => {
    if (art.hasAttribute('src')) return;
    art.loading = 'lazy';
    const set = artworkSet(url);
    if (set) {
      art.sizes = artworkSizes;
      art.srcset = set;
    }
    art.src = url;
  };

  // Resolve generated markup before insertion so media never requests the domain root.
  window.kalinaSiteHTML = html => html.replace(
    /(\b(?:href|src|poster)\s*=\s*)(["'])(\/(?!\/)[^"']*)\2/g,
    (match, attribute, quote, value) => {
      // Both the initial guide and its animated replacement use this portrait.
      const asset = value === '/assets/character-3d-v2.png' && /^src/i.test(attribute)
        ? window.kalinaDisplayURL(value, 'figure') : value;
      return attribute + quote + window.kalinaSiteURL(asset) + quote;
    }
  );
})();
