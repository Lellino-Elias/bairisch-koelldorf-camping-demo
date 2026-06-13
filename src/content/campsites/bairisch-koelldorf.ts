import type { CampsiteConfig } from "../types";

/**
 * Camping im Thermenland — Campingplatz Bairisch Kölldorf (8344 Bad Gleichenberg, Steiermark).
 * Inhalte zu 100 % aus raw/digest dieses Leads. Du-Anrede. Bilder ausschließlich von DIESEM Platz.
 */
const IMG = "/campsites/bairisch-koelldorf";

const bairischKoelldorf: CampsiteConfig = {
  name: "Camping im Thermenland",
  shortName: "Thermenland",
  slug: "bairisch-koelldorf",
  ort: "Bairisch Kölldorf",
  region: "Steiermark",
  brandKind: "Camping",
  regionLong: "Thermen- & Vulkanland · Steiermark · Österreich",

  heroVariant: "center",

  claim: "Ganzjährig campen im Thermen- & Vulkanland",
  claimEmphasis: "Thermen- & Vulkanland",
  emailDetail: "euer überdachter Pool mit aufschiebbarer Überdachung",
  intro:
    "95 großzügige Stellplätze, ein überdachter Pool mit Schiebedach und die Therme der Ruhe nur drei Kilometer weiter — und das ganze Jahr über für dich geöffnet, mitten im steirischen Thermen- & Vulkanland.",

  logo: { src: `${IMG}/logo-e4344c8356.png`, alt: "Camping im Thermen- & Vulkanland Steiermark — Logo" },

  statement: {
    text: "Seit dem Jahr 2000 führen wir unseren Platz mit Herzblut — heute mit fünf ADAC-Sternen, und man merkt jedem Detail an, dass uns Camper am Herzen liegen.",
    emphasis: "fünf ADAC-Sternen",
  },

  pillars: [
    {
      title: "Überdachter Pool mit Schiebedach",
      text: "Unser überdachter Pool lädt von April bis Oktober zum Baden, ganz gleich wie das Wetter ist.",
      image: { src: `${IMG}/amenity-7e8079ef5d.webp`, alt: "Überdachter Swimmingpool des Campingplatzes Bairisch Kölldorf" },
    },
    {
      title: "Sanitär nach ADAC-Maßstab",
      text: "Einzelwaschkabinen, Familienbäder und ein Behindertenbad — das Sanitärgebäude ist vom ADAC mit vier Sternen für Ausstattung und Sauberkeit bewertet.",
      image: { src: `${IMG}/gallery-cf524eedd4.webp`, alt: "Modernes Sanitärgebäude mit Waschkabinen am Campingplatz" },
    },
    {
      title: "Café & Rezeption am Platz",
      text: "Direkt am Campingplatz sorgen das Café-Restaurant und unser Team Herbert und Kerstin für kurze Wege und persönliche Betreuung.",
      image: { src: `${IMG}/gallery-bac62f7c9a.webp`, alt: "Rezeption und Café-Restaurant am Campingplatz Bairisch Kölldorf" },
    },
  ],

  usps: [
    "Ganzjährig geöffnet",
    "Überdachter Pool",
    "95 parzellierte Stellplätze",
    "ADAC 5 Sterne",
    "Hunde willkommen",
    "Freies WLAN",
  ],

  trust: {
    heading: "Darauf ist im Thermenland Verlass",
    headingEmphasis: "Thermenland",
    intro:
      "Familiär geführt seit dem Jahr 2000, vom ADAC als Superplatz und von Beyond Camping als Liebling 2024 ausgezeichnet — und das ganze Jahr für dich geöffnet, mitten im Kurort Bad Gleichenberg.",
  },

  awards: [
    { label: "ADAC Superplatz 2024 · 5 Sterne", image: { src: `${IMG}/award-226ae94651.png`, alt: "ADAC Superplatz 2024 — 5 Sterne" } },
    { label: "Beliebtester Beyond Camping Platz 2024" },
  ],

  hero: {
    aerial: { src: `${IMG}/gallery-e0438536cb.webp`, alt: "Luftaufnahme des Campingplatzes Bairisch Kölldorf im Thermen- & Vulkanland" },
  },

  camping: {
    heading: "Dein Campingtag im Thermenland",
    intro:
      "Vom Stellplatz mit Strom- und Wasseranschluss bis zum überdachten Pool: alles, was du für entspannte Tage brauchst, liegt nah beieinander.",
    features: [
      {
        title: "95 parzellierte Stellplätze",
        text: "Von 90 bis 100 m² groß, jeder mit Wasser-, Abwasser- und Stromanschluss — für Wohnwagen, Wohnmobil, Campingbus und Zelt.",
        image: { src: `${IMG}/gallery-1b825e2772.webp`, alt: "Platzplan des Campingplatzes Bairisch Kölldorf mit 95 Stellplätzen" },
      },
      {
        title: "Pool & Sonnenterrasse",
        text: "Rund um den überdachten Pool laden Sonnenterrasse, Liegestühle und eine Tischtennisplatte zum Verweilen ein.",
        image: { src: `${IMG}/gallery-c9e54fc487.webp`, alt: "Sonnenterrasse am überdachten Pool des Campingplatzes" },
      },
      {
        title: "Warmwasser inklusive",
        text: "In den Einzelkabinen duschst du mit kostenlosem Kalt- und Warmwasser — modern gefliest und nur ein paar Schritte vom Stellplatz entfernt.",
        image: { src: `${IMG}/gallery-9b771e02ca.webp`, alt: "Geflieste Dusche im Sanitärgebäude des Campingplatzes" },
      },
    ],
  },

  anreise: {
    heading: "Mitten im Vulkanland — und gut erreichbar",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A2 Südautobahn bis Abfahrt Gleisdorf Süd, dann rund 30 km Richtung Feldbach und Bad Gleichenberg — von dort ist Bairisch Kölldorf ausgeschildert.",
      },
      {
        title: "Mit der Bahn",
        text: "Nächster Bahnhof ist Feldbach an der Steirischen Ostbahn, rund 15 km entfernt — weiter mit Bus oder dem regionalen Anruftaxi „Gasti“.",
      },
      {
        title: "Lage & Koordinaten",
        text: "Ortsangabe 8344 Bairisch Kölldorf (nicht Bad Gleichenberg) — Navi-Koordinaten 46.875618, 15.934590.",
      },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Thermenland-Platz",
    headingEmphasis: "Thermenland-Platz",
    intro:
      "Von der gepflegten Anlage über die Sanitärräume bis zum barrierefreien Bad — ein paar Blicke auf unseren Campingplatz im Vulkanland.",
    tag: "Ganzjährig geöffnet",
    images: [
      { src: `${IMG}/gallery-ad998bca6a.webp`, alt: "Gepflegte Außenanlage mit Sanitärgebäude am Campingplatz" },
      { src: `${IMG}/gallery-0a72c05cda.webp`, alt: "Sanitärraum mit Waschkabinen am Campingplatz Bairisch Kölldorf" },
      { src: `${IMG}/gallery-ebe684317d.webp`, alt: "Barrierefreies Bad mit Haltegriffen am Campingplatz" },
      { src: `${IMG}/gallery-72e056fd76.webp`, alt: "Beleuchtete Stellplätze mit Wohnwagen am Campingplatz Bairisch Kölldorf bei Abenddämmerung" },
    ],
  },

  booking: {
    heading: "Jetzt deinen Platz im Thermenland sichern",
    headingEmphasis: "Thermenland",
    intro:
      "Wähle Zeitraum und Personen — wir melden uns persönlich mit deiner Verfügbarkeit. Deine Anfrage ist unverbindlich.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise Hauptsaison 2026: Standgebühr inkl. 2 Personen — zzgl. € 2 Nächtigungsabgabe je Person/Nacht (bar) und Strom € 0,80/kWh. Hund € 2,50/Nacht.",
    highlight: {
      title: "Ganzjährig geöffnet",
      text: "Camping zu jeder Jahreszeit — der überdachte Pool wartet von April bis Oktober.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz (Caravan/Wohnmobil)", perNight: 28, perExtraGuest: 9 },
      { id: "zelt", label: "Zeltplatz", perNight: 23.6, perExtraGuest: 9 },
    ],
  },

  kontakt: {
    tel: "+43 3159/2342 205",
    telHref: "tel:+4331592342205",
    mail: "gde@bad-gleichenberg.gv.at",
    adresse: "Bairisch Kölldorf 240 · 8344 Bad Gleichenberg · Steiermark",
    coords: { lat: 46.875618, lng: 15.934590 },
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise", href: "#booking" },
    { label: "Anreise", href: "#anreise" },
  ],
};

export default bairischKoelldorf;
