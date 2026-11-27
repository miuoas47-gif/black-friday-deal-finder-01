// Deal data for the Black Friday Deal Finder 2026.
// Every was/sale price pair was checked 27 November 2026 against live
// Black Friday 2026 reporting (retailer releases, Benzinga/TradingView,
// Yahoo Shopping, Walmart/Target ad roundups). No price is invented:
// a deal whose was-price was not published is not listed.
// storeUrl is the retailer's homepage; no deep product link is guessed.
export const AS_OF = "27 November 2026";

export const STORES = {
  Amazon: "https://www.amazon.com",
  "Best Buy": "https://www.bestbuy.com",
  Walmart: "https://www.walmart.com",
  Target: "https://www.target.com",
  "Sam's Club": "https://www.samsclub.com",
  Newegg: "https://www.newegg.com",
};

export const SALE_WINDOWS = [
  { retailer: "Amazon", window: "19–30 Nov", note: "Black Friday Week through Cyber Monday, 30 Nov" },
  { retailer: "Best Buy", window: "19–28 Nov", note: "Stores 6 a.m.–10 p.m. on Fri 27 Nov; $100 gift card for $60 for members" },
  { retailer: "Target", window: "22–29 Nov", note: "Stores open 6 a.m. on Fri 27 Nov; Holiday Price Match 1 Nov–24 Dec" },
  { retailer: "Walmart", window: "23–29 Nov", note: "Walmart+ early access from 23 Nov; Cyber Monday 30 Nov–2 Dec" },
  { retailer: "Sam's Club", window: "28 Oct–29 Nov", note: "Plus early access from 5 Nov; doorbusters while supplies last" },
  { retailer: "Newegg", window: "Black Friday week", note: "Tech and component deals through Cyber Monday" },
];

