/* Boot. */
function start(data) {
  pickLang();                             // the browser's language first, so that anything named while loading is named in it
  loadDB();
  if (data && data.db) { try { DB = cleanDB(data.db); } catch (e) {} }   // state handed over by the viewer during a live update
  for (const id of QIDS) VIEWS[id] = v => viewQuest(v, quest(id));
  pickLang();
  window.addEventListener('hashchange', render);
  window.addEventListener('pagehide', () => save(true));
  render();
}
try { if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ db: DB })); } catch (e) {}
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start);
else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
