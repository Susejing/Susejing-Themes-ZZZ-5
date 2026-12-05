// Apply screen for Susejing ZZZ Part 5
const THEMES = [
  { id: "zzz-arcade-duo", nameEs: "ZZZ • Arcade Duo", nameEn: "ZZZ • Arcade Duo" },
  { id: "zzz-belle-cat-sit", nameEs: "ZZZ • Belle Cat Sit", nameEn: "ZZZ • Belle Cat Sit" },
  { id: "zzz-belle-cat-stand", nameEs: "ZZZ • Belle Cat Stand", nameEn: "ZZZ • Belle Cat Stand" },
  { id: "zzz-belle-closet", nameEs: "ZZZ • Belle Closet", nameEn: "ZZZ • Belle Closet" },
  { id: "zzz-belle-couch", nameEs: "ZZZ • Belle Couch", nameEn: "ZZZ • Belle Couch" },
  { id: "zzz-belle-selfie", nameEs: "ZZZ • Belle Selfie", nameEn: "ZZZ • Belle Selfie" },
  { id: "zzz-movie-kiss", nameEs: "ZZZ • Movie Kiss", nameEn: "ZZZ • Movie Kiss" },
  { id: "zzz-movie-night", nameEs: "ZZZ • Movie Night", nameEn: "ZZZ • Movie Night" }
];
const PACK_TITLE = "Susejing ZZZ Part 5";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    return {
      type: "Card",
      key: "t_" + t.id,
      children: [{
        type: "Column",
        padding: 14,
        gap: 8,
        children: [
          {
            type: "Row",
            mainAxisAlignment: "spaceBetween",
            crossAxisAlignment: "center",
            children: [
              { type: "Text", text: es ? t.nameEs : t.nameEn, style: "h3" },
              { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
            ]
          },
          {
            type: "ElevatedButton",
            labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
            labelTextEn: on ? "Back to Kino theme" : "Apply theme",
            onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
          }
        ]
      }]
    };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    {
      type: "Text",
      text: es
        ? "Toca Aplicar para usar el tema en toda la app. Tambien en Ajustes > Apariencia."
        : "Tap Apply to use the theme across the app. Also in Settings > Appearance.",
      style: "body",
      color: "muted"
    }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton",
    icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: {
      type: "AppBar",
      mergeWithKinoBar: true,
      dense: true,
      title: PACK_TITLE,
      leading: {
        type: "IconButton",
        icon: "close",
        labelText: es ? "Cerrar" : "Close",
        onPressed: { close: true }
      }
    },
    body: {
      type: "SingleChildScrollView",
      children: [{ type: "Column", padding: 16, gap: 12, children: children }]
    }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
