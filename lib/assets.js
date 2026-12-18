/* Icon paths: one set, 2px stroke, 24 grid. Concept icons come from Icons8 "Simple Small" (free PNG,
   credit link in the footer), drawn as a CSS mask so they take the text colour. UI glyphs stay as SVG. */
export const PATHS = {
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z", arrow: "M5 12h14M13 6l6 6-6 6", arrowLeft: "M19 12H5M11 6l-6 6 6 6", chev: "m6 9 6 6 6-6", chevR: "m9 6 6 6-6 6", plus: "M12 5v14M5 12h14", x: "M18 6 6 18M6 6l12 12",
  building: "M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17M15 9h4a1 1 0 0 1 1 1v11M2 21h20M8 7h3M8 11h3M8 15h3",
  piling: "M4 21h16M8 3v18M16 3v18M8 7h8M8 12h8M8 17h8", truck: "M3 17V6a1 1 0 0 1 1-1h10v12M14 9h4l3 4v4h-2M3 17h2M9 17h6M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  beam: "M4 5h16M4 19h16M12 5v14M8 5v2M16 5v2M8 17v2M16 17v2", road: "M5 21 9 3M19 21 15 3M12 6v2M12 11v2M12 16v2", home: "M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6",
  factory: "M3 21V10l6 4V10l6 4V6l6 3v12zM3 21h18", hardhat: "M3 18h18M5 18v-3a7 7 0 0 1 14 0v3M10 8V5h4v3", ruler: "M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2",
  layers: "m12 3 9 5-9 5-9-5zM3 13l9 5 9-5", shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z", gauge: "M12 14l4-5M4 18a9 9 0 1 1 16 0", drill: "M12 3v4M8 7h8l-1 5H9zM12 12v9M10 16l4 2",
  anchor: "M12 7v14M5 13a7 7 0 0 0 14 0M8 11h8M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4", package: "m12 3 8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12 4 7.5",
  crane: "M6 21V4h2v17M4 21h8M8 4h13M8 8l6-4M17 4v6M15 10h4v3h-4z", route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2", spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2", mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  pin: "M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4", calendar: "M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M18 14a6 6 0 0 1 4 7", target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6", heart: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",
  leaf: "M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l8-8", award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14 7 21l5-3 5 3-1.5-7", handshake: "M3 11l4-4 5 2 5-2 4 4-7 7a2 2 0 0 1-3 0zM12 9l-3 3a1.5 1.5 0 0 0 2 2l2-2",
  trend: "M3 17 9 11l4 4 8-8M15 7h6v6", briefcase: "M3 8h18v12H3zM8 8V5h8v3M3 13h18", check: "M5 12l5 5 9-10", alert: "M12 8v5M12 16h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4", quote: "M7 11H4V7h4v4l-2 6M17 11h-3V7h4v4l-2 6", history: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l4 2",
  sitemap: "M10 3h4v4h-4zM3 17h4v4H3zM10 17h4v4h-4zM17 17h4v4h-4zM12 7v5M5 17v-3h14v3", book: "M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 19V5", compass: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9l-2 5-5 2 2-5z",
  news: "M4 5h13v14H5a1 1 0 0 1-1-1zM17 9h3v9a1 1 0 0 1-2 0M7 9h6M7 13h6M7 16h4", grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  facebook: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z", linkedin: "M4 9h4v12H4zM6 6.5V6.4M10 9h4v2a4 4 0 0 1 7 2v8h-4v-7a2 2 0 0 0-4 0v7h-3z",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01", youtube: "M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z",
  whatsapp: "M4 20l1.3-4A8 8 0 1 1 8 18.7zM9.2 8.5c-.4 2.6 3.5 6.6 6.3 6.3l.6-1.6-2-1-1 1c-1.2-.5-2.3-1.6-2.8-2.8l1-1-1-2z"
};
/* Concept icons come from Icons8 "Simple Small" (free PNG, credit link in the footer). They are drawn
   as a mask so they take the current text colour and follow the palette. UI glyphs stay as SVG. */
export const I8 = { building: "building", piling: "oil-rig", truck: "truck", beam: "metal", road: "road", home: "home", factory: "factory",
  hardhat: "helmet", ruler: "ruler", layers: "layers", shield: "shield", gauge: "speedometer", drill: "drill", anchor: "anchor",
  package: "package", crane: "crane", route: "route", clock: "clock", spark: "sparkling", phone: "phone", mail: "new-post",
  pin: "marker", calendar: "calendar", users: "conference-call", target: "goal", eye: "visible", heart: "like", leaf: "leaf",
  award: "trophy", handshake: "handshake", trend: "line-chart", briefcase: "briefcase", history: "time-machine",
  sitemap: "tree-structure", book: "book", compass: "compass", news: "news", grid: "grid", lock: "lock", whatsapp: "whatsapp", bolt: "lightning-bolt" };

/* Stock photo pools (Unsplash, free licence): placeholders until DPJ supplies real photos */
export const POOLS = {
  construction: ["1541888946425-d81bb19240f5", "1504307651254-35680f356dfd", "1508450859948-4e04fabaa4ea", "1589939705384-5185137a7f0f", "1587582423116-ec07293f0395", "1531834685032-c34bf0d84c77", "1429497419816-9ca5cfb4571a", "1607027919479-e12efc3525b5", "1539788442914-af8df1f9f80d", "1563166423-482a8c14b2d6", "1503708928676-1cb796a0891e", "1529926691761-20fb82067c71"],
  hero: ["1541888946425-d81bb19240f5", "1569169513673-2cecbfc943a9", "1628645419184-26a1f2757340", "1618582948377-cd7eb0e8cb14"],
  piling: ["1628645419184-26a1f2757340", "1630288214173-a119cf823388", "1582540730843-f4418d96ccbe", "1569925457326-59b1c3611227", "1649807533255-bbc9c9fb7d77", "1575281923032-f40d94ef6160", "1610477865545-37711c53144d"],
  transport: ["1618582948377-cd7eb0e8cb14", "1622645636770-11fbf0611463", "1629807472592-2649bfa09f9c", "1671022412547-75c4cb01f47e", "1618906460527-05607b30f84b", "1624084340915-8ef036692deb", "1611746351408-c0a1346be8e8", "1686945127938-0296f10937ed"],
  steel: ["1504328345606-18bbc8c9d7d1", "1609627016501-b862497c7294", "1622109912940-2bddde35274d", "1493476523860-a6de6ce1b0c3", "1609348632802-b952f368fc3a", "1509024368907-57294758cfc5", "1668140736531-d23950307b3c", "1724814884431-5f931c9620ae"],
  portrait: ["1560250097-0b93528c311a", "1585240975858-7264fd020798", "1648474484044-bb82df2f5a1f", "1640531005390-38bd92755d6a", "1637589267610-6c66fc2a086b", "1758518727984-17b37f2f0562", "1718209881007-c0ecdfc00f9d", "1617244147299-5ef406921c35"],
  community: ["1652971876875-05db98fab376", "1628717341663-0007b0ee2597", "1593113598332-cd288d649433", "1559027615-cd4628902d4a"],
  office: ["1598368195835-91e67f80c9d7", "1649688066830-a0cf04d1bc41", "1598367815092-a2c0cbc1ea3d", "1748050868733-f5db24b7e154"]
};
