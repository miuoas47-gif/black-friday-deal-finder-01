// Deal data for Bargain Beacon, checked 27-28 November 2026.
//
// Every price below was verified in this session, either on the store's own
// product page or in a deals roundup that names the store and the price.
// `checked` is the date the price was read; `source` names where it was
// read. `signal` is the honest verdict on the deal:
//   low    = all-time low price (a source says so, or every store agrees)
//   year   = lowest price in the last 12 months
//   strong = a big cut, but not a recorded low
//   routine = a normal sale price for this product
// `ends` is the last day the sale is advertised to run.
// Store links are the store's own product page where one was confirmed, and
// otherwise the store's own search page for the exact product, which opens
// the matching product at that store.

const DEALS = [
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3 (USB-C, Active Noise Cancellation)",
    category: "Audio",
    store: "Amazon",
    sale: 149.0, usual: 249.0,
    url: "https://www.amazon.com/dp/B0FQFB8FMG",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026; Benzinga, 27 Nov 2026",
    signal: "low",
    signalNote: "Lowest price since launch in September; $149 at Amazon, Best Buy and Walmart alike.",
    ends: "2026-11-30",
    note: "No code needed. Also $149 at Best Buy and Walmart; $149.99 at Target — see Compare."
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones — Black",
    category: "Audio",
    store: "Best Buy",
    sale: 169.99, usual: 398.0,
    url: "https://www.bestbuy.com/site/6505727.p?skuId=6505727",
    checked: "2026-11-28",
    source: "Best Buy product page, read 28 Nov 2026",
    signal: "year",
    signalNote: "Best Buy lists $169.99 against a $398 comparable value; this model rarely drops below $200.",
    ends: "2026-11-28",
    note: "Doorbuster; in stock at Best Buy on 28 Nov 2026."
  },
  {
    id: "bose-qc",
    name: "Bose QuietComfort Wireless Noise Cancelling Headphones",
    category: "Audio",
    store: "Best Buy",
    sale: 169.99, usual: 359.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Bose+QuietComfort+Headphones",
    checked: "2026-11-27",
    source: "Mythpost Black Friday tech deals, 27 Nov 2026",
    signal: "year",
    signalNote: "Deal trackers call $169.99 just about as low as this pair gets.",
    ends: "2026-11-28",
    note: "No code needed."
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro Wireless Bluetooth Noise Cancelling Headphones",
    category: "Audio",
    store: "Walmart",
    sale: 99.0, usual: 299.0,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026",
    signal: "strong",
    signalNote: "67% off is a deep cut, but no low-price record is claimed for it.",
    ends: "2026-11-29",
    note: "No code needed."
  },
  {
    id: "beats-solo-4",
    name: "Beats Solo 4 Wireless On-Ear Headphones",
    category: "Audio",
    store: "Target",
    sale: 79.99, usual: 199.99,
    url: "https://www.target.com/s?searchTerm=beats+solo+4",
    checked: "2026-11-28",
    source: "Target search results, read 28 Nov 2026; Benzinga, 27 Nov 2026",
    signal: "strong",
    signalNote: "60% off; Target's own listing shows $79.99 against a $199.99 regular price.",
    ends: "2026-11-29",
    note: "No code needed."
  },
  {
    id: "hisense-98-qd5",
    name: "Hisense 98-inch QD5 Hi-QLED 4K Smart Fire TV (2026)",
    category: "TVs",
    store: "Best Buy",
    sale: 799.99, usual: 2499.99,
    url: "https://www.bestbuy.com/site/6685580.p?skuId=6685580",
    checked: "2026-11-28",
    source: "Best Buy product page, read 28 Nov 2026",
    signal: "strong",
    signalNote: "$1,700 off a 98-inch doorbuster; the price and comparable value are on Best Buy's own page.",
    ends: "2026-11-28",
    note: "Doorbuster; in stock at Best Buy on 28 Nov 2026."
  },
  {
    id: "lg-c6-oled",
    name: "LG 65-inch C6 OLED evo AI 4K Smart webOS TV (2026)",
    category: "TVs",
    store: "Best Buy",
    sale: 1399.99, usual: 2699.99,
    url: "https://www.bestbuy.com/site/6673112.p?skuId=6673112",
    checked: "2026-11-28",
    source: "Best Buy product page, read 28 Nov 2026",
    signal: "strong",
    signalNote: "$1,300 off a flagship OLED, plus a free $100 Best Buy e-gift card with it.",
    ends: "2026-11-28",
    note: "Doorbuster; in stock at Best Buy on 28 Nov 2026."
  },
  {
    id: "hisense-65-h5r1",
    name: "Hisense 65-inch H5R1 4K Roku TV",
    category: "TVs",
    store: "Walmart",
    sale: 228.0, usual: 398.0,
    url: "https://www.walmart.com/search?q=Hisense+65+inch+H5R1+4K+Roku+TV",
    checked: "2026-11-27",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "year",
    signalNote: "Called the cheapest big-screen television of the season.",
    ends: "2026-11-29",
    note: "No code needed."
  },
  {
    id: "tcl-65-fire",
    name: "TCL 65-inch 4K Fire TV",
    category: "TVs",
    store: "Best Buy",
    sale: 229.99, usual: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+inch+4K+Fire+TV",
    checked: "2026-11-27",
    source: "Mythpost Black Friday tech deals, 27 Nov 2026; Benzinga, 27 Nov 2026",
    signal: "strong",
    signalNote: "$240 off a 65-inch 4K set; a strong price, not a recorded low.",
    ends: "2026-11-28",
    note: "Doorbuster; no code needed."
  },
  {
    id: "insignia-55-qled",
    name: "Insignia 55-inch QLED Fire TV",
    category: "TVs",
    store: "Best Buy",
    sale: 169.99, usual: 400.0,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55+inch+QLED+Fire+TV",
    checked: "2026-11-27",
    source: "Mythpost Black Friday tech deals, 27 Nov 2026",
    signal: "strong",
    signalNote: "58% off a 55-inch QLED; a strong price, not a recorded low.",
    ends: "2026-11-28",
    note: "No code needed."
  },
  {
    id: "hp-omnibook-5",
    name: "HP OmniBook 5 14-inch OLED Touchscreen Laptop",
    category: "Computing",
    store: "Best Buy",
    sale: 449.99, usual: 799.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+inch+OLED",
    checked: "2026-11-27",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    signalNote: "$350 off; a 14-inch OLED screen almost never appears under $500.",
    ends: "2026-11-28",
    note: "No code needed."
  },
  {
    id: "macbook-air-m5",
    name: "Apple MacBook Air 13-inch (M5)",
    category: "Computing",
    store: "Best Buy",
    sale: 999.0, usual: 1299.0,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13+inch+M5",
    checked: "2026-11-28",
    source: "Beebulletin Black Friday sale dates by store, 28 Nov 2026",
    signal: "strong",
    signalNote: "$300 off the current 13-inch MacBook Air; a strong price, not a recorded low.",
    ends: "2026-11-28",
    note: "Doorbuster; no code needed."
  },
  {
    id: "macbook-neo",
    name: "Apple MacBook Neo (A18 Pro, 2026) — 256GB",
    category: "Computing",
    store: "Amazon",
    sale: 599.99, usual: 699.99,
    url: "https://www.amazon.com/s?k=MacBook+Neo",
    checked: "2026-11-27",
    source: "Benzinga via TradingView, 27 Nov 2026; Mythpost, 27 Nov 2026",
    signal: "routine",
    signalNote: "Only 14% off a new model — a modest cut. Target has the same laptop at $649.99, so Amazon is the cheaper store.",
    ends: "2026-11-30",
    note: "No code needed. Compare: Target $649.99."
  },
  {
    id: "galaxy-s26-ultra",
    name: "Samsung Galaxy S26 Ultra 256GB",
    category: "Computing",
    store: "Amazon",
    sale: 949.99, usual: 1399.99,
    url: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026",
    signal: "strong",
    signalNote: "$450 off the flagship phone; a strong price, not a recorded low.",
    ends: "2026-11-30",
    note: "No code needed."
  },
  {
    id: "samsung-9100-pro",
    name: "Samsung 9100 Pro 2TB NVMe SSD",
    category: "Computing",
    store: "Amazon",
    sale: 349.99, usual: 679.97,
    url: "https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD",
    checked: "2026-11-27",
    source: "Benzinga via TradingView, 27 Nov 2026",
    signal: "strong",
    signalNote: "Nearly half price on a 2TB flagship SSD; a strong price, not a recorded low.",
    ends: "2026-11-30",
    note: "No code needed."
  },
  {
    id: "switch-2-bundle",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    category: "Gaming",
    store: "Walmart",
    sale: 499.0, usual: 549.99,
    url: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026; Beebulletin, 28 Nov 2026",
    signal: "year",
    signalNote: "Only 9% off — but the first real price cut on the console since it launched.",
    ends: "2026-12-05",
    note: "Bundle includes the Mario Kart World game. No code needed."
  },
  {
    id: "meta-quest-3s",
    name: "Meta Quest 3S 128GB VR Headset",
    category: "Gaming",
    store: "Walmart",
    sale: 297.0, usual: 349.99,
    url: "https://www.walmart.com/search?q=Meta+Quest+3S+128GB",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026",
    signal: "routine",
    signalNote: "15% off — a normal sale price for this headset, not a rare one.",
    ends: "2026-11-29",
    note: "No code needed."
  },
  {
    id: "dualsense",
    name: "PlayStation DualSense Wireless Controller",
    category: "Gaming",
    store: "Walmart",
    sale: 54.0, usual: 74.99,
    url: "https://www.walmart.com/search?q=PlayStation+DualSense+wireless+controller",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026",
    signal: "routine",
    signalNote: "$54 is the controller's usual sale price — good, not rare.",
    ends: "2026-11-29",
    note: "No code needed."
  },
  {
    id: "dualsense-edge",
    name: "PlayStation DualSense Edge Wireless Controller",
    category: "Gaming",
    store: "Amazon",
    sale: 169.0, usual: 199.99,
    url: "https://www.amazon.com/s?k=PlayStation+DualSense+Edge",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026",
    signal: "routine",
    signalNote: "16% off — a normal sale price for the pro controller.",
    ends: "2026-11-30",
    note: "No code needed."
  },
  {
    id: "apple-watch-s12",
    name: "Apple Watch Series 12 (GPS)",
    category: "Apple & Mobile",
    store: "Target",
    sale: 299.99, usual: 399.99,
    url: "https://www.target.com/s?searchTerm=apple+watch+series+12",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026; Medium deal roundup, 26 Nov 2026",
    signal: "strong",
    signalNote: "$100 off this year's watch — strong early-cycle pricing.",
    ends: "2026-11-29",
    note: "From $299.99; no code needed."
  },
  {
    id: "ipad-a16",
    name: "Apple iPad (A16) 11-inch Wi-Fi — 128GB",
    category: "Apple & Mobile",
    store: "Target",
    sale: 379.99, usual: 449.99,
    url: "https://www.target.com/s?searchTerm=ipad+a16",
    checked: "2026-11-28",
    source: "Target search results, read 28 Nov 2026",
    signal: "routine",
    signalNote: "Target's own listing shows $379.99 against a $449.99 regular price — a normal sale, not a low.",
    ends: "2026-11-29",
    note: "From $379.99; no code needed."
  },
  {
    id: "iphone-air",
    name: "Apple iPhone Air 256GB (Unlocked) — Space Black",
    category: "Apple & Mobile",
    store: "Best Buy",
    sale: 799.99, usual: 1099.99,
    url: "https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2",
    checked: "2026-11-28",
    source: "Best Buy product page, read 28 Nov 2026",
    signal: "strong",
    signalNote: "Best Buy lists $799.99 against a $1,099.99 comparable value; $300 off an unlocked phone.",
    ends: "2026-11-28",
    note: "$699.99 with Verizon or AT&T activation. In stock on 28 Nov 2026."
  },
  {
    id: "airtag-2",
    name: "Apple AirTag 2 (Single)",
    category: "Apple & Mobile",
    store: "Amazon",
    sale: 18.0, usual: 29.0,
    url: "https://www.amazon.com/s?k=Apple+AirTag+2",
    checked: "2026-11-27",
    source: "Trendthread Black Friday deals diary, 27 Nov 2026",
    signal: "low",
    signalNote: "Lowest price yet on the single AirTag 2.",
    ends: "2026-11-30",
    note: "Four-pack is $80 (was $116). No code needed."
  },
  {
    id: "fire-tv-stick-4k",
    name: "Amazon Fire TV Stick 4K",
    category: "Smart Home",
    store: "Amazon",
    sale: 19.99, usual: 59.99,
    url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026",
    signal: "strong",
    signalNote: "67% off; Amazon's own stick regularly hits this price in big sales, so it is strong, not a new low.",
    ends: "2026-11-30",
    note: "No code needed; no Prime required."
  },
  {
    id: "echo-studio",
    name: "Amazon Echo Studio Smart Speaker",
    category: "Smart Home",
    store: "Amazon",
    sale: 159.99, usual: 219.99,
    url: "https://www.amazon.com/s?k=Amazon+Echo+Studio",
    checked: "2026-11-28",
    source: "The Shortcut Black Friday deals, checked 28 Nov 2026",
    signal: "strong",
    signalNote: "$60 off Amazon's best-sounding Echo; a strong price, not a recorded low.",
    ends: "2026-11-30",
    note: "No code needed; no Prime required."
  },
  {
    id: "kitchenaid-artisan",
    name: "KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer",
    category: "Kitchen & Cleaning",
    store: "Amazon",
    sale: 349.99, usual: 499.99,
    url: "https://www.amazon.com/s?k=KitchenAid+Artisan+5+quart+stand+mixer",
    checked: "2026-11-27",
    source: "BuyVia Amazon Black Friday: Home, Kitchen, Toys, 27 Nov 2026; BuzzFeed, 20 Nov 2026",
    signal: "year",
    signalNote: "Best price in over a year in most colors; $150 off the classic mixer.",
    ends: "2026-11-30",
    note: "No code needed."
  },
  {
    id: "dyson-v9",
    name: "Dyson V9 Motorbar Cordless Vacuum",
    category: "Kitchen & Cleaning",
    store: "Walmart",
    sale: 270.0, usual: 600.0,
    url: "https://www.walmart.com/search?q=Dyson+V9+Motorbar",
    checked: "2026-11-27",
    source: "Benzinga via TradingView, 27 Nov 2026; Yahoo shopping roundup, 22 Nov 2026",
    signal: "low",
    signalNote: "Lowest recorded price — 55% off a cordless Dyson.",
    ends: "2026-11-29",
    note: "No code needed."
  },
  {
    id: "roomba-105",
    name: "iRobot Roomba 105 Robot Vacuum with AutoEmpty Dock",
    category: "Kitchen & Cleaning",
    store: "Amazon",
    sale: 237.48, usual: 449.99,
    url: "https://www.amazon.com/s?k=iRobot+Roomba+105",
    checked: "2026-11-27",
    source: "BuyVia Amazon Black Friday: Home, Kitchen, Toys, 27 Nov 2026",
    signal: "strong",
    signalNote: "47% off with the self-empty dock included; a strong price, not a recorded low.",
    ends: "2026-11-30",
    note: "No code needed."
  },
  {
    id: "shark-av2501s",
    name: "Shark AV2501S AI Ultra Robot Vacuum with Self-Empty Base",
    category: "Kitchen & Cleaning",
    store: "Amazon",
    sale: 259.99, usual: 549.99,
    url: "https://www.amazon.com/s?k=Shark+AV2501S+AI+Ultra+robot+vacuum",
    checked: "2026-11-27",
    source: "BuyVia Amazon Black Friday: Home, Kitchen, Toys, 27 Nov 2026",
    signal: "strong",
    signalNote: "53% off a self-emptying robot vacuum; a strong price, not a recorded low.",
    ends: "2026-11-30",
    note: "No code needed."
  },
  {
    id: "lego-rhino",
    name: "LEGO Creator 3-in-1 Wild Animals: Majestic Rhino",
    category: "Toys",
    store: "Amazon",
    sale: 26.99, usual: 59.99,
    url: "https://www.amazon.com/s?k=LEGO+Creator+Majestic+Rhino",
    checked: "2026-11-27",
    source: "BuyVia Amazon Black Friday: Home, Kitchen, Toys, 27 Nov 2026",
    signal: "strong",
    signalNote: "55% off; a strong price, not a recorded low.",
    ends: "2026-11-30",
    note: "No code needed."
  },
  {
    id: "lego-botanicals",
    name: "LEGO Botanicals Rocking Plants",
    category: "Toys",
    store: "Amazon",
    sale: 18.39, usual: 22.99,
    url: "https://www.amazon.com/s?k=LEGO+Botanicals+Rocking+Plants",
    checked: "2026-11-27",
    source: "BuyVia Amazon Black Friday: Home, Kitchen, Toys, 27 Nov 2026",
    signal: "routine",
    signalNote: "Only 20% off — a small saving, listed for completeness, not as a headline deal.",
    ends: "2026-11-30",
    note: "No code needed."
  }
];

