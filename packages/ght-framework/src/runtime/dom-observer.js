import { GHTTabs } from "../components/GHTTabs.js";

let observer = null;

export function initDomObserver() {
  if (observer) return { destroy() {} };

  observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;

      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;

        // el node mismo o descendientes
        const tabs = node.matches?.(".ght-tab")
          ? [node]
          : Array.from(node.querySelectorAll?.(".ght-tab") || []);

        tabs.forEach((tabEl) => {
          // evita doble init: marca el nodo
          if (tabEl.dataset.ghtInit === "1") return;
          tabEl.dataset.ghtInit = "1";
          new GHTTabs(tabEl);
        });
      });
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  return {
    destroy() {
      observer?.disconnect();
      observer = null;
    },
  };
}
