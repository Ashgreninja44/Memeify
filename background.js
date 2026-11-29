const LOOT_TABLE = [
  { chance: 1 / 500, src: "memes/clapping-cat.mp4" },
  { chance: 1 / 300, src: "memes/nokia.mp4" },
  { chance: 1 / 200, src: "memes/subway-surfers.mp4" },
  { chance: 1 / 100, src: "memes/metal-pipe.mp4" },
  { chance: 1 / 50,  src: "memes/hee-hee.mp4" }
];

chrome.tabs.onCreated.addListener((tab) => {
  const targetUrl = tab.pendingUrl || tab.url || "";
  if (targetUrl !== "chrome://newtab/") return;

  for (const item of LOOT_TABLE) {
    if (Math.random() < item.chance) {
      const memePage = chrome.runtime.getURL(`newtab.html?src=${encodeURIComponent(item.src)}`);
      chrome.tabs.update(tab.id, { url: memePage });
      break;
    }
  }
});
