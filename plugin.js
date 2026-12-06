// Pantalla «Aplicar tema» de Susejing ZZZ Part 5 — con portadas
const THEMES = [
  { id: "zzz-arcade-duo", nombre: "ZZZ • Arcade Duo", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ-5/main/arcade-duo.webp" },
  { id: "zzz-belle-cat-sit", nombre: "ZZZ • Belle Cat Sit", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ-5/main/belle-cat-sit.webp" },
  { id: "zzz-belle-cat-stand", nombre: "ZZZ • Belle Cat Stand", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ-5/main/belle-cat-stand.webp" },
  { id: "zzz-belle-closet", nombre: "ZZZ • Belle Closet", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ-5/main/belle-closet.webp" },
  { id: "zzz-belle-couch", nombre: "ZZZ • Belle Couch", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ-5/main/belle-couch.webp" },
  { id: "zzz-belle-selfie", nombre: "ZZZ • Belle Selfie", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ-5/main/belle-selfie.webp" },
  { id: "zzz-movie-kiss", nombre: "ZZZ • Movie Kiss", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ-5/main/movie-kiss.webp" },
  { id: "zzz-movie-night", nombre: "ZZZ • Movie Night", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ-5/main/movie-night.webp" },
];
const PACK_TITLE = "Susejing ZZZ 5";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    var kids = [];
    if (t.cover) {
      kids.push({ type: "Image", url: t.cover, aspect: "16:9", fit: "cover", key: "cover_" + t.id });
    }
    kids.push({ type: "Row", mainAxisAlignment: "spaceBetween", crossAxisAlignment: "center", children: [
      { type: "Text", text: t.nombre, style: "h3" },
      { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
    ] });
    kids.push({
      type: "ElevatedButton",
      labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
      labelTextEn: on ? "Back to Kino theme" : "Apply theme",
      onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
    });
    return { type: "Card", key: "t_" + t.id, children: [{ type: "Column", padding: 14, gap: 8, children: kids }] };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    { type: "Text", text: es ? "Toca Aplicar para usar el tema en toda la app. Tambien en Ajustes > Apariencia." : "Tap Apply to use the theme across the app. Also in Settings > Appearance.", style: "body", color: "muted" }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton", icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: PACK_TITLE,
      leading: { type: "IconButton", icon: "close", labelText: es ? "Cerrar" : "Close", onPressed: { close: true } } },
    body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: children }] }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