// id, product, brand, category, retailer, was, now, window, source, best
export const DEALS = [
  { id: "hisense-65-roku", product: "Hisense 65-inch H5R1 4K Roku TV", brand: "Hisense", category: "TVs & Home Theatre", retailer: "Walmart", was: 398, now: 228, window: "23–29 Nov", source: "Benzinga / TradingView, 27 Nov 2026", best: false },
  { id: "tcl-65-fire-tv", product: "TCL 65-inch 4K Fire TV", brand: "TCL", category: "TVs & Home Theatre", retailer: "Best Buy", was: 469.99, now: 229.99, window: "19–28 Nov", source: "Best Buy Black Friday release, 27 Nov 2026", best: true },
  { id: "samsung-hw-c47m", product: "Samsung 4.1-Channel Soundbar with Subwoofer and Rear Speakers (HW-C47M)", brand: "Samsung", category: "TVs & Home Theatre", retailer: "Sam's Club", was: 279, now: 169, window: "28 Oct–29 Nov", source: "Sam's Club Black Friday book", best: false },
  { id: "jbl-partybox-club", product: "JBL PartyBox Club 120 Portable Bluetooth Speaker", brand: "JBL", category: "TVs & Home Theatre", retailer: "Sam's Club", was: 749, now: 499, window: "28 Oct–29 Nov", source: "Sam's Club Black Friday book", best: false },
  { id: "hp-omnibook-5", product: "HP OmniBook 5 14-inch 2K OLED Touchscreen Laptop", brand: "HP", category: "Laptops & Computing", retailer: "Best Buy", was: 799.99, now: 449.99, window: "19–28 Nov", source: "Best Buy Black Friday release, 27 Nov 2026", best: false },
  { id: "macbook-air-m5", product: "Apple MacBook Air 13-inch (M5, 2026)", brand: "Apple", category: "Laptops & Computing", retailer: "Best Buy", was: 1299, now: 1049, window: "19–28 Nov", source: "Best Buy Black Friday release, 27 Nov 2026", best: false },
  { id: "macbook-neo", product: "Apple MacBook Neo", brand: "Apple", category: "Laptops & Computing", retailer: "Amazon", was: 698.99, now: 599.99, window: "19–30 Nov", source: "Benzinga / TradingView, 27 Nov 2026", best: false },
  { id: "lenovo-ideapad-slim3", product: "Lenovo IdeaPad Slim 3 Gaming Laptop, Intel Core 5, RTX 5050", brand: "Lenovo", category: "Laptops & Computing", retailer: "Sam's Club", was: 749.99, now: 649.99, window: "28 Oct–29 Nov", source: "Sam's Club Black Friday book", best: false },
  { id: "samsung-9100-pro-2tb", product: "Samsung 9100 Pro 2TB NVMe SSD", brand: "Samsung", category: "Laptops & Computing", retailer: "Amazon", was: 679.97, now: 349.99, window: "19–30 Nov", source: "Benzinga / TradingView, 27 Nov 2026", best: false },
  { id: "gigabyte-z890-aorus", product: "Gigabyte Z890 Aorus Master Motherboard", brand: "Gigabyte", category: "Laptops & Computing", retailer: "Newegg", was: 499.99, now: 289.99, window: "Black Friday week", source: "Benzinga / TradingView, 27 Nov 2026", best: false },
  { id: "galaxy-s26-fe", product: "Samsung Galaxy S26 FE Smartphone", brand: "Samsung", category: "Phones", retailer: "Best Buy", was: 699.99, now: 499.99, window: "19–28 Nov", source: "Best Buy Black Friday release, 27 Nov 2026", best: false },
  { id: "iphone-17-pro", product: "Apple iPhone 17 Pro", brand: "Apple", category: "Phones", retailer: "Best Buy", was: 1199.99, now: 1099.99, window: "19–28 Nov", source: "Best Buy Black Friday release, 27 Nov 2026", best: false },
  { id: "airpods-pro-3", product: "Apple AirPods Pro 3", brand: "Apple", category: "Headphones & Audio", retailer: "Target", was: 249.99, now: 149.99, window: "22–29 Nov", source: "Target Black Friday sale; Yahoo Shopping: matches best price of 2026", best: true },
  { id: "beats-studio-pro", product: "Beats Studio Pro Headphones", brand: "Beats", category: "Headphones & Audio", retailer: "Walmart", was: 299, now: 99, window: "23–29 Nov", source: "Benzinga / TradingView, 27 Nov 2026", best: false },
  { id: "beats-solo-4", product: "Beats Solo 4 Headphones", brand: "Beats", category: "Headphones & Audio", retailer: "Target", was: 199.99, now: 79.99, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "sony-wh1000xm5", product: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones", brand: "Sony", category: "Headphones & Audio", retailer: "Best Buy", was: 398, now: 169, window: "19–28 Nov", source: "Best Buy Black Friday release, 27 Nov 2026", best: false },
  { id: "bose-quietcomfort", product: "Bose QuietComfort Headphones", brand: "Bose", category: "Headphones & Audio", retailer: "Target", was: 359.99, now: 169.99, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "switch2-mariokart", product: "Nintendo Switch 2 + Mario Kart World Bundle", brand: "Nintendo", category: "Gaming", retailer: "Target", was: 549.99, now: 499.99, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "nba-2k27-ps5", product: "NBA 2K27 (PlayStation 5)", brand: "2K", category: "Gaming", retailer: "Target", was: 67.99, now: 29.99, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "mario-odyssey", product: "Super Mario Odyssey (Nintendo Switch)", brand: "Nintendo", category: "Gaming", retailer: "Target", was: 60, now: 30, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "logitech-g29", product: "Logitech G29 Driving Force Racing Wheel", brand: "Logitech", category: "Gaming", retailer: "Target", was: 330, now: 230, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "logitech-g535", product: "Logitech G535 Wireless Gaming Headset", brand: "Logitech", category: "Gaming", retailer: "Walmart", was: 99, now: 69.5, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "mario-rpg", product: "Super Mario RPG (Nintendo Switch)", brand: "Nintendo", category: "Gaming", retailer: "Walmart", was: 59, now: 34.84, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "metroid-prime-4", product: "Metroid Prime 4: Beyond (Nintendo Switch 2)", brand: "Nintendo", category: "Gaming", retailer: "Walmart", was: 69, now: 48.89, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "mario-luigi-brothership", product: "Mario & Luigi: Brothership (Nintendo Switch)", brand: "Nintendo", category: "Gaming", retailer: "Walmart", was: 59, now: 42.95, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "pokemon-violet", product: "Pokemon Violet (Nintendo Switch)", brand: "Nintendo", category: "Gaming", retailer: "Walmart", was: 59, now: 47.99, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "ring-doorbell-2k", product: "Ring Battery Doorbell 2K (newest model)", brand: "Ring", category: "Smart Home & Appliances", retailer: "Amazon", was: 100, now: 40, window: "19–30 Nov", source: "Yahoo Shopping roundup, 22 Nov 2026", best: false },
  { id: "kindle-paperwhite", product: "Amazon Kindle Paperwhite", brand: "Amazon", category: "Smart Home & Appliances", retailer: "Target", was: 199.99, now: 129.99, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "worx-landroid-m", product: "Worx Landroid M Robotic Lawn Mower", brand: "Worx", category: "Smart Home & Appliances", retailer: "Target", was: 1200, now: 700, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "dyson-hot-cool", product: "Dyson Hot+Cool Jet Focus Fan Heater", brand: "Dyson", category: "Smart Home & Appliances", retailer: "Target", was: 550, now: 440, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "insignia-fridge", product: "Insignia Refrigerator", brand: "Insignia", category: "Smart Home & Appliances", retailer: "Best Buy", was: 749.99, now: 299.99, window: "19–28 Nov", source: "Best Buy Black Friday release, 27 Nov 2026", best: false },
  { id: "kitchenaid-ksm97", product: "KitchenAid Deluxe 4.5-Qt Tilt-Head Stand Mixer (KSM97)", brand: "KitchenAid", category: "Kitchen", retailer: "Walmart", was: 449.99, now: 279, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "kitchenaid-artisan-5qt", product: "KitchenAid Artisan 5-Qt Stand Mixer", brand: "KitchenAid", category: "Kitchen", retailer: "Walmart", was: 499.99, now: 349.99, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "kitchenaid-bowl-lift", product: "KitchenAid 5.5-Qt Bowl-Lift Stand Mixer", brand: "KitchenAid", category: "Kitchen", retailer: "Target", was: 500, now: 300, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "ninja-flip", product: "Ninja Flip Toaster Oven & Air Fryer", brand: "Ninja", category: "Kitchen", retailer: "Amazon", was: 250, now: 150, window: "19–30 Nov", source: "Yahoo Shopping roundup, 22 Nov 2026", best: false },
  { id: "ninja-crispi", product: "Ninja Crispi Air Fryer", brand: "Ninja", category: "Kitchen", retailer: "Walmart", was: 180, now: 149.99, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "kitchenaid-k400", product: "KitchenAid K400 Blender", brand: "KitchenAid", category: "Kitchen", retailer: "Walmart", was: 399.87, now: 299.87, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "dyson-v8", product: "Dyson V8 Cordless Vacuum", brand: "Dyson", category: "Vacuums & Cleaning", retailer: "Walmart", was: 449.99, now: 299.99, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "dyson-v15-absolute", product: "Dyson V15 Detect Absolute Cordless Vacuum", brand: "Dyson", category: "Vacuums & Cleaning", retailer: "Walmart", was: 889.99, now: 599.99, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "dyson-v15", product: "Dyson V15 Detect Cordless Vacuum", brand: "Dyson", category: "Vacuums & Cleaning", retailer: "Target", was: 750, now: 550, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "shark-nv380", product: "Shark Navigator Lift-Away NV380 Vacuum", brand: "Shark", category: "Vacuums & Cleaning", retailer: "Walmart", was: 199.99, now: 118, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
  { id: "kate-spade-wristlet", product: "Kate Spade Lucy Wristlet", brand: "Kate Spade", category: "Toys, Fashion & Gifts", retailer: "Amazon", was: 139, now: 29, window: "19–30 Nov", source: "Yahoo Shopping roundup, 22 Nov 2026", best: false },
  { id: "michael-kors-crossbody", product: "Michael Kors Crossbody Bag", brand: "Michael Kors", category: "Toys, Fashion & Gifts", retailer: "Amazon", was: 278, now: 65, window: "19–30 Nov", source: "Yahoo Shopping roundup, 22 Nov 2026", best: false },
  { id: "hanes-hoodie", product: "Hanes Men's Zip-Up Ecosmart Hoodie", brand: "Hanes", category: "Toys, Fashion & Gifts", retailer: "Amazon", was: 28, now: 12, window: "19–30 Nov", source: "Yahoo Shopping roundup, 22 Nov 2026", best: false },
  { id: "oralb-io7", product: "Oral-B iO Series 7 Electric Toothbrush", brand: "Oral-B", category: "Toys, Fashion & Gifts", retailer: "Target", was: 220, now: 120, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "lego-avengers-tower", product: "LEGO Marvel Super Heroes Avengers Tower Set", brand: "LEGO", category: "Toys, Fashion & Gifts", retailer: "Target", was: 100, now: 60, window: "22–29 Nov", source: "Target Black Friday sale", best: false },
  { id: "lego-duplo-garden", product: "LEGO DUPLO Creative Garden & Flowers", brand: "LEGO", category: "Toys, Fashion & Gifts", retailer: "Walmart", was: 19.95, now: 10, window: "23–29 Nov", source: "Walmart Black Friday ad roundup", best: false },
];
