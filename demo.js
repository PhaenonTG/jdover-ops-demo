"use strict";

const key = "jdover-ops-synthetic-v1";
const byId = (id) => document.getElementById(id);
const example = () => ({
  messages: ["Sample project: Film an acoustic performance at dusk, using the last light through the rehearsal-room windows."],
  reference: "",
  brief: "A short acoustic performance film. Start on hands tuning the guitar, then reveal the room in one quiet wide shot.",
  revisions: [],
  updates: ["Sample draft created."],
});
let state = example();
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && Array.isArray(saved.messages) && Array.isArray(saved.revisions) && Array.isArray(saved.updates) &&
      typeof saved.reference === "string" && typeof saved.brief === "string") state = saved;
} catch {
  // Static hosting remains usable with browser storage disabled.
}
let previewUrl;
const brief = byId("brief");

function list(element, values) {
  element.replaceChildren(...values.map((value) => {
    const row = document.createElement("li");
    row.textContent = value;
    return row;
  }));
}

function render() {
  list(byId("conversation"), state.messages.slice(-12));
  list(byId("updates"), state.updates.slice(-12).reverse());
  const latest = state.revisions.at(-1);
  byId("revision").textContent = latest
    ? "Revision " + state.revisions.length + " · " + (latest.approved ? "Creatively approved" : "Awaiting review")
    : "Private sample draft";
  byId("approve").disabled = !latest || latest.approved;
  byId("reference-list").textContent = state.reference ? "Sample reference: " + state.reference : "No sample reference yet.";
}

function save(message) {
  state.brief = brief.value;
  state.updates = [...state.updates.slice(-49), message];
  try {
    localStorage.setItem(key, JSON.stringify(state));
    byId("status").textContent = message;
  } catch {
    byId("status").textContent = message + " Browser storage is unavailable for this session.";
  }
  render();
}

brief.value = state.brief;
byId("capture").addEventListener("submit", (event) => {
  event.preventDefault();
  const composer = byId("idea");
  const message = composer.value.trim();
  if (!message) return;
  state.messages = [...state.messages.slice(-11), message];
  composer.value = "";
  save("Sample message saved.");
});
byId("brainstorm").addEventListener("click", () => {
  const alternatives = "Sample worksheet: Try a single wide shot for intimacy, or start with close fragments and reveal the full room on the chorus.";
  state.messages = [...state.messages.slice(-11), alternatives];
  save("Sample creative directions added.");
});
byId("reference").addEventListener("submit", (event) => {
  event.preventDefault();
  const source = byId("source");
  const url = new URL(source.value);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
    byId("status").textContent = "Use an HTTP or HTTPS sample URL without credentials.";
    return;
  }
  state.reference = url.href;
  source.value = "";
  save("Sample reference saved.");
});
byId("media").addEventListener("change", (event) => {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = null;
  const preview = byId("preview");
  preview.replaceChildren();
  const file = event.target.files[0];
  if (!file) return;
  if (!/^(image|video)\//.test(file.type) || file.size > 20 * 1024 * 1024) {
    byId("status").textContent = "Choose a supported image or video under 20 MiB.";
    return;
  }
  const video = file.type.startsWith("video/");
  const element = document.createElement(video ? "video" : "img");
  if (video) {
    element.controls = true;
    element.playsInline = true;
    element.setAttribute("aria-label", "Sample video preview");
  } else {
    element.alt = "Sample image preview";
  }
  previewUrl = URL.createObjectURL(file);
  element.src = previewUrl;
  preview.append(element);
});
byId("submit").addEventListener("click", () => {
  if (!brief.value.trim()) {
    byId("status").textContent = "Write a sample brief before submitting a revision.";
    brief.focus();
    return;
  }
  if (state.revisions.length >= 20) {
    byId("status").textContent = "Export or reset the sample to start another set of revisions.";
    return;
  }
  state.revisions.push({ brief: brief.value.trim(), approved: false });
  save("Sample revision " + state.revisions.length + " submitted.");
});
byId("approve").addEventListener("click", () => {
  const latest = state.revisions.at(-1);
  if (!latest || latest.approved) return;
  latest.approved = true;
  save("Creative approval recorded for sample revision " + state.revisions.length + ".");
});
byId("export").addEventListener("click", () => {
  const file = new Blob([JSON.stringify({ ...state, brief: brief.value, synthetic: true }, null, 2)], { type: "application/json" });
  const href = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = href;
  link.download = "jdover-ops-sample.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
});
byId("reset").addEventListener("click", () => {
  state = example();
  brief.value = state.brief;
  byId("idea").value = "";
  byId("source").value = "";
  byId("media").value = "";
  byId("media").dispatchEvent(new Event("change"));
  save("Sample reset.");
});
render();
