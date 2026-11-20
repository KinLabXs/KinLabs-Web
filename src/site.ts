export const site = {
  email: "neuxoraia@gmail.com",
  github: "https://github.com/NeuxoraAI",
  instagram: "https://www.instagram.com/neuxora_ia/",
};

// Partner names are proper nouns: not translated.
export const partners = [
  { name: "Rotary Club León", href: "https://clubrotarioleon.com/", logo: "/partners/rotary-club-leon.png", w: 1004, h: 420 },
  {
    name: "Ecosistema VIDA UG",
    tag: "Campus León",
    href: "https://www.ugto.mx/noticias/quehacer-institucional/20765-el-ecosistema-vida-ug-llega-a-leon-para-fortalecer-la-colaboracion-entre-universidad-y-sociedad",
  },
  { name: "Universidad de Guanajuato", tag: "Campus León", href: "https://www.ugto.mx/" },
] as { name: string; href: string; tag?: string; logo?: string; w?: number; h?: number }[];