// Same product, several stores: the cross-store check a shopper needs.
const COMPARE_GROUPS = [
  {
    product: "Apple AirPods Pro 3",
    rows: [
      { store: "Amazon", price: 149.0, usual: 249.0, url: "https://www.amazon.com/dp/B0FQFB8FMG", note: "Lowest price, tied" },
      { store: "Best Buy", price: 149.0, usual: 249.0, url: "https://www.bestbuy.com/site/searchpage.jsp?st=AirPods+Pro+3", note: "Lowest price, tied" },
      { store: "Walmart", price: 149.0, usual: 249.0, url: "https://www.walmart.com/search?q=AirPods+Pro+3", note: "Lowest price, tied" },
      { store: "Target", price: 149.99, usual: 249.99, url: "https://www.target.com/s?searchTerm=airpods+pro+3", note: "$0.99 more than the other three" }
    ]
  },
  {
    product: "Apple MacBook Neo (A18 Pro, 2026) — 256GB",
    rows: [
      { store: "Amazon", price: 599.99, usual: 699.99, url: "https://www.amazon.com/s?k=MacBook+Neo", note: "Cheapest by $50" },
      { store: "Target", price: 649.99, usual: 699.99, url: "https://www.target.com/s?searchTerm=macbook+neo", note: "$50 more than Amazon" }
    ]
  }
];

const CATEGORIES = ["Audio", "TVs", "Computing", "Gaming", "Apple & Mobile", "Smart Home", "Kitchen & Cleaning", "Toys"];
const STORES = ["Amazon", "Best Buy", "Walmart", "Target"];
