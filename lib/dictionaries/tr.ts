/**
 * Turkish copy. Mirrors lib/dictionaries/en.ts exactly — the `Dictionary` type
 * is derived from the English file, so if a key is missing or misspelled here
 * the build fails instead of silently shipping English text.
 *
 * Curly braces mark the serif-accent words, same as in English.
 */
import type { Dictionary } from "./en";

export const tr: Dictionary = {
  meta: {
    role: "Grafik Tasarımcı",
    tagline:
      "Ankara merkezli grafik tasarımcı; iddialı ekipler için marka kimlikleri, ambalaj ve dijital deneyimler tasarlıyor.",
    keywords: [
      "grafik tasarımcı",
      "marka kimliği",
      "kreatif direksiyon",
      "ambalaj tasarımı",
      "Ankara",
      "Türkiye",
    ],
    ogAlt: "portfolyo",
    langName: "Türkçe",
    switchTo: "EN",
    switchToLabel: "Switch to English",
  },

  nav: [
    { label: "İşler", href: "/#work" },
    { label: "Hakkında", href: "/#about" },
    { label: "Hizmetler", href: "/#services" },
    { label: "Süreç", href: "/#process" },
    { label: "İletişim", href: "/#contact" },
  ],

  a11y: {
    skip: "İçeriğe geç",
    home: "ana sayfa",
    menu: "menü",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    primaryNav: "Ana menü",
    backToTop: "Başa dön",
    toDark: "Koyu moda geç",
    toLight: "Açık moda geç",
  },

  hero: {
    headline: ["markaları", "unutulmaz kılan", "{tasarım.}"],
    cta: "seçili işler",
    disciplinesLabel: "( ne yapıyorum )",
    disciplines: ["marka kimliği", "kreatif direksiyon", "ambalaj", "editöryel", "dijital"],
    indexLabel: "( seçili dizin )",
    statsLabel: "( rakamlarla )",
    stats: [
      { value: 6, suffix: "+", label: "yıllık tasarım pratiği" },
      { value: 40, suffix: "+", label: "tamamlanan proje" },
      { value: 25, suffix: "+", label: "dünya çapında müşteri" },
      { value: 4, suffix: "", label: "tasarım ödülü" },
    ],
    scroll: "( kaydır )",
  },

  about: {
    label: "hakkında",
    headline: [
      "iyi tasarım bağırmaz.",
      "ikna eder — ben de markaları",
      "tam olarak bu",
      "{sakin özgüvenle} kurarım.",
    ],
    paragraphs: [
      "ben {firstName} — {city}’da çalışan, çok disiplinli bir grafik tasarımcıyım. pratiğim marka kimliği, ambalaj ve dijital arasında geziniyor; farklı yüzeyler, aynı ölçüt: bir bakışta okunan netlik.",
      "sesini arayan girişimlerle ve o sesi keskinleştirmek isteyen stüdyolarla, dünyanın her yerinden çalışıyorum — ilk eskizden son dosyalara kadar. küçük ekip, dürüst süreç, lansmandan çok sonra da ayakta duran işler.",
    ],
    cta: "konuşalım",
  },

  clients: {
    label: "seçili müşteriler",
    title: "Seçili müşteriler",
    note: "( işini ciddiye alan ekiplerin tercihi )",
  },

  featured: {
    label: "öne çıkan işler",
    headline: ["seçili {işler}"],
    blurb:
      "Kimlik, ambalaj ve dijital — ilk eskizden lansman gününe kadar uçtan uca kurgulanır.",
    viewCase: "vakayı incele",
    more: "daha fazlası aşağıda",
  },

  gallery: {
    label: "diğer işler",
    headline: ["tüm {işler}"],
    count: "( {total} proje — 2023 → 2025 )",
    note: "( tüm arşiv talep üzerine paylaşılır )",
    empty: "( henüz proje yok — content/projects/ içine bir klasör ekleyin )",
  },

  process: {
    label: "süreç",
    headline: ["net adımlar,", "{tahmin yok.}"],
    blurb:
      "Her proje aynı dört adımdan geçer — işin ölçüsüne göre büyür, ama asla atlanmaz. Nerede olduğumuzu ve sırada ne olduğunu her zaman bilirsiniz.",
    steps: [
      {
        title: "keşfet",
        description:
          "İşe markanın içinden başlarım — denetim, konuşmalar, rakipler, hedefler. Tek bir çizgi çizilmeden önce brief keskinleşir.",
        deliverables: ["denetim", "araştırma", "brief"],
      },
      {
        title: "tanımla",
        description:
          "Bulgular bir bakış açısına dönüşür: strateji, kreatif yön ve moodboard’lar — tasarım başlamadan birlikte onaylanır.",
        deliverables: ["strateji", "yön", "moodboard"],
      },
      {
        title: "tasarla",
        description:
          "Kimlik sistemi şekillenir — logo, tipografi, renk, düzen. Açık şekilde ilerlerim; hiçbir şey sürpriz olmaz.",
        deliverables: ["kimlik", "sistem", "iterasyon"],
      },
      {
        title: "teslim et",
        description:
          "Lansman ve sonrasında tutarlı kalmak için gereken her şey: kılavuzlar, her formatta dosyalar ve yayına alırken destek.",
        deliverables: ["kılavuz", "dosyalar", "lansman"],
      },
    ],
  },

  services: {
    label: "hizmetler",
    headline: ["bir markanın görünür", "olmak için {ihtiyacı olan} her şey."],
    blurb:
      "Altı disiplin, tek bir standart — zamanında teslim edilen ve akılda kalan işler. Aşağıdaki her satır aynı yerde biter: bir sohbet.",
    startLabel: "projeye başla",
    items: [
      {
        name: "marka kimliği",
        blurb: "her yerde ayakta duran logo, tipografi ve renk sistemleri",
      },
      {
        name: "kreatif direksiyon",
        blurb: "moodboard’dan lansmana tek ve keskin bir görsel bakış",
      },
      { name: "ambalaj tasarımı", blurb: "raftan alınan, saklanan ve fotoğraflanan bir duruş" },
      { name: "web & dijital", blurb: "sadece beğenilmek için değil, kullanılmak için arayüzler" },
      { name: "sunum tasarımı", blurb: "hikâyeniz, oda “evet” diyene kadar slayt slayt" },
      { name: "motion & sosyal", blurb: "kaydırmayı durduracak kadar özenli içerik" },
    ],
  },

  contact: {
    label: "iletişim",
    title: "İletişim",
    marquee: "birlikte çalışalım",
    prompt: "( aklınızda bir proje mi var? )",
    availability: "Yeni projelere açığım",
    signoff: "ne inşa ettiğinizi anlatın — insanların onu nasıl gördüğünü ben şekillendireyim.",
  },

  footer: {
    rights: "tüm hakları saklıdır",
  },

  work: {
    allWork: "tüm işler",
    caseStudy: "vaka çalışması",
    client: "müşteri",
    year: "yıl",
    services: "hizmetler",
    scope: "kapsam",
    overview: "genel bakış",
    tools: "araçlar",
    links: "bağlantılar",
    gallery: "Proje galerisi",
    overviewSr: "Proje genel bakışı",
    visual: "görsel",
    cover: "kapak",
    previous: "önceki",
    next: "sonraki",
    backToAll: "( tüm işlere dön )",
    nav: "Proje gezinmesi",
    viewProject: "projeyi gör",
  },

  notFound: {
    label: "( 404 — sayfa yok )",
    headline: "Bu sayfa {kaybolmuş.}",
    back: "← ana sayfaya dön",
  },
};
