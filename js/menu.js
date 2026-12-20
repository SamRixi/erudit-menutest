const $ = s => document.querySelector(s);
const slug = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const money = new Intl.NumberFormat("fr-FR");
const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || "";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const fromUrl = (new URLSearchParams(location.search).get("categories") || "").split(",")[0];
let active = CATEGORIES.some(c => c.id === fromUrl) ? fromUrl : "all";

function renderChips() {
  const all = [{ id: "all", name: "Tout" }, ...CATEGORIES];
  $("#chips").innerHTML = all.map(c =>
    `<button class="chip" type="button" data-id="${c.id}" aria-pressed="${c.id === active}">${esc(c.name)}</button>`).join("");
}

function renderList() {
  const items = ITEMS.filter(i => active === "all" || i.cat === active);
  $("#title").textContent = active === "all" ? "Tout le menu" : catName(active);
  $("#list").innerHTML = items.length ? items.map(i => `
    <article class="card">
      <div class="thumb"><img src="${esc(i.img || "images/" + slug(i.name) + ".jpg")}" alt="${esc(i.name)}" loading="lazy" onerror="this.hidden=true"></div>
      <div class="info">
        <h3>${esc(i.name)}</h3>
        <p>${esc(i.desc)}</p>
        <div class="price">${money.format(i.price)} DA</div>
        <div class="cat">Catégorie : ${esc(catName(i.cat))}</div>
        ${i.model ? `<button class="view3d" type="button" data-model="${esc(i.model)}" data-name="${esc(i.name)}" data-target="${esc(i.target || "auto auto auto")}">Voir en 3D</button>` : ""}
      </div>
    </article>`).join("") : `<p class="empty">Aucun plat dans cette catégorie pour le moment.</p>`;
}

$("#chips").addEventListener("click", e => {
  const b = e.target.closest(".chip");
  if (!b) return;
  active = b.dataset.id;
  history.replaceState(null, "", active === "all" ? "menu.html" : "menu.html?categories=" + active);
  renderChips(); renderList();
});
renderChips(); renderList();

const dlg = $("#viewer"), mv = $("#mv");
document.addEventListener("click", e => {
  const b = e.target.closest(".view3d");
  if (!b) return;
  mv.alt = "Modèle 3D : " + b.dataset.name;
  mv.cameraTarget = b.dataset.target; mv.src = b.dataset.model;
  $("#vtitle").textContent = b.dataset.name;
  dlg.showModal(); resetView();
});
$("#close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
const HOME = "30deg 62deg 140%";
async function resetView() {
  mv.cameraOrbit = "30deg 61deg 141%"; mv.fieldOfView = "auto";
  await mv.updateComplete;
  mv.cameraOrbit = HOME; mv.jumpCameraToGoal();
}
$("#reset").addEventListener("click", resetView);
