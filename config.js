// Everything a new client needs changed lives in this file. Then run: node build.js
module.exports = {
  name: "Maison Belle", suffix: "Beauty Studio", city: "Ashburn, Virginia",
  address: "123 Sample Street, Ashburn, VA 20147", phone: "(571) 555-0142", email: "hello@maisonbelle.example",
  bookingUrl: "",          // e.g. a Vagaro, GlossGenius or Square booking link
  siteUrl: "",             // e.g. https://yourclient.com (adds canonical links)
  allowIndexing: false,    // set true for a real business
  demoNote: "Demonstration website by Aven Row Studio. Maison Belle is fictional and not an operating salon.",
  colors: { ivory: "#f8f3ec", taupe: "#d8cabc", blush: "#ead5ce", espresso: "#3a2822" },
  social: { Instagram: "#", Facebook: "#" },
  // Index 0 is Sunday. [open, close] in 24h time, null when closed.
  hours: [[11,16], null, [10,19], [10,19], [10,19], [10,19], [9,17]],
  photos: {
    hero: ["1637777277435-3c44f82fd0c9", "Salon chairs and mirrors"],
    interior: ["1626383120723-2a941488860d", "Styling chair beside a white wall"],
    pink: ["1610992015762-45dca7fa3a85", "Soft pink manicure on a white surface"],
    french: ["1762373349045-c2decd4ec3f3", "French manicure holding a small flower"],
    mauve: ["1607779097040-26e80aa78e66", "Mauve and shimmer nails against cream knit"],
    styling: ["1695527081848-1e46c06e6458", "Client having her hair styled"],
    updo: ["1774660810725-fb04e002003d", "Stylist shaping an updo"],
    blonde: ["1785456439444-5132a64f0dd7", "Stylist working on long blonde hair"],
    brow: ["1674049406179-d7bf2c263e71", "Eyebrow treatment in progress"],
    brow2: ["1718720410649-7524fcb0f0a5", "Artist shaping a client's brows"],
    lash: ["1683719312734-e31de63957ab", "Close view of long eyelashes"],
    lash2: ["1639629509821-c54cdd984227", "Defined lashes in close-up"],
    lash3: ["1589710751893-f9a6770ad71b", "Lash artist working with tweezers"]
  },
  featured: [["Nails","pink","Manicures and pedicures finished with patience."],["Hair","styling","Cuts, styling and balayage that grows out well."],["Brows","brow","Shape and colour fitted to your face."],["Lashes","lash","A lifted, tinted look without extensions."]],
  services: {
    Nails: [["Classic manicure","$35","Shaping, cuticle care, hand massage and polish."],["Gel manicure","$55","Detailed preparation with a glossy, long-wearing gel finish."],["Luxury pedicure","$65","Soak, exfoliation, massage and polish."]],
    Hair: [["Haircut & styling","$75","Consultation, wash, precision cut and blow-dry."],["Balayage","from $185","Hand-painted dimension. Final price depends on length and density."]],
    Brows: [["Brow shaping","$25","Mapping and shaping to suit your features."],["Brow tinting","$35","Soft colour for fuller-looking definition."],["Brow lamination","$85","Brushed-up, set brows with a smooth finish."]],
    Lashes: [["Lash lift & tint","$95","A gentle curl and deeper colour for your natural lashes."]]
  },
  gallery: [["Nails","pink"],["Hair","updo"],["Lashes","lash"],["Brows","brow2"],["Nails","french"],["Hair","blonde"],["Lashes","lash3"],["Nails","mauve"],["Brows","brow"],["Hair","styling"],["Lashes","lash2"]],
  testimonials: [["I left feeling like myself, only more polished.","Sample client, hair"],["Every detail of my manicure was considered.","Sample client, nails"],["My brows look natural and my mornings are shorter.","Sample client, brows"]]
};
