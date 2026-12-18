// Samma sparade typ, namn och bild i Vinterlådan, förrådet och på båda kartorna.
window.matteparkenWinterFlowers = Object.freeze([
  ["Hellebore", "Julros", "🌼", "julros"],
  ["Hyacinth", "Hyacint", "🪻", "hyacint"],
  ["Poinsettia", "Julstjärna", "🌺", "julstjarna"],
  ["Amaryllis", "Amaryllis", "🌺", "amaryllis"],
  ["Cyclamen", "Cyklamen", "🌸", "cyklamen"],
  ["ChristmasCactus", "Julkaktus", "🌵", "julkaktus"],
  ["Snowdrop", "Snödroppe", "🤍", "snodroppe"],
  ["Aconite", "Vintergäck", "🌼", "vintergack"]
].map(([id, name, icon, file]) => Object.freeze({
  type: "winterFlower" + id, name, icon, sprite: "assets/winter-flowers/" + file + ".png"
})));
