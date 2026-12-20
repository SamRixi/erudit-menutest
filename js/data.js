// target: point autour duquel le plat tourne (centre de l'assiette, en mètres: "x y z").
// 3D / AR: add  model: "models/<fichier>.glb"  to a dish to show its "Voir en 3D" button.
// Edit your menu here. Photos: put images/<slug-of-name>.jpg (e.g. "Mexi crunch" -> images/mexi-crunch.jpg)
// or set img:"images/anything.jpg" on an item. Items without a photo show a brown placeholder.
const CATEGORIES = [
  { id: "brunch-sale",      name: "Brunch salé" },
  { id: "bagel-toast",      name: "Bagel & Toast" },
  { id: "brunch-sucre",     name: "Brunch sucré" },
  { id: "boissons-chaudes", name: "Boissons chaudes" },
  { id: "boissons-froides", name: "Boissons froides" }
];
const ITEMS = [
  { cat: "brunch-sale", name: "Mexi crunch",         desc: "Tortilla, champignon, guacamole",          price: 2000 },
  { cat: "brunch-sale", name: "Socrates garden",     desc: "Burrata, tomates cerise, pesto",           price: 2000 },
  { cat: "brunch-sale", name: "The caesar strategy", desc: "Poulet mariné, parmesan, croûtons",        price: 1600 },
  { cat: "brunch-sale", name: "The blue network",    desc: "Pancakes salés, thon, maïs",               price: 1400, model: "models/egg_stack_plate.glb", target: "0m 0.035m 0m" },
  { cat: "brunch-sale", name: "The Erudite Pancake", desc: "Pancake géant, fromage blanc, saumon",     price: 2100 },
  { cat: "brunch-sale", name: "The thinker's lunch", desc: "Tortilla, thon, maïs, mayonnaise",         price: 1500 },
  { cat: "brunch-sale", name: "Quiche épinards",     desc: "Quiche épinards, salade composée",         price: 450 },
  { cat: "brunch-sale", name: "Quiche poulet",       desc: "Quiche poulet, salade composée",           price: 650 },
  { cat: "brunch-sale", name: "Executive Plate",     desc: "Œufs brouillés, saumon fumé, avocat",      price: 2200 },
  { cat: "brunch-sale", name: "Erudit Morning",      desc: "Œufs brouillés, toast pain de campagne",   price: 1600 },
  { cat: "brunch-sale", name: "Focus & Fork",        desc: "Pain de campagne, omelette",               price: 1200, model: "models/omelette_plate.glb", target: "0m 0.03m 0m" },
  { cat: "brunch-sale", name: "Fresh ocean",         desc: "Baguette sandwich, saumon fumé",           price: 900 },
  { cat: "brunch-sale", name: "Sandwich Caprice",    desc: "Tomate, mozzarella, pesto fait maison",    price: 700 }
];
