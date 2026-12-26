/* RODAXI avatar preview — uses the two GLB assets stored in this branch. */
(() => {
  const MAN_MODEL = "https://raw.githubusercontent.com/xxmilocatsxx-sys/Rodaxi/caelus/public/assets/avatars/ImageToStl.com_CAELUS_Man_and_Woman_Rigs.glb";
  const WOMAN_MODEL = "https://raw.githubusercontent.com/xxmilocatsxx-sys/Rodaxi/caelus/public/assets/avatars/ImageToStl.com_CAELUS_Female_Rig_DOWNLOAD.glb";
  const KEY = "rodaxi-avatar-rig";
  let selected = localStorage.getItem(KEY) || "man";
  let viewerReady = false;

  function loadViewer() {
    if (customElements.get("model-viewer")) { viewerReady = true; return; }
    if (document.querySelector('script[data-rodaxi-model-viewer]')) return;
    const script = document.createElement("script");
    script.type = "module";
    script.dataset.rodaxiModelViewer = "true";
    script.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js";
    script.onload = () => { viewerReady = true; updateModel(); };
    script.onerror = () => {
      const status = document.querySelector("#avatar-status");
      if (status) status.textContent = "The 3D preview library could not load. Check your connection and reload.";
    };
    document.head.appendChild(script);
  }

  function updateModel() {
    const viewer = document.querySelector("#rodaxi-model");
    const status = document.querySelector("#avatar-status");
    if (!viewer) return;
    viewer.src = selected === "woman" ? WOMAN_MODEL : MAN_MODEL;
    viewer.alt = selected === "woman" ? "RODAXI woman avatar rig" : "RODAXI man avatar rig";
    if (status) status.textContent = (selected === "woman" ? "Woman rig" : "Man rig") + " selected. Your choice is saved on this device.";
    document.querySelectorAll("[data-rig]").forEach(button => {
      const active = button.dataset.rig === selected;
      button.classList.toggle("selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function renderAvatar() {
    if (location.hash.slice(1).split("?")[0] !== "avatar") return;
    const app = document.querySelector("#app");
    if (!app) return;
    app.innerHTML = `
      <div class="page-head">
        <p class="eyebrow">RODAXI AVATAR STUDIO</p>
        <h1>Customize your avatar</h1>
        <p class="muted">Preview the available starter rigs and choose which one to use as your starting avatar.</p>
      </div>
      <section class="panel avatar-editor">
        <div class="avatar-preview-wrap">
          <model-viewer id="rodaxi-model" camera-controls auto-rotate shadow-intensity="1" exposure="1" environment-image="neutral" loading="eager" alt="RODAXI avatar preview"></model-viewer>
        </div>
        <div class="avatar-options">
          <h2>Choose a starter rig</h2>
          <div class="rig-buttons">
            <button class="action rig-choice" data-rig="man" aria-pressed="false" type="button">Man rig</button>
            <button class="action rig-choice" data-rig="woman" aria-pressed="false" type="button">Woman rig</button>
          </div>
          <p id="avatar-status" class="muted" role="status" aria-live="polite">Loading 3D preview…</p>
          <p class="form-note">Your selection is saved in this browser on this device. It is not yet synced to your RODAXI account.</p>
        </div>
      </section>
      <p class="center muted"><a href="#profile">Back to profile</a></p>`;
    app.querySelectorAll("[data-rig]").forEach(button => button.addEventListener("click", () => {
      selected = button.dataset.rig;
      localStorage.setItem(KEY, selected);
      updateModel();
    }));
    loadViewer();
    if (customElements.get("model-viewer")) updateModel();
  }

  window.addEventListener("hashchange", renderAvatar);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderAvatar);
  else renderAvatar();
})();
