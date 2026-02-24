const MODAL_MIN_CONTAINER_CLASS = "ght-modal-minimize-container";

export function initContainers() {
  // no dupliques si ya existe
  let container = document.querySelector(`.${MODAL_MIN_CONTAINER_CLASS}`);
  if (!container) {
    container = document.createElement("div");
    container.classList.add(MODAL_MIN_CONTAINER_CLASS);
    document.body.appendChild(container);
  }

  return {
    destroy() {
      // opcional: algunos prefieren NO borrar para no romper estado
      // container?.remove();
    },
  };
}
