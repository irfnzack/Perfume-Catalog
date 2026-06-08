// ============================================================
// CATALOG DATA — parsed from List Perfume PDF
// Format: { code, name, brand, gender, status[] }
// status: 'bs'=Best Seller, 're'=Restock, 'oos'=Out of Stock, 'new'=New
// ============================================================
const CATALOG = [
  // ADIDAS
  {code:"54",  name:"Deep Energy", brand:"Adidas", gender:"M", status:[]},
  {code:"114", name:"Fair Play", brand:"Adidas", gender:"M", status:[]},
  {code:"115", name:"Adventure Explore", brand:"Adidas", gender:"M", status:[]},

  // ANNA SUI
  {code:"84",  name:"Secret Wish", brand:"Anna Sui", gender:"W", status:["bs"]},
  {code:"216", name:"Anna Sui", brand:"Anna Sui", gender:"W", status:[]},
  {code:"119", name:"Flight of Fancy", brand:"Anna Sui", gender:"W", status:[]},
  {code:"98",  name:"Violet Vibe", brand:"Anna Sui", gender:"W", status:["new"]},
  {code:"131", name:"Mellow Yellow", brand:"Anna Sui", gender:"W", status:["new"]},
  {code:"204", name:"Pretty Pink", brand:"Anna Sui", gender:"W", status:["new"]},
  {code:"297", name:"Fantasia Pop Surprise", brand:"Anna Sui", gender:"W", status:["new"]},

  // ANNICK GOUTAL
  {code:"—",   name:"Petite Cherie", brand:"Annick Goutal", gender:"W", status:[]},

  // ARAMIS
  {code:"—",   name:"Havava Pour Elle", brand:"Aramis", gender:"W", status:[]},

  // ARIANA GRANDE
  {code:"—",   name:"Sweet Like Candy", brand:"Ariana Grande", gender:"W", status:[]},
  {code:"—",   name:"Cloud", brand:"Ariana Grande", gender:"W", status:["bs"]},
  {code:"—",   name:"Thank You, Next", brand:"Ariana Grande", gender:"W", status:[]},
  {code:"—",   name:"Mod Vanilla", brand:"Ariana Grande", gender:"W", status:[]},
  {code:"—",   name:"Cloud Pink", brand:"Ariana Grande", gender:"W", status:["new"]},

  // AL HARAMAIN
  {code:"—",   name:"Whited Oudh", brand:"Al Haramain", gender:"U", status:[]},

  // AQUOLINA
  {code:"—",   name:"Pink Sugar", brand:"Aquolina", gender:"W", status:[]},

  // AMOUAGE
  {code:"361", name:"Interlude 53", brand:"Amouage", gender:"M", status:["new"]},
  {code:"364", name:"Epic Man", brand:"Amouage", gender:"M", status:["new"]},
  {code:"—",   name:"Search", brand:"Amouage", gender:"U", status:["new"]},
  {code:"—",   name:"Reflection Women", brand:"Amouage", gender:"W", status:["new"]},
  {code:"—",   name:"Reflection Men", brand:"Amouage", gender:"M", status:["new"]},
  {code:"—",   name:"Beach Hut Man", brand:"Amouage", gender:"U", status:["new"]},
  {code:"—",   name:"Jubilation 40", brand:"Amouage", gender:"M", status:["new"]},
  {code:"—",   name:"Ouverture Women", brand:"Amouage", gender:"W", status:["new"]},

  // AVRIL LAVIGNE
  {code:"86",  name:"Forbidden Rose", brand:"Avril Lavigne", gender:"W", status:[]},
  {code:"10",  name:"Wild Rose", brand:"Avril Lavigne", gender:"W", status:[]},

  // AZZARO
  {code:"212", name:"Chrome Summer", brand:"Azzaro", gender:"M", status:[]},
  {code:"229", name:"The Most Wanted Parfume", brand:"Azzaro", gender:"M", status:["new"]},

  // BDK PARFUMS
  {code:"—",   name:"Gris Charnel", brand:"BDK Parfums", gender:"U", status:["new"]},

  // ABERCROMBIE & FITCH
  {code:"109", name:"Fierce", brand:"Abercrombie & Fitch", gender:"U", status:[]},

  // BODY SHOP
  {code:"14",  name:"Honey Dew", brand:"Body Shop", gender:"M", status:[]},
  {code:"30",  name:"Vanilla", brand:"Body Shop", gender:"W", status:[]},
  {code:"42",  name:"White Musk", brand:"Body Shop", gender:"W", status:["bs"]},
  {code:"45",  name:"Apple Blossom", brand:"Body Shop", gender:"W", status:[]},
  {code:"46",  name:"Strawberry", brand:"Body Shop", gender:"W", status:[]},
  {code:"60",  name:"Japanese Cherry Blossom", brand:"Body Shop", gender:"W", status:["bs"]},
  {code:"99",  name:"Lavender", brand:"Body Shop", gender:"W", status:[]},
  {code:"152", name:"Dewberry", brand:"Body Shop", gender:"W", status:[]},
  {code:"168", name:"Cherry Blossom", brand:"Body Shop", gender:"W", status:[]},
  {code:"176", name:"Mango", brand:"Body Shop", gender:"U", status:[]},
  {code:"177", name:"Peach", brand:"Body Shop", gender:"U", status:[]},
  {code:"178", name:"Pear", brand:"Body Shop", gender:"U", status:[]},
  {code:"179", name:"Grapefruit", brand:"Body Shop", gender:"U", status:[]},
  {code:"215", name:"Sweet Vanilla", brand:"Body Shop", gender:"W", status:[]},

  // BURBERRY
  {code:"31",  name:"Mr. Burberry", brand:"Burberry", gender:"M", status:["bs"]},
  {code:"49",  name:"Body", brand:"Burberry", gender:"M", status:[]},
  {code:"65",  name:"Burberry London", brand:"Burberry", gender:"M", status:[]},
  {code:"130", name:"Burberry Hero", brand:"Burberry", gender:"M", status:[]},
  {code:"97",  name:"Weekend Women", brand:"Burberry", gender:"W", status:[]},
  {code:"120", name:"Burberry Brit", brand:"Burberry", gender:"W", status:[]},
  {code:"132", name:"The Beat", brand:"Burberry", gender:"W", status:[]},
  {code:"105", name:"Mr. Burberry Element", brand:"Burberry", gender:"M", status:[]},
  {code:"223", name:"My Burberry Blush", brand:"Burberry", gender:"W", status:[]},

  // BVLGARI
  {code:"19",  name:"Bvlgari Pour Homme", brand:"Bvlgari", gender:"M", status:[]},
  {code:"35",  name:"Bvlgari Extreme", brand:"Bvlgari", gender:"M", status:[]},
  {code:"44",  name:"Black", brand:"Bvlgari", gender:"M", status:[]},
  {code:"45",  name:"Aqva Pour Homme", brand:"Bvlgari", gender:"M", status:["bs"]},
  {code:"49",  name:"BLV", brand:"Bvlgari", gender:"M", status:[]},
  {code:"108", name:"Tygar", brand:"Bvlgari", gender:"M", status:["new"]},
  {code:"92",  name:"Aqva Amara", brand:"Bvlgari", gender:"M", status:[]},
  {code:"116", name:"Rose Essentielle", brand:"Bvlgari", gender:"W", status:[]},
  {code:"185", name:"Omnia Paraiba", brand:"Bvlgari", gender:"W", status:[]},
  {code:"187", name:"Omnia Amethyste", brand:"Bvlgari", gender:"W", status:[]},
  {code:"288", name:"Omnia Pink Sapphire", brand:"Bvlgari", gender:"W", status:[]},
  {code:"309", name:"Omnia by Mary Katrantzou", brand:"Bvlgari", gender:"W", status:[]},
  {code:"327", name:"Jasmine Noir", brand:"Bvlgari", gender:"W", status:["bs"]},
  {code:"56",  name:"Omnia Green Jade", brand:"Bvlgari", gender:"W", status:[]},

  // BOND NO 9
  {code:"117", name:"Bond No. 9", brand:"Bond No. 9", gender:"M", status:[]},
  {code:"125", name:"Bond No. 9 New York", brand:"Bond No. 9", gender:"W", status:[]},
  {code:"180", name:"The Scent of Peace", brand:"Bond No. 9", gender:"M", status:[]},

  // BEYONCE
  {code:"68",  name:"Heat", brand:"Beyonce", gender:"W", status:[]},

  // DAVID BECKHAM
  {code:"110", name:"Instinct", brand:"David Beckham", gender:"M", status:[]},

  // BRITNEY SPEARS
  {code:"2",   name:"Jungle Fantasy", brand:"Britney Spears", gender:"W", status:["new"]},
  {code:"71",  name:"Midnight Fantasy", brand:"Britney Spears", gender:"W", status:["bs"]},
  {code:"78",  name:"Fantasy", brand:"Britney Spears", gender:"W", status:["bs"]},
  {code:"102", name:"Fantasy The Naughty", brand:"Britney Spears", gender:"W", status:[]},
  {code:"158", name:"Curious", brand:"Britney Spears", gender:"W", status:[]},
  {code:"200", name:"Hidden Fantasy", brand:"Britney Spears", gender:"W", status:[]},
  {code:"246", name:"Fantasy in Bloom", brand:"Britney Spears", gender:"W", status:[]},
  {code:"285", name:"Prerogative", brand:"Britney Spears", gender:"U", status:["new"]},

  // BATH & BODY WORKS
  {code:"218", name:"Gingham", brand:"Bath & Body Works", gender:"U", status:[]},
  {code:"219", name:"Warm Vanilla Sugar", brand:"Bath & Body Works", gender:"W", status:["bs"]},
  {code:"221", name:"White Tea & Ginger", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"246", name:"Sugar Plum Swirl", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"249", name:"In the Stars", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"250", name:"Wild Madagascar Vanilla", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"286", name:"A Thousand Wishes", brand:"Bath & Body Works", gender:"W", status:["bs"]},
  {code:"313", name:"Belize Tropical Cabana", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"317", name:"Mad About You", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"320", name:"Saltwater Breeze", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"322", name:"You're the One", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"323", name:"Raspberry Jam Donut", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"324", name:"Day Dream", brand:"Bath & Body Works", gender:"U", status:[]},
  {code:"365", name:"Cucumber Melon", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"—",   name:"Dark Kiss", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"—",   name:"Cactus Blossom", brand:"Bath & Body Works", gender:"W", status:["new"]},
  {code:"—",   name:"Into the Night", brand:"Bath & Body Works", gender:"W", status:["new","bs"]},
  {code:"—",   name:"Strawberry Pound Cake", brand:"Bath & Body Works", gender:"W", status:["new"]},
  {code:"—",   name:"Gingham Love", brand:"Bath & Body Works", gender:"W", status:["new"]},
  {code:"—",   name:"Champagne Toast", brand:"Bath & Body Works", gender:"W", status:["bs"]},
  {code:"—",   name:"Hello Beautiful", brand:"Bath & Body Works", gender:"W", status:[]},
  {code:"—",   name:"Dream Bright", brand:"Bath & Body Works", gender:"W", status:["new"]},
  {code:"—",   name:"Amethyst Waves", brand:"Bath & Body Works", gender:"W", status:["new"]},
  {code:"—",   name:"Love Always Wins", brand:"Bath & Body Works", gender:"W", status:["new"]},
  {code:"—",   name:"Pure Wonder", brand:"Bath & Body Works", gender:"W", status:["new"]},

  // BYREDO
  {code:"—",   name:"Bal d'Afrique", brand:"Byredo", gender:"U", status:["new"]},
  {code:"—",   name:"Gypsy Water", brand:"Byredo", gender:"U", status:["new"]},
  {code:"—",   name:"Eyes Closed", brand:"Byredo", gender:"U", status:["new"]},

  // CHANEL
  {code:"344", name:"Bleu de Chanel", brand:"Chanel", gender:"M", status:["bs"]},
  {code:"88",  name:"Allure Homme Sport", brand:"Chanel", gender:"M", status:["bs"]},
  {code:"—",   name:"Chance", brand:"Chanel", gender:"W", status:["bs"]},
  {code:"—",   name:"Coco Mademoiselle", brand:"Chanel", gender:"W", status:["bs"]},
  {code:"—",   name:"Chanel No. 5", brand:"Chanel", gender:"W", status:["bs"]},
  {code:"68",  name:"Coco Chanel", brand:"Chanel", gender:"W", status:[]},
  {code:"307", name:"No. 1 de Chanel L'Eau Rouge", brand:"Chanel", gender:"W", status:[]},

  // BILLIE EILISH
  {code:"—",   name:"Eilish", brand:"Billie Eilish", gender:"W", status:[]},

  // CLINIQUE
  {code:"—",   name:"Clinique Happy (Men)", brand:"Clinique", gender:"M", status:[]},
  {code:"—",   name:"Clinique Happy (Women)", brand:"Clinique", gender:"W", status:[]},

  // CREED
  {code:"—",   name:"Aventus", brand:"Creed", gender:"M", status:["bs"]},
  {code:"—",   name:"Silver Mountain Water", brand:"Creed", gender:"U", status:[]},
  {code:"—",   name:"Spring Flower", brand:"Creed", gender:"W", status:[]},
  {code:"—",   name:"Green Irish Tweed", brand:"Creed", gender:"M", status:["new"]},
  {code:"—",   name:"Absolu Aventus", brand:"Creed", gender:"M", status:["new"]},
  {code:"—",   name:"Original Vetiver", brand:"Creed", gender:"U", status:["new"]},
  {code:"—",   name:"Bois du Portugal", brand:"Creed", gender:"M", status:["new"]},

  // CACHAREL
  {code:"54",  name:"Amor Amor", brand:"Cacharel", gender:"W", status:["bs"]},

  // CALVIN KLEIN
  {code:"11",  name:"CK One", brand:"Calvin Klein", gender:"M", status:["bs"]},
  {code:"24",  name:"Eternity Men", brand:"Calvin Klein", gender:"M", status:[]},
  {code:"30",  name:"CK Be", brand:"Calvin Klein", gender:"M", status:[]},
  {code:"39",  name:"CKIN2U", brand:"Calvin Klein", gender:"M", status:[]},
  {code:"50",  name:"CK Free", brand:"Calvin Klein", gender:"M", status:[]},
  {code:"62",  name:"CK One Shock", brand:"Calvin Klein", gender:"M", status:[]},
  {code:"101", name:"CK Summer", brand:"Calvin Klein", gender:"M", status:[]},
  {code:"136", name:"Defy", brand:"Calvin Klein", gender:"W", status:[]},
  {code:"93",  name:"CK All", brand:"Calvin Klein", gender:"U", status:[]},
  {code:"75",  name:"Endless Euphoria", brand:"Calvin Klein", gender:"W", status:[]},
  {code:"79",  name:"Eternity", brand:"Calvin Klein", gender:"W", status:["bs"]},
  {code:"89",  name:"Escape", brand:"Calvin Klein", gender:"W", status:[]},
  {code:"160", name:"Red Edition", brand:"Calvin Klein", gender:"W", status:[]},

  // CAROLINA HERRERA
  {code:"20",  name:"212 VIP Men", brand:"Carolina Herrera", gender:"M", status:["bs"]},
  {code:"48",  name:"212 Sexy Men", brand:"Carolina Herrera", gender:"M", status:[]},
  {code:"55",  name:"212 Ice", brand:"Carolina Herrera", gender:"M", status:[]},
  {code:"103", name:"212 VIP Black", brand:"Carolina Herrera", gender:"M", status:["bs"]},
  {code:"107", name:"212 VIP Men Wild Party", brand:"Carolina Herrera", gender:"M", status:[]},
  {code:"139", name:"Bad Boy Cobalt", brand:"Carolina Herrera", gender:"M", status:[]},
  {code:"227", name:"212 VIP Rose Red", brand:"Carolina Herrera", gender:"W", status:[]},
  {code:"12",  name:"212 VIP Rose", brand:"Carolina Herrera", gender:"W", status:["bs"]},
  {code:"101", name:"212 Sexy Women", brand:"Carolina Herrera", gender:"W", status:[]},
  {code:"70",  name:"Good Girl", brand:"Carolina Herrera", gender:"W", status:["bs"]},
  {code:"255", name:"Gold Myrrh Absolute", brand:"Carolina Herrera", gender:"U", status:[]},
  {code:"265", name:"212", brand:"Carolina Herrera", gender:"W", status:[]},
  {code:"337", name:"CH Men Hot! Hot! Hot!", brand:"Carolina Herrera", gender:"M", status:[]},
  {code:"339", name:"CH Hot! Hot! Hot!", brand:"Carolina Herrera", gender:"W", status:[]},
  {code:"340", name:"212 Heroes Forever Young", brand:"Carolina Herrera", gender:"W", status:[]},
  {code:"—",   name:"212 VIP Rose Smiley", brand:"Carolina Herrera", gender:"W", status:[]},
  {code:"—",   name:"212 VIP Black Smiley", brand:"Carolina Herrera", gender:"M", status:[]},
  {code:"—",   name:"Very Good Girl Glam", brand:"Carolina Herrera", gender:"W", status:[]},
  {code:"—",   name:"CH Carolina Herrera", brand:"Carolina Herrera", gender:"W", status:[]},
  {code:"—",   name:"Good Girl Fantastic Pink", brand:"Carolina Herrera", gender:"W", status:["new"]},

  // CHLOE
  {code:"41",  name:"Love Story", brand:"Chloe", gender:"W", status:[]},
  {code:"57",  name:"Chloe EDP", brand:"Chloe", gender:"W", status:["bs"]},
  {code:"136", name:"Chloe Intense", brand:"Chloe", gender:"W", status:[]},
  {code:"182", name:"See by Chloe", brand:"Chloe", gender:"W", status:[]},
  {code:"—",   name:"Chloe L'Eau de Parfum Lumineuse", brand:"Chloe", gender:"W", status:["new"]},
  {code:"—",   name:"Violette", brand:"Chloe", gender:"U", status:["new"]},

  // CHRISTIAN DIOR
  {code:"13",  name:"Dior Addict 2", brand:"Christian Dior", gender:"W", status:[]},
  {code:"55",  name:"J'adore", brand:"Christian Dior", gender:"W", status:["bs"]},
  {code:"80",  name:"Poison Girl", brand:"Christian Dior", gender:"W", status:[]},
  {code:"203", name:"Dior Addict Eau Fraice", brand:"Christian Dior", gender:"W", status:[]},
  {code:"291", name:"Miss Dior Le Parfum", brand:"Christian Dior", gender:"W", status:[]},
  {code:"331", name:"Miss Dior Rose Essence", brand:"Christian Dior", gender:"W", status:[]},
  {code:"77",  name:"J'adore L'Or", brand:"Christian Dior", gender:"W", status:["new"]},
  {code:"—",   name:"Dioriviera", brand:"Christian Dior", gender:"U", status:["new"]},

  // CHRISTINA
  {code:"—",   name:"Christina Aquilera", brand:"Christina", gender:"W", status:[]},

  // COACH
  {code:"217", name:"Coach Poppy", brand:"Coach", gender:"W", status:[]},
  {code:"111", name:"Coach Love", brand:"Coach", gender:"W", status:["new"]},

  // CRISTIANO RONALDO
  {code:"112", name:"Legacy", brand:"Cristiano Ronaldo", gender:"M", status:[]},
  {code:"214", name:"CR7 Game On", brand:"Cristiano Ronaldo", gender:"M", status:[]},

  // DEMETER
  {code:"138", name:"Bubble Gum", brand:"Demeter", gender:"W", status:[]},

  // DSQUARED2
  {code:"232", name:"Green Wood", brand:"Dsquared2", gender:"M", status:[]},

  // CAREY / MARIAH CAREY
  {code:"303", name:"M Mariah", brand:"Mariah Carey", gender:"W", status:[]},

  // CERRUTI
  {code:"325", name:"Image Women", brand:"Cerruti", gender:"W", status:[]},

  // CELINE DION
  {code:"—",   name:"Sensational", brand:"Celine Dion", gender:"W", status:[]},

  // CARTIER
  {code:"—",   name:"Declaration", brand:"Cartier", gender:"M", status:[]},

  // CAUDALIE
  {code:"—",   name:"Ange des Vignes", brand:"Caudalie", gender:"W", status:[]},

  // DUNHILL
  {code:"4",   name:"Dunhill Desire Blue", brand:"Dunhill", gender:"M", status:["bs"]},
  {code:"5",   name:"Dunhill Desire Red", brand:"Dunhill", gender:"M", status:[]},
  {code:"21",  name:"Dunhill London", brand:"Dunhill", gender:"M", status:[]},
  {code:"70",  name:"Icon", brand:"Dunhill", gender:"M", status:[]},
  {code:"117", name:"Desire Extreme Alfred", brand:"Dunhill", gender:"M", status:[]},
  {code:"118", name:"Dunhill Black", brand:"Dunhill", gender:"M", status:[]},

  // DIOR (MEN)
  {code:"18",  name:"Sauvage", brand:"Dior", gender:"M", status:["bs"]},
  {code:"126", name:"Sauvage Elixir", brand:"Dior", gender:"M", status:["bs"]},
  {code:"147", name:"Miss Dior Cherie", brand:"Dior", gender:"W", status:[]},
  {code:"86",  name:"Joy", brand:"Dior", gender:"W", status:[]},
  {code:"134", name:"Midnight Poison", brand:"Dior", gender:"W", status:[]},
  {code:"135", name:"Miss Dior Blooming Bouquet", brand:"Dior", gender:"W", status:["bs"]},
  {code:"253", name:"Miss Dior Rose n Roses", brand:"Dior", gender:"W", status:[]},
  {code:"267", name:"Hypnotic Poison", brand:"Dior", gender:"W", status:[]},
  {code:"282", name:"Dior EDP", brand:"Dior", gender:"W", status:[]},
  {code:"289", name:"Fahrenheit", brand:"Dior", gender:"M", status:[]},
  {code:"310", name:"Miss Dior Rose Essence", brand:"Dior", gender:"W", status:[]},
  {code:"368", name:"Gris Montaigne", brand:"Dior", gender:"W", status:[]},
  {code:"363", name:"Patchouli Elixir Precieux", brand:"Dior", gender:"U", status:[]},
  {code:"277", name:"Holy Peony", brand:"Dior", gender:"W", status:[]},
  {code:"351", name:"Vanilla Diorama", brand:"Dior", gender:"U", status:[]},
  {code:"—",   name:"Dior Homme Intense", brand:"Dior", gender:"M", status:["new"]},
  {code:"—",   name:"Tobacolor", brand:"Dior", gender:"U", status:["new"]},

  // DAVIDOFF
  {code:"27",  name:"Cool Water (Men)", brand:"Davidoff", gender:"M", status:["bs"]},
  {code:"66",  name:"Adventure", brand:"Davidoff", gender:"M", status:[]},
  {code:"67",  name:"The Brilliant Game", brand:"Davidoff", gender:"M", status:[]},
  {code:"100", name:"Cool Water Deep", brand:"Davidoff", gender:"M", status:[]},
  {code:"62",  name:"Cool Water (Women)", brand:"Davidoff", gender:"W", status:[]},
  {code:"148", name:"Champion", brand:"Davidoff", gender:"W", status:[]},
  {code:"—",   name:"Cool Water Sea Rose", brand:"Davidoff", gender:"W", status:["new"]},

  // DIESEL
  {code:"59",  name:"Fuel for Life", brand:"Diesel", gender:"M", status:[]},
  {code:"87",  name:"Only the Brave", brand:"Diesel", gender:"M", status:[]},
  {code:"124", name:"Loverdose Red Kiss", brand:"Diesel", gender:"W", status:[]},

  // DOLCE & GABBANA
  {code:"60",  name:"The One (Men)", brand:"Dolce & Gabbana", gender:"M", status:["bs"]},
  {code:"77",  name:"The One Gentleman", brand:"Dolce & Gabbana", gender:"M", status:[]},
  {code:"99",  name:"K by Dolce & Gabbana", brand:"Dolce & Gabbana", gender:"M", status:[]},
  {code:"69",  name:"Rose The One", brand:"Dolce & Gabbana", gender:"W", status:[]},
  {code:"94",  name:"3 L'Imperatrice", brand:"Dolce & Gabbana", gender:"W", status:[]},
  {code:"140", name:"The Only One", brand:"Dolce & Gabbana", gender:"W", status:["bs"]},
  {code:"184", name:"The One Luminous Night", brand:"Dolce & Gabbana", gender:"M", status:[]},
  {code:"123", name:"Dolce Peony", brand:"Dolce & Gabbana", gender:"W", status:[]},
  {code:"284", name:"Light Blue Italian Love (Men)", brand:"Dolce & Gabbana", gender:"M", status:["new"]},
  {code:"—",   name:"Light Blue", brand:"Dolce & Gabbana", gender:"W", status:["bs"]},
  {code:"—",   name:"Dolce Violet", brand:"Dolce & Gabbana", gender:"W", status:["new"]},

  // DKNY
  {code:"22",  name:"Fresh Blossom", brand:"DKNY", gender:"W", status:[]},
  {code:"33",  name:"Be Delicious", brand:"DKNY", gender:"W", status:["bs"]},
  {code:"48",  name:"Apple Delicious", brand:"DKNY", gender:"W", status:[]},
  {code:"100", name:"Golden Delicious", brand:"DKNY", gender:"W", status:[]},
  {code:"225", name:"Delicious Delight Cool Swirl", brand:"DKNY", gender:"W", status:["new"]},
  {code:"269", name:"Be Delicious Orchard", brand:"DKNY", gender:"W", status:["new"]},

  // DIPTYQUE
  {code:"295", name:"Volutes EDP", brand:"Diptyque", gender:"W", status:[]},
  {code:"76",  name:"Kyoto 2021", brand:"Diptyque", gender:"U", status:[]},

  // ESTEE LAUDER
  {code:"133", name:"Beautiful", brand:"Estee Lauder", gender:"W", status:[]},
  {code:"139", name:"Pleasure (Women)", brand:"Estee Lauder", gender:"W", status:[]},
  {code:"74",  name:"Pleasure (Men)", brand:"Estee Lauder", gender:"M", status:[]},

  // ENCHANTEUR
  {code:"—",   name:"Charming Imagine", brand:"Enchanteur", gender:"W", status:[]},

  // ESCADA
  {code:"110", name:"Moon Sparkle", brand:"Escada", gender:"W", status:[]},
  {code:"127", name:"Cherry in the Air", brand:"Escada", gender:"W", status:[]},
  {code:"157", name:"Taj Sunset", brand:"Escada", gender:"W", status:[]},
  {code:"228", name:"Born in Paradise", brand:"Escada", gender:"W", status:[]},
  {code:"183", name:"Island Kiss", brand:"Escada", gender:"W", status:[]},
  {code:"18",  name:"Escada Collection", brand:"Escada", gender:"W", status:[]},
  {code:"19",  name:"Cherry in the Air", brand:"Escada", gender:"W", status:[]},
  {code:"28",  name:"Taj Sunset", brand:"Escada", gender:"W", status:[]},
  {code:"61",  name:"Born in Paradise", brand:"Escada", gender:"W", status:[]},
  {code:"105", name:"Island Kiss", brand:"Escada", gender:"W", status:[]},
  {code:"107", name:"Escada Collection", brand:"Escada", gender:"W", status:[]},
  {code:"113", name:"Rockin Rio", brand:"Escada", gender:"W", status:[]},
  {code:"122", name:"Sexy Graffiti", brand:"Escada", gender:"W", status:[]},
  {code:"130", name:"Sentiment", brand:"Escada", gender:"W", status:[]},
  {code:"328", name:"Fiesta Carioca", brand:"Escada", gender:"W", status:[]},
  {code:"159", name:"Aqua del Sol", brand:"Escada", gender:"W", status:[]},

  // ELIZABETH ARDEN
  {code:"23",  name:"Untold", brand:"Elizabeth Arden", gender:"W", status:[]},
  {code:"53",  name:"Green Tea", brand:"Elizabeth Arden", gender:"W", status:["bs"]},
  {code:"1",   name:"Sunflower", brand:"Elizabeth Arden", gender:"W", status:[]},
  {code:"38",  name:"5th Avenue", brand:"Elizabeth Arden", gender:"W", status:[]},
  {code:"24",  name:"Always Red", brand:"Elizabeth Arden", gender:"W", status:[]},

  // FERRARI
  {code:"23",  name:"Ferrari Black", brand:"Ferrari", gender:"M", status:[]},
  {code:"53",  name:"Ferrari Red", brand:"Ferrari", gender:"M", status:[]},
  {code:"—",   name:"Scuderia Ferrari Racing Red", brand:"Ferrari", gender:"M", status:["new"]},

  // FERRAGAMO
  {code:"1",   name:"Incanto Shine", brand:"Ferragamo", gender:"W", status:[]},
  {code:"38",  name:"F. Ferragamo", brand:"Ferragamo", gender:"W", status:[]},

  // FREDERIC MALLE
  {code:"—",   name:"The Moon", brand:"Frederic Malle", gender:"U", status:["new"]},
  {code:"—",   name:"Promise", brand:"Frederic Malle", gender:"U", status:["new"]},
  {code:"—",   name:"Musc Ravageur", brand:"Frederic Malle", gender:"U", status:["new"]},
  {code:"—",   name:"Portrait of a Lady", brand:"Frederic Malle", gender:"W", status:["new"]},
  {code:"—",   name:"Uncut Gem", brand:"Frederic Malle", gender:"M", status:["new"]},

  // FLEUR LAUREN / JUICY COUTURE
  {code:"24",  name:"Viva La Juicy", brand:"Juicy Couture", gender:"W", status:["bs"]},
  {code:"248", name:"Viva La Juicy Gold Couture", brand:"Juicy Couture", gender:"W", status:[]},

  // GUY LAROCHE
  {code:"38",  name:"Drakkar Noir", brand:"Guy Laroche", gender:"M", status:[]},

  // GIORGIO ARMANI
  {code:"6",   name:"Armani Code", brand:"Giorgio Armani", gender:"M", status:["bs"]},
  {code:"15",  name:"Acqua di Gio (Men)", brand:"Giorgio Armani", gender:"M", status:["bs"]},
  {code:"16",  name:"Armani Black Code", brand:"Giorgio Armani", gender:"M", status:[]},
  {code:"52",  name:"Armani Sport Code", brand:"Giorgio Armani", gender:"M", status:[]},
  {code:"116", name:"Armani Code Ice", brand:"Giorgio Armani", gender:"M", status:[]},
  {code:"90",  name:"Acqua di Gio Absolu", brand:"Giorgio Armani", gender:"M", status:[]},
  {code:"26",  name:"Armani Code Profumo", brand:"Giorgio Armani", gender:"M", status:[]},
  {code:"111", name:"Si", brand:"Giorgio Armani", gender:"W", status:["bs"]},
  {code:"141", name:"Si Passione", brand:"Giorgio Armani", gender:"W", status:[]},
  {code:"161", name:"Stronger with You Intensely", brand:"Giorgio Armani", gender:"M", status:["new"]},
  {code:"181", name:"The Yulong", brand:"Giorgio Armani", gender:"U", status:[]},
  {code:"188", name:"Acqua di Gio (Women)", brand:"Giorgio Armani", gender:"W", status:[]},
  {code:"236", name:"Idole d'Armani", brand:"Giorgio Armani", gender:"W", status:[]},
  {code:"275", name:"Because It's You", brand:"Giorgio Armani", gender:"W", status:[]},
  {code:"304", name:"My Way", brand:"Giorgio Armani", gender:"W", status:["bs"]},
  {code:"305", name:"My Way Intense", brand:"Giorgio Armani", gender:"W", status:[]},
  {code:"143", name:"Magenta Tanzanite", brand:"Giorgio Armani", gender:"U", status:[]},
  {code:"346", name:"Indigo Tanzanite", brand:"Giorgio Armani", gender:"U", status:[]},
  {code:"—",   name:"Stronger with You Oud", brand:"Giorgio Armani", gender:"M", status:[]},
  {code:"—",   name:"Acqua di Gio Profondo Lights", brand:"Giorgio Armani", gender:"M", status:["new"]},
  {code:"—",   name:"Ocean di Gioia", brand:"Giorgio Armani", gender:"W", status:["new"]},

  // GUCCI
  {code:"51",  name:"Gucci Guilty (Men)", brand:"Gucci", gender:"M", status:["bs"]},
  {code:"57",  name:"Gucci Guilty Black", brand:"Gucci", gender:"M", status:[]},
  {code:"74",  name:"Gucci Sport Homme", brand:"Gucci", gender:"M", status:[]},
  {code:"78",  name:"Envy", brand:"Gucci", gender:"M", status:[]},
  {code:"82",  name:"Rush (Men)", brand:"Gucci", gender:"M", status:[]},
  {code:"84",  name:"Made to Measure", brand:"Gucci", gender:"M", status:[]},
  {code:"—",   name:"Gucci Guilty Absolute", brand:"Gucci", gender:"M", status:[]},
  {code:"4",   name:"Gucci Flora", brand:"Gucci", gender:"W", status:["bs"]},
  {code:"9",   name:"Gucci Bamboo", brand:"Gucci", gender:"W", status:[]},
  {code:"16",  name:"Gucci Rush (Women)", brand:"Gucci", gender:"W", status:[]},
  {code:"36",  name:"Gucci Bloom", brand:"Gucci", gender:"W", status:["bs"]},
  {code:"47",  name:"Gucci Guilty (Women)", brand:"Gucci", gender:"W", status:[]},
  {code:"65",  name:"Gucci Gorgeous Gardenia", brand:"Gucci", gender:"W", status:[]},
  {code:"103", name:"Envy Me", brand:"Gucci", gender:"W", status:[]},
  {code:"118", name:"Gucci Gold", brand:"Gucci", gender:"W", status:[]},
  {code:"262", name:"Oud", brand:"Gucci", gender:"W", status:[]},
  {code:"352", name:"Rush 2", brand:"Gucci", gender:"W", status:["new"]},
  {code:"106", name:"Gucci Bloom Intense", brand:"Gucci", gender:"W", status:["new"]},
  {code:"—",   name:"Flora Gorgeous Magnolia", brand:"Gucci", gender:"W", status:["new"]},
  {code:"—",   name:"Flora Gorgeous Jasmine", brand:"Gucci", gender:"W", status:["new"]},
  {code:"—",   name:"Where My Heart Beats", brand:"Gucci", gender:"U", status:["new"]},

  // GUESS
  {code:"35",  name:"Guess Seduction Homme Blue", brand:"Guess", gender:"M", status:[]},
  {code:"82",  name:"Guess Women", brand:"Guess", gender:"W", status:[]},
  {code:"—",   name:"Guess Pink", brand:"Guess", gender:"W", status:[]},

  // GIVENCHY
  {code:"61",  name:"Gentleman", brand:"Givenchy", gender:"M", status:[]},
  {code:"128", name:"Amarige", brand:"Givenchy", gender:"W", status:[]},
  {code:"268", name:"Accord Particulier", brand:"Givenchy", gender:"U", status:[]},
  {code:"171", name:"Gentleman Cologne", brand:"Givenchy", gender:"M", status:[]},
  {code:"—",   name:"Very Irresistible", brand:"Givenchy", gender:"W", status:[]},
  {code:"—",   name:"L'Interdit Rouge Ultime", brand:"Givenchy", gender:"W", status:["new"]},

  // GUERLAIN
  {code:"129", name:"La Petite Robe Noire", brand:"Guerlain", gender:"W", status:["bs"]},
  {code:"276", name:"La Retile Robe Naine", brand:"Guerlain", gender:"W", status:[]},
  {code:"367", name:"Le Frenchy", brand:"Guerlain", gender:"M", status:[]},
  {code:"—",   name:"Aqua Allegoria Flora Salvaggia", brand:"Guerlain", gender:"W", status:[]},
  {code:"—",   name:"Oud Nude", brand:"Guerlain", gender:"U", status:[]},
  {code:"—",   name:"Habit Rouge", brand:"Guerlain", gender:"M", status:[]},

  // HUGO BOSS
  {code:"2",   name:"Hugo Boss (Men)", brand:"Hugo Boss", gender:"M", status:["bs"]},
  {code:"13",  name:"Hugo Boss Bottle", brand:"Hugo Boss", gender:"M", status:["bs"]},
  {code:"17",  name:"Hugo Energise", brand:"Hugo Boss", gender:"M", status:[]},
  {code:"29",  name:"Hugo Boss Orange", brand:"Hugo Boss", gender:"M", status:[]},
  {code:"41",  name:"Boss the Scent", brand:"Hugo Boss", gender:"M", status:["bs"]},
  {code:"69",  name:"Boss Element", brand:"Hugo Boss", gender:"M", status:[]},
  {code:"71",  name:"Boss Signature", brand:"Hugo Boss", gender:"M", status:[]},
  {code:"102", name:"Boss in Motion", brand:"Hugo Boss", gender:"M", status:["new"]},
  {code:"72",  name:"Boss Bottle No. 6", brand:"Hugo Boss", gender:"M", status:[]},
  {code:"17",  name:"Deep Red", brand:"Hugo Boss", gender:"W", status:[]},
  {code:"27",  name:"Hugo Red", brand:"Hugo Boss", gender:"M", status:[]},
  {code:"116", name:"Boss Bottle Night", brand:"Hugo Boss", gender:"M", status:[]},
  {code:"129", name:"Hugo Boss (Women)", brand:"Hugo Boss", gender:"W", status:[]},
  {code:"220", name:"Hugo XX", brand:"Hugo Boss", gender:"W", status:[]},
  {code:"264", name:"Femme", brand:"Hugo Boss", gender:"W", status:[]},
  {code:"—",   name:"Boss Bottle Pacific", brand:"Hugo Boss", gender:"M", status:[]},

  // HERMES
  {code:"96",  name:"Terre d'Hermes", brand:"Hermes", gender:"M", status:["bs"]},
  {code:"210", name:"Twilly d'Hermes", brand:"Hermes", gender:"W", status:[]},
  {code:"355", name:"Rhubarb de Escalte", brand:"Hermes", gender:"U", status:["new"]},
  {code:"—",   name:"H24", brand:"Hermes", gender:"M", status:["new"]},

  // INITIO PARFUMS PRIVES
  {code:"—",   name:"Side Effect", brand:"Initio Parfums Prives", gender:"U", status:["new"]},
  {code:"—",   name:"Oud for Greatness", brand:"Initio Parfums Prives", gender:"U", status:["new"]},

  // JEAN PAUL GAULTIER
  {code:"46",  name:"Le Male", brand:"Jean Paul Gaultier", gender:"M", status:["bs"]},
  {code:"88",  name:"Classique", brand:"Jean Paul Gaultier", gender:"M", status:[]},
  {code:"239", name:"Scandal", brand:"Jean Paul Gaultier", gender:"W", status:["bs"]},
  {code:"127", name:"Scandal Pour Homme", brand:"Jean Paul Gaultier", gender:"M", status:[]},
  {code:"121", name:"Ultra Male", brand:"Jean Paul Gaultier", gender:"M", status:["bs"]},
  {code:"294", name:"Scandal Gold", brand:"Jean Paul Gaultier", gender:"W", status:[]},
  {code:"349", name:"Scandal Le Parfume", brand:"Jean Paul Gaultier", gender:"W", status:[]},
  {code:"—",   name:"Le Beau", brand:"Jean Paul Gaultier", gender:"M", status:["new"]},
  {code:"—",   name:"Le Male Elixir", brand:"Jean Paul Gaultier", gender:"M", status:["new"]},

  // JUSTIN BIEBER
  {code:"5",   name:"Someday", brand:"Justin Bieber", gender:"W", status:[]},
  {code:"114", name:"Girlfriend", brand:"Justin Bieber", gender:"W", status:[]},

  // JENNIFER LOPEZ
  {code:"14",  name:"Still", brand:"Jennifer Lopez", gender:"W", status:[]},
  {code:"146", name:"Live", brand:"Jennifer Lopez", gender:"W", status:[]},

  // SARAH JESSICA PARKER
  {code:"166", name:"Lovely", brand:"Sarah Jessica Parker", gender:"W", status:[]},

  // JO MALONE
  {code:"153", name:"English Pear & Freesia", brand:"Jo Malone", gender:"W", status:[]},
  {code:"154", name:"English Oak & Hazelnut", brand:"Jo Malone", gender:"W", status:[]},
  {code:"190", name:"Poppy & Barley", brand:"Jo Malone", gender:"W", status:[]},
  {code:"191", name:"Peony & Blush Suede", brand:"Jo Malone", gender:"W", status:["bs"]},
  {code:"192", name:"Myrrh & Tonka", brand:"Jo Malone", gender:"W", status:[]},
  {code:"194", name:"Le Jour Se Leve", brand:"Jo Malone", gender:"W", status:[]},
  {code:"298", name:"Scarlet Poppy", brand:"Jo Malone", gender:"U", status:[]},
  {code:"257", name:"Wild Bluebell Cologne", brand:"Jo Malone", gender:"W", status:[]},
  {code:"266", name:"Lime Basil & Mandarin", brand:"Jo Malone", gender:"U", status:[]},
  {code:"278", name:"Blackberry & Bay", brand:"Jo Malone", gender:"W", status:[]},
  {code:"279", name:"Moonlit Camomile", brand:"Jo Malone", gender:"U", status:[]},
  {code:"318", name:"Lavender & Moonflower Pillow Mist", brand:"Jo Malone", gender:"U", status:[]},
  {code:"319", name:"Star Magnolia Cologne", brand:"Jo Malone", gender:"W", status:[]},
  {code:"—",   name:"English Pear & Sweet Pea", brand:"Jo Malone", gender:"U", status:["new"]},
  {code:"—",   name:"Rose Water and Vanilla Cologne", brand:"Jo Malone", gender:"U", status:[]},

  // JIMMY CHOO
  {code:"230", name:"Blossom", brand:"Jimmy Choo", gender:"W", status:[]},
  {code:"105", name:"I Want You", brand:"Jimmy Choo", gender:"W", status:[]},

  // JIL SANDER
  {code:"293", name:"Softly Serene", brand:"Jil Sander", gender:"W", status:[]},

  // JAGUAR
  {code:"15",  name:"Jaguar Classic", brand:"Jaguar", gender:"M", status:[]},

  // JOHAN B
  {code:"31",  name:"Cherry Delice", brand:"Johan B", gender:"W", status:[]},

  // KATY PERRY
  {code:"156", name:"Purr", brand:"Katy Perry", gender:"W", status:[]},
  {code:"121", name:"Killer Queen", brand:"Katy Perry", gender:"W", status:[]},
  {code:"79",  name:"Royal Revolution", brand:"Katy Perry", gender:"W", status:[]},
  {code:"39",  name:"Meow", brand:"Katy Perry", gender:"W", status:[]},

  // KENZO
  {code:"76",  name:"Kenzo Homme Sport", brand:"Kenzo", gender:"M", status:[]},
  {code:"151", name:"Flower in the Air", brand:"Kenzo", gender:"W", status:[]},
  {code:"254", name:"Wild by Kenzo", brand:"Kenzo", gender:"W", status:[]},
  {code:"—",   name:"Flower Explosion", brand:"Kenzo", gender:"W", status:[]},
  {code:"—",   name:"Kenzo Homme Marine", brand:"Kenzo", gender:"W", status:[]},

  // KILIAN
  {code:"26",  name:"Angels' Share", brand:"Kilian", gender:"U", status:[]},
  {code:"108", name:"Roses on Ice", brand:"Kilian", gender:"U", status:[]},
  {code:"236", name:"Black Phantom", brand:"Kilian", gender:"U", status:["new"]},
  {code:"—",   name:"Apple Brandy on the Rocks", brand:"Kilian", gender:"U", status:["new"]},
  {code:"—",   name:"Love, Don't Be Shy (Women)", brand:"Kilian", gender:"W", status:["new"]},

  // ISSEY MIYAKE
  {code:"123", name:"L'Eau d'Issey Miyake (Men)", brand:"Issey Miyake", gender:"M", status:[]},
  {code:"63",  name:"L'Eau d'Issey Pour Homme Igo", brand:"Issey Miyake", gender:"M", status:[]},
  {code:"42",  name:"Issey Miyake (Women)", brand:"Issey Miyake", gender:"W", status:[]},
  {code:"—",   name:"L'Eau d'Issey Pour Homme Igo (Women)", brand:"Issey Miyake", gender:"W", status:["new"]},

  // LACOSTE
  {code:"148", name:"Style in Play", brand:"Lacoste", gender:"M", status:[]},
  {code:"81",  name:"Lacoste White (Men)", brand:"Lacoste", gender:"M", status:[]},
  {code:"44",  name:"L 12-12 Noir", brand:"Lacoste", gender:"M", status:[]},
  {code:"87",  name:"Joy of Pink", brand:"Lacoste", gender:"W", status:[]},
  {code:"162", name:"Touch of Pink", brand:"Lacoste", gender:"W", status:[]},
  {code:"—",   name:"L.12.12 Blanc Eau Intense", brand:"Lacoste", gender:"M", status:["new"]},
  {code:"—",   name:"L.12.12 Magnetic", brand:"Lacoste", gender:"M", status:["new"]},

  // LADY GAGA
  {code:"—",   name:"Fame", brand:"Lady Gaga", gender:"W", status:[]},

  // LEMPICKA
  {code:"—",   name:"Lolita", brand:"Lempicka", gender:"W", status:[]},

  // LANVIN
  {code:"—",   name:"Lanvin L'Homme", brand:"Lanvin", gender:"M", status:[]},
  {code:"—",   name:"Marry Me", brand:"Lanvin", gender:"W", status:[]},

  // LANCOME
  {code:"—",   name:"La Vie Est Belle", brand:"Lancome", gender:"W", status:["bs"]},
  {code:"137", name:"La Vie Est Belle Domain de La Rose", brand:"Lancome", gender:"W", status:[]},
  {code:"149", name:"La Vie Est Belle L'Eveil", brand:"Lancome", gender:"W", status:[]},
  {code:"75",  name:"La Nuit Tresor Nude", brand:"Lancome", gender:"W", status:[]},
  {code:"8",   name:"Tresor in Love", brand:"Lancome", gender:"W", status:[]},
  {code:"11",  name:"White Linen", brand:"Lancome", gender:"W", status:[]},
  {code:"29",  name:"Tresor Midnight Rose", brand:"Lancome", gender:"W", status:[]},
  {code:"32",  name:"Miracle", brand:"Lancome", gender:"W", status:[]},
  {code:"52",  name:"Hypnose", brand:"Lancome", gender:"W", status:[]},
  {code:"53",  name:"La Nuit Tresor", brand:"Lancome", gender:"W", status:["bs"]},
  {code:"138", name:"Climat", brand:"Lancome", gender:"W", status:[]},
  {code:"172", name:"Miracle Intense", brand:"Lancome", gender:"W", status:[]},
  {code:"173", name:"La Vie Est Belle Iris Absolu", brand:"Lancome", gender:"W", status:["new"]},
  {code:"—",   name:"La Nuit Tresor a la Folie", brand:"Lancome", gender:"W", status:["new"]},
  {code:"—",   name:"La Vie Est Belle L'Extrait", brand:"Lancome", gender:"W", status:["new"]},

  // LOUIS VUITTON
  {code:"207", name:"On the Beach", brand:"Louis Vuitton", gender:"M", status:[]},
  {code:"224", name:"Imagination", brand:"Louis Vuitton", gender:"M", status:[]},
  {code:"348", name:"Afternoon Swim", brand:"Louis Vuitton", gender:"U", status:[]},
  {code:"369", name:"Apogee", brand:"Louis Vuitton", gender:"W", status:[]},
  {code:"131", name:"Rose des Vents", brand:"Louis Vuitton", gender:"W", status:[]},
  {code:"132", name:"Contre Moi", brand:"Louis Vuitton", gender:"W", status:[]},
  {code:"174", name:"Spell on You", brand:"Louis Vuitton", gender:"W", status:[]},
  {code:"175", name:"Ombre Nomade", brand:"Louis Vuitton", gender:"U", status:[]},
  {code:"195", name:"Les Sables Rose", brand:"Louis Vuitton", gender:"U", status:[]},
  {code:"321", name:"Sun Song", brand:"Louis Vuitton", gender:"U", status:[]},
  {code:"327", name:"Fleur du Desert", brand:"Louis Vuitton", gender:"U", status:[]},
  {code:"330", name:"City of Stars", brand:"Louis Vuitton", gender:"U", status:[]},
  {code:"217", name:"Mille Feux", brand:"Louis Vuitton", gender:"U", status:[]},
  {code:"272", name:"Le Jour Se Leve", brand:"Louis Vuitton", gender:"U", status:["new"]},
  {code:"336", name:"California Dream", brand:"Louis Vuitton", gender:"U", status:["new"]},
  {code:"338", name:"Stellar Times", brand:"Louis Vuitton", gender:"U", status:["new"]},
  {code:"341", name:"Pacific Chill", brand:"Louis Vuitton", gender:"U", status:["new"]},
  {code:"342", name:"Orage", brand:"Louis Vuitton", gender:"M", status:["new"]},

  // L'ARTISAN PARFUMEUR
  {code:"283", name:"Cuir Grenat", brand:"L'Artisan Parfumeur", gender:"U", status:["new"]},

  // L'OCCITANE
  {code:"—",   name:"Cherry Princess", brand:"L'Occitane", gender:"W", status:[]},
  {code:"366", name:"Fleur de Cerisier", brand:"L'Occitane", gender:"W", status:["new"]},
  {code:"—",   name:"Cerisier Litchi", brand:"L'Occitane", gender:"W", status:["new"]},

  // LE LABO
  {code:"—",   name:"Santal 33", brand:"Le Labo", gender:"U", status:["new","bs"]},

  // MANCERA
  {code:"211", name:"Roses Vanille", brand:"Mancera", gender:"W", status:[]},
  {code:"215", name:"Coco Vanille", brand:"Mancera", gender:"W", status:[]},

  // MERCEDES BENZ
  {code:"58",  name:"Mercedes Benz", brand:"Mercedes Benz", gender:"M", status:[]},
  {code:"133", name:"Mercedes Benz Sign", brand:"Mercedes Benz", gender:"M", status:[]},

  // MONT BLANC
  {code:"12",  name:"Legend", brand:"Mont Blanc", gender:"M", status:["bs"]},
  {code:"22",  name:"Starwalker", brand:"Mont Blanc", gender:"M", status:[]},
  {code:"89",  name:"Emblem", brand:"Mont Blanc", gender:"M", status:[]},
  {code:"94",  name:"Legend Spirit", brand:"Mont Blanc", gender:"M", status:[]},
  {code:"240", name:"Signature", brand:"Mont Blanc", gender:"W", status:[]},
  {code:"120", name:"Explorer", brand:"Mont Blanc", gender:"M", status:[]},
  {code:"92",  name:"Explorer Platinum", brand:"Mont Blanc", gender:"M", status:["new"]},

  // MAISON FRANCIS KURKDJIAN
  {code:"124", name:"Baccarat Rouge 540", brand:"Maison Francis Kurkdjian", gender:"U", status:["bs"]},
  {code:"251", name:"L'Homme a la Rose", brand:"Maison Francis Kurkdjian", gender:"M", status:[]},
  {code:"252", name:"Aqua Vitae Cologne", brand:"Maison Francis Kurkdjian", gender:"U", status:[]},
  {code:"273", name:"Aqua Celestia Cologne", brand:"Maison Francis Kurkdjian", gender:"U", status:[]},
  {code:"274", name:"Aqua Celestia Forte", brand:"Maison Francis Kurkdjian", gender:"U", status:["new"]},
  {code:"—",   name:"Aqua Universalis Cologne Forte", brand:"Maison Francis Kurkdjian", gender:"U", status:["new"]},
  {code:"—",   name:"Oud Satin Mood", brand:"Maison Francis Kurkdjian", gender:"U", status:["new"]},
  {code:"—",   name:"Grand Soir", brand:"Maison Francis Kurkdjian", gender:"U", status:["new"]},
  {code:"—",   name:"A la Rose 1.0", brand:"Maison Francis Kurkdjian", gender:"W", status:["new"]},
  {code:"—",   name:"A la Rose 2.0", brand:"Maison Francis Kurkdjian", gender:"W", status:["new"]},
  {code:"—",   name:"Feminin Pluriel 2.0", brand:"Maison Francis Kurkdjian", gender:"W", status:["new"]},

  // MARC JACOBS
  {code:"51",  name:"Daisy", brand:"Marc Jacobs", gender:"W", status:["bs"]},
  {code:"73",  name:"Daisy Dream", brand:"Marc Jacobs", gender:"W", status:["bs"]},
  {code:"93",  name:"Lola", brand:"Marc Jacobs", gender:"W", status:[]},
  {code:"202", name:"Daisy Love", brand:"Marc Jacobs", gender:"W", status:["bs"]},
  {code:"238", name:"Decadence", brand:"Marc Jacobs", gender:"W", status:[]},
  {code:"243", name:"Perfect", brand:"Marc Jacobs", gender:"W", status:[]},
  {code:"301", name:"Daisy Skies", brand:"Marc Jacobs", gender:"W", status:[]},
  {code:"302", name:"Daisy Love Skies", brand:"Marc Jacobs", gender:"W", status:[]},

  // MIU MIU
  {code:"234", name:"Miu Miu Twist", brand:"Miu Miu", gender:"W", status:[]},

  // MONTALE
  {code:"230", name:"Aoud Queen Roses", brand:"Montale", gender:"U", status:[]},
  {code:"—",   name:"Honey Aoud", brand:"Montale", gender:"U", status:["new"]},
  {code:"—",   name:"Intense Cafe", brand:"Montale", gender:"U", status:["new"]},
  {code:"—",   name:"Arabians Tonka", brand:"Montale", gender:"U", status:["new"]},

  // MEMO PARISI
  {code:"—",   name:"Irish Leather", brand:"Memo Paris", gender:"U", status:["new"]},
  {code:"—",   name:"African Leather", brand:"Memo Paris", gender:"U", status:["new"]},
  {code:"—",   name:"Sicilian Leather", brand:"Memo Paris", gender:"U", status:["new"]},

  // MAISON MARGIELA
  {code:"—",   name:"Jazz Club", brand:"Maison Margiela", gender:"M", status:["new"]},
  {code:"—",   name:"Under the Stars", brand:"Maison Margiela", gender:"U", status:["new"]},

  // MAISON CRIVELLI
  {code:"—",   name:"Hibiscus Mahajad", brand:"Maison Crivelli", gender:"U", status:["new"]},

  // NARCISO RODRIGUEZ
  {code:"72",  name:"Narciso", brand:"Narciso Rodriguez", gender:"W", status:[]},
  {code:"163", name:"Ambree", brand:"Narciso Rodriguez", gender:"W", status:[]},
  {code:"164", name:"Narciso Rodriguez for Him Bleu Noir Parfume", brand:"Narciso Rodriguez", gender:"W", status:[]},
  {code:"165", name:"Musc Noir Rose", brand:"Narciso Rodriguez", gender:"W", status:[]},
  {code:"155", name:"Jasmine Music", brand:"Narciso Rodriguez", gender:"U", status:["new"]},
  {code:"223", name:"Pure Musc for Her", brand:"Narciso Rodriguez", gender:"W", status:["new"]},
  {code:"308", name:"All of Me", brand:"Narciso Rodriguez", gender:"W", status:["new"]},

  // NINA RICCI
  {code:"333", name:"Nina", brand:"Nina Ricci", gender:"W", status:[]},
  {code:"345", name:"L'Air du Temps", brand:"Nina Ricci", gender:"W", status:[]},
  {code:"—",   name:"Nina Rose", brand:"Nina Ricci", gender:"W", status:["new"]},
  {code:"—",   name:"L'Extase", brand:"Nina Ricci", gender:"W", status:[]},
  {code:"—",   name:"Les Delices de Nina Ricci", brand:"Nina Ricci", gender:"W", status:[]},

  // NISHANE
  {code:"242", name:"Hacivat", brand:"Nishane", gender:"U", status:["new","bs"]},
  {code:"64",  name:"Fan Your Flames X", brand:"Nishane", gender:"U", status:["new"]},
  {code:"—",   name:"Ani X Nishane", brand:"Nishane", gender:"U", status:["new"]},

  // ONE DIRECTION
  {code:"—",   name:"Our Moment", brand:"One Direction", gender:"W", status:[]},

  // ORMONDE JAYNE
  {code:"—",   name:"Montabacco Intensivo", brand:"Ormonde Jayne", gender:"U", status:["new"]},
  {code:"—",   name:"Nawab of Oudh Intensivo", brand:"Ormonde Jayne", gender:"U", status:["new"]},

  // NICKI MINAJ
  {code:"—",   name:"Pink Friday", brand:"Nicki Minaj", gender:"W", status:["new"]},

  // NASOMATTO
  {code:"—",   name:"Black Afgano", brand:"Nasomatto", gender:"U", status:["new"]},

  // EX NIHILO
  {code:"—",   name:"Fleur Narcotique", brand:"Ex Nihilo", gender:"U", status:[]},
  {code:"—",   name:"My Sweetest Morphine", brand:"Ex Nihilo", gender:"U", status:["new"]},
  {code:"—",   name:"Blue Talisman", brand:"Ex Nihilo", gender:"U", status:["new"]},
  {code:"—",   name:"Gold Immortals Extrait", brand:"Ex Nihilo", gender:"U", status:["new"]},
  {code:"—",   name:"Lust in Paradise", brand:"Ex Nihilo", gender:"W", status:["new"]},

  // PACO RABANNE
  {code:"1",   name:"1 Million", brand:"Paco Rabanne", gender:"M", status:["bs"]},
  {code:"3",   name:"Invictus", brand:"Paco Rabanne", gender:"M", status:["bs"]},
  {code:"98",  name:"Invictus Legend", brand:"Paco Rabanne", gender:"M", status:[]},
  {code:"40",  name:"Black XS", brand:"Paco Rabanne", gender:"M", status:[]},
  {code:"23",  name:"Lady Million", brand:"Paco Rabanne", gender:"W", status:["bs"]},
  {code:"40",  name:"Olympea", brand:"Paco Rabanne", gender:"W", status:["bs"]},
  {code:"186", name:"Fame", brand:"Paco Rabanne", gender:"W", status:[]},
  {code:"258", name:"Olympea Solar", brand:"Paco Rabanne", gender:"W", status:[]},
  {code:"128", name:"Lady Million Luck", brand:"Paco Rabanne", gender:"W", status:[]},
  {code:"347", name:"Lady Million Fabulous", brand:"Paco Rabanne", gender:"W", status:[]},
  {code:"350", name:"Phantom", brand:"Paco Rabanne", gender:"M", status:[]},
  {code:"47",  name:"1 Million Lucky", brand:"Paco Rabanne", gender:"M", status:[]},
  {code:"—",   name:"Fame Blooming Pink", brand:"Paco Rabanne", gender:"W", status:[]},

  // ORTO PARISI
  {code:"—",   name:"Megamar", brand:"Orto Parisi", gender:"U", status:["new"]},
  {code:"—",   name:"Terroni", brand:"Orto Parisi", gender:"U", status:["new"]},

  // PAUL SMITH
  {code:"—",   name:"Paul Smith", brand:"Paul Smith", gender:"M", status:[]},

  // PARIS HILTON
  {code:"239", name:"Siren", brand:"Paris Hilton", gender:"W", status:[]},
  {code:"127", name:"Heiress", brand:"Paris Hilton", gender:"W", status:[]},
  {code:"7",   name:"Just Me", brand:"Paris Hilton", gender:"W", status:[]},
  {code:"83",  name:"Paris Hilton", brand:"Paris Hilton", gender:"W", status:[]},
  {code:"216", name:"Can-Can", brand:"Paris Hilton", gender:"W", status:[]},

  // PRADA
  {code:"106", name:"Candy Florale", brand:"Prada", gender:"W", status:[]},
  {code:"237", name:"Infusion d'Iris Cedre", brand:"Prada", gender:"U", status:[]},
  {code:"7",   name:"Prada Candy", brand:"Prada", gender:"W", status:["bs"]},
  {code:"—",   name:"Luna Rossa Carbon", brand:"Prada", gender:"M", status:["new"]},
  {code:"—",   name:"Luna Rossa Sport", brand:"Prada", gender:"M", status:["new"]},
  {code:"—",   name:"Influsion de Figue", brand:"Prada", gender:"U", status:["new"]},

  // RALPH LAUREN
  {code:"37",  name:"Polo Black", brand:"Ralph Lauren", gender:"M", status:[]},
  {code:"10",  name:"Polo Red", brand:"Ralph Lauren", gender:"M", status:["bs"]},
  {code:"28",  name:"Polo Sport", brand:"Ralph Lauren", gender:"M", status:[]},
  {code:"34",  name:"Polo Blue (Men)", brand:"Ralph Lauren", gender:"M", status:["bs"]},
  {code:"97",  name:"Polo Red Extreme", brand:"Ralph Lauren", gender:"M", status:[]},
  {code:"6",   name:"Ralph Club", brand:"Ralph Lauren", gender:"M", status:[]},
  {code:"21",  name:"Tender Romance", brand:"Ralph Lauren", gender:"W", status:[]},
  {code:"83",  name:"Ralph", brand:"Ralph Lauren", gender:"W", status:[]},
  {code:"90",  name:"Polo Blue (Women)", brand:"Ralph Lauren", gender:"W", status:[]},
  {code:"224", name:"Romance", brand:"Ralph Lauren", gender:"W", status:["bs"]},
  {code:"135", name:"Polo Pink", brand:"Ralph Lauren", gender:"W", status:[]},
  {code:"241", name:"Ralph's Club Elixir", brand:"Ralph Lauren", gender:"M", status:["new"]},
  {code:"—",   name:"Polo Oud", brand:"Ralph Lauren", gender:"M", status:["new"]},
  {code:"—",   name:"Raplh's Club", brand:"Ralph Lauren", gender:"M", status:[]},

  // ROJA DOVE
  {code:"—",   name:"Elysium Pour Homme Parfum Cologne", brand:"Roja Dove", gender:"M", status:["new"]},
  {code:"—",   name:"Enigma Pour Homme", brand:"Roja Dove", gender:"M", status:["new"]},
  {code:"—",   name:"Apex", brand:"Roja Dove", gender:"M", status:["new"]},
  {code:"—",   name:"Oligarch", brand:"Roja Dove", gender:"M", status:["new"]},

  // RAUDAH
  {code:"—",   name:"Raudah", brand:"Raudah", gender:"U", status:[]},

  // PARFUMS DE MARLY
  {code:"360", name:"Galloway", brand:"Parfums de Marly", gender:"U", status:["new"]},
  {code:"113", name:"Haltane", brand:"Parfums de Marly", gender:"M", status:["new"]},
  {code:"20",  name:"Oajan", brand:"Parfums de Marly", gender:"U", status:["new"]},
  {code:"197", name:"Valaya", brand:"Parfums de Marly", gender:"W", status:["new"]},
  {code:"—",   name:"Percival", brand:"Parfums de Marly", gender:"U", status:["new"]},
  {code:"—",   name:"Althair", brand:"Parfums de Marly", gender:"M", status:["new"]},
  {code:"—",   name:"Pegasus", brand:"Parfums de Marly", gender:"M", status:["new","bs"]},
  {code:"—",   name:"Herod", brand:"Parfums de Marly", gender:"M", status:["new"]},
  {code:"—",   name:"Layton", brand:"Parfums de Marly", gender:"U", status:["new","bs"]},

  // SELENA GOMEZ
  {code:"—",   name:"Selena Gomez", brand:"Selena Gomez", gender:"W", status:[]},
  {code:"—",   name:"Vivamore", brand:"Selena Gomez", gender:"W", status:[]},

  // SHAKIRA
  {code:"—",   name:"Rock! by Shakira", brand:"Shakira", gender:"W", status:["new"]},

  // PUMA
  {code:"—",   name:"Jam Man", brand:"Puma", gender:"M", status:[]},

  // STEPHANE HUMBERT LUCAS 777
  {code:"—",   name:"Soleil de Jeddah", brand:"Stephane Humbert Lucas 777", gender:"U", status:["new"]},

  // SEAN JOHN
  {code:"58",  name:"Unforgivable", brand:"Sean John", gender:"M", status:[]},

  // SALVATORE FERRAGAMO
  {code:"147", name:"Signorina", brand:"Salvatore Ferragamo", gender:"W", status:[]},
  {code:"141", name:"Signorina Leather", brand:"Salvatore Ferragamo", gender:"W", status:[]},
  {code:"115", name:"Ferragamo", brand:"Salvatore Ferragamo", gender:"W", status:["new"]},

  // TAYLOR SWIFT
  {code:"32",  name:"Wonderstruck", brand:"Taylor Swift", gender:"W", status:[]},

  // TOM FORD
  {code:"233", name:"Black Orchid", brand:"Tom Ford", gender:"M", status:["bs"]},
  {code:"234", name:"Fucking Fabulous", brand:"Tom Ford", gender:"W", status:[]},
  {code:"235", name:"Rose Prick", brand:"Tom Ford", gender:"W", status:[]},
  {code:"80",  name:"Lost Cherry", brand:"Tom Ford", gender:"W", status:["bs"]},
  {code:"290", name:"Tom Ford", brand:"Tom Ford", gender:"M", status:[]},
  {code:"299", name:"Rose de Russie", brand:"Tom Ford", gender:"U", status:[]},
  {code:"306", name:"Ebene Fume", brand:"Tom Ford", gender:"U", status:[]},
  {code:"—",   name:"Rose de Chine", brand:"Tom Ford", gender:"U", status:[]},
  {code:"287", name:"Costa Azzurra Parfum", brand:"Tom Ford", gender:"U", status:["new"]},
  {code:"353", name:"Mandarino di Amalfi", brand:"Tom Ford", gender:"U", status:["new"]},
  {code:"354", name:"Tobacco Oud", brand:"Tom Ford", gender:"U", status:[]},
  {code:"73",  name:"Bitter Peach", brand:"Tom Ford", gender:"U", status:[]},
  {code:"122", name:"Tom Ford Noir", brand:"Tom Ford", gender:"M", status:["new"]},
  {code:"—",   name:"Ombre Leather", brand:"Tom Ford", gender:"U", status:["new"]},
  {code:"—",   name:"Tuscan Leather", brand:"Tom Ford", gender:"U", status:["new"]},
  {code:"—",   name:"Oud Wood", brand:"Tom Ford", gender:"U", status:["bs"]},

  // THIERRY MUGLER
  {code:"63",  name:"A Men", brand:"Thierry Mugler", gender:"M", status:[]},
  {code:"64",  name:"Angel Muse", brand:"Thierry Mugler", gender:"W", status:[]},
  {code:"81",  name:"Alien", brand:"Thierry Mugler", gender:"W", status:["new"]},
  {code:"—",   name:"Alien Goddess Intense", brand:"Thierry Mugler", gender:"W", status:["new"]},

  // TIZIANA TERENZI
  {code:"—",   name:"Andromeda", brand:"Tiziana Terenzi", gender:"W", status:[]},

  // TOMMY HILFIGER
  {code:"122", name:"Tommy Boy", brand:"Tommy Hilfiger", gender:"M", status:[]},
  {code:"63",  name:"Impact", brand:"Tommy Hilfiger", gender:"M", status:[]},
  {code:"64",  name:"Tommy Girl", brand:"Tommy Hilfiger", gender:"W", status:["bs"]},

  // TIFFANY
  {code:"—",   name:"Tiffany", brand:"Tiffany", gender:"W", status:[]},

  // THAMEEN
  {code:"150", name:"Blue Heart", brand:"Thameen", gender:"U", status:[]},

  // VERSACE
  {code:"25",  name:"Eros", brand:"Versace", gender:"M", status:["bs"]},
  {code:"235", name:"Blue Jeans", brand:"Versace", gender:"M", status:[]},
  {code:"222", name:"Versace Pour Homme", brand:"Versace", gender:"M", status:[]},
  {code:"36",  name:"Dylan Blue", brand:"Versace", gender:"M", status:["bs"]},
  {code:"43",  name:"Eros Flame", brand:"Versace", gender:"M", status:[]},
  {code:"91",  name:"Bright Crystal", brand:"Versace", gender:"W", status:["bs"]},
  {code:"—",   name:"Versace Man Eau Fraiche", brand:"Versace", gender:"M", status:["new"]},
  {code:"—",   name:"Versace Pour Femme Dylan Purple", brand:"Versace", gender:"W", status:["new"]},

  // VIKTOR & ROLF
  {code:"100", name:"Spicebomb", brand:"Viktor & Rolf", gender:"M", status:[]},
  {code:"119", name:"Flowerbomb Dew", brand:"Viktor & Rolf", gender:"W", status:[]},
  {code:"50",  name:"Flowerbomb Bloom", brand:"Viktor & Rolf", gender:"W", status:[]},

  // VICTORIA'S SECRET
  {code:"37",  name:"Bombshell", brand:"Victoria's Secret", gender:"W", status:["bs"]},
  {code:"232", name:"Pure Seduction", brand:"Victoria's Secret", gender:"W", status:["bs"]},
  {code:"261", name:"Romantic Wish", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"292", name:"Scandalous", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"362", name:"Pink Wish", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"143", name:"Satin", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"3",   name:"Love Spell", brand:"Victoria's Secret", gender:"W", status:["bs"]},
  {code:"34",  name:"Fearless", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"43",  name:"Berry Kiss", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"67",  name:"Blossoming Romance", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"96",  name:"Angel", brand:"Victoria's Secret", gender:"W", status:["bs"]},
  {code:"106", name:"Coconut Passion", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"108", name:"Very Sexy Now Wild Palm", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"109", name:"Aqua Kiss Water Blooms", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"112", name:"Sun Blissed", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"126", name:"Enchanted Lily", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"167", name:"Jasmine Dream", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"169", name:"Pool Party", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"170", name:"Bombshell Nights", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"193", name:"Bombshell Gold", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"196", name:"Bombshell Paradise", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"198", name:"Bombshell Oud", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"199", name:"Bare Vanilla", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"201", name:"Temptation", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"205", name:"Eau So Sexy", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"244", name:"Noir Tease", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"225", name:"Fearless", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"270", name:"Love Spell Water Blooms", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"206", name:"Urban Bouquet", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"209", name:"Amber Romance", brand:"Victoria's Secret", gender:"W", status:["bs"]},
  {code:"222", name:"Velvet Petals", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"227", name:"Sexy Little Thing Noir", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"228", name:"Angel Gold", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"229", name:"Endless Love", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"231", name:"Bombshell Isle", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"233", name:"Tease Candy Noir", brand:"Victoria's Secret", gender:"W", status:[]},
  {code:"226", name:"Tease Creme Cloud", brand:"Victoria's Secret", gender:"W", status:["new"]},
  {code:"311", name:"Bombshell Magic", brand:"Victoria's Secret", gender:"W", status:["new"]},
  {code:"279", name:"Bare Rose", brand:"Victoria's Secret", gender:"W", status:["new"]},

  // VALENTINO
  {code:"359", name:"Valentino Uomo", brand:"Valentino", gender:"M", status:[]},
  {code:"—",   name:"Valentino Donna", brand:"Valentino", gender:"W", status:[]},
  {code:"—",   name:"Valentino Donna Noir Absolu", brand:"Valentino", gender:"W", status:[]},
  {code:"—",   name:"Voce Viva Intensa", brand:"Valentino", gender:"W", status:[]},
  {code:"—",   name:"Valentino Donna Born in Roma", brand:"Valentino", gender:"W", status:["new"]},

  // VERA WANG
  {code:"—",   name:"Vera Wang", brand:"Vera Wang", gender:"W", status:[]},

  // XERJOFF
  {code:"—",   name:"Torino 22", brand:"Xerjoff", gender:"U", status:["new"]},
  {code:"—",   name:"Terino 23", brand:"Xerjoff", gender:"U", status:["new"]},
  {code:"—",   name:"Uden", brand:"Xerjoff", gender:"M", status:["new"]},
  {code:"—",   name:"Erba Pura", brand:"Xerjoff", gender:"U", status:["new","bs"]},
  {code:"—",   name:"XJ 1861 Naxoz", brand:"Xerjoff", gender:"U", status:["new"]},
  {code:"—",   name:"Lira", brand:"Xerjoff", gender:"W", status:["new"]},
  {code:"—",   name:"Mefisto Gentiluomo", brand:"Xerjoff", gender:"M", status:["new"]},

  // YSL
  {code:"95",  name:"Y EDP Intense", brand:"YSL", gender:"M", status:["new"]},
  {code:"107", name:"Libre L'Absolu Platine", brand:"YSL", gender:"W", status:["new"]},
  {code:"85",  name:"Tuxedo", brand:"YSL", gender:"U", status:["new"]},
  {code:"300", name:"Cinema", brand:"YSL", gender:"W", status:[]},
  {code:"142", name:"Babydoll", brand:"YSL", gender:"W", status:[]},
  {code:"144", name:"Wild Leather", brand:"YSL", gender:"U", status:[]},
  {code:"145", name:"Libre", brand:"YSL", gender:"W", status:["bs"]},
  {code:"271", name:"Matiere Noire", brand:"YSL", gender:"W", status:[]},
  {code:"329", name:"L'Homme Le Parfum", brand:"YSL", gender:"M", status:[]},
  {code:"335", name:"Black Opium", brand:"YSL", gender:"W", status:["bs"]},
  {code:"189", name:"Black Opium Illicit Green", brand:"YSL", gender:"W", status:[]},
  {code:"—",   name:"Mon Paris", brand:"YSL", gender:"W", status:["bs"]},
  {code:"—",   name:"Babycat", brand:"YSL", gender:"U", status:[]},
  {code:"—",   name:"Y Cologne", brand:"YSL", gender:"M", status:[]},
  {code:"—",   name:"Turbulences", brand:"YSL", gender:"W", status:[]},
  {code:"—",   name:"Coeur Battant", brand:"YSL", gender:"W", status:[]},
  {code:"—",   name:"Myslf", brand:"YSL", gender:"M", status:["new"]},

  // ZADIG & VOLTAIRE
  {code:"256", name:"This Is Us!", brand:"Zadig & Voltaire", gender:"U", status:[]},
  {code:"—",   name:"This Is Her! Zadig Dream", brand:"Zadig & Voltaire", gender:"W", status:[]},

  // ZARA
  {code:"332", name:"White Warm", brand:"Zara", gender:"W", status:[]},
  {code:"334", name:"Cherry Smoothie", brand:"Zara", gender:"W", status:[]},
  {code:"—",   name:"Wonder Rose", brand:"Zara", gender:"W", status:["new"]},

  // OUD / ATTAR
  {code:"A01", name:"Kasturi Putih", brand:"Oud & Attar", gender:"U", status:[]},
  {code:"A02", name:"Muzaffa", brand:"Oud & Attar", gender:"M", status:[]},
  {code:"A04", name:"Sultanna", brand:"Oud & Attar", gender:"W", status:[]},
  {code:"A05", name:"Kasturi Hitam", brand:"Oud & Attar", gender:"U", status:[]},
  {code:"A06", name:"1000 Bunga", brand:"Oud & Attar", gender:"W", status:[]},
  {code:"A07", name:"Soft by Al Rehab", brand:"Oud & Attar", gender:"U", status:[]},
  {code:"A08", name:"Oud & Rose", brand:"Oud & Attar", gender:"U", status:[]},
  {code:"A09", name:"Dalal by Al Rehab", brand:"Oud & Attar", gender:"U", status:[]},
  {code:"A10", name:"Silver by Al Rehab", brand:"Oud & Attar", gender:"U", status:[]},
  {code:"AL01", name:"Forest Green (Hutan Hijau)", brand:"Oud & Attar", gender:"U", status:[]},
  {code:"AL02", name:"Oud Rose", brand:"Oud & Attar", gender:"U", status:[]},
  {code:"AL03", name:"Kesegaran Alam", brand:"Oud & Attar", gender:"U", status:[]},
  {code:"AL04", name:"Forest Path (Laluan Hutan)", brand:"Oud & Attar", gender:"U", status:[]},

  // PERFUME EXCLUSIVE
  {code:"NKH01", name:"Phero Men", brand:"Exclusive", gender:"M", status:[]},
  {code:"NKH02", name:"Phero Women", brand:"Exclusive", gender:"W", status:[]},
  {code:"NKH03", name:"Tutti Frutti", brand:"Exclusive", gender:"W", status:[]},
  {code:"NKH04", name:"Sweet Girl", brand:"Exclusive", gender:"W", status:[]},
  {code:"NKH05", name:"Raindrop (Titisan Hijau)", brand:"Exclusive", gender:"U", status:[]},
  {code:"NKH06", name:"Cloudy Mist (Kabus Mendung)", brand:"Exclusive", gender:"U", status:[]},
  {code:"NKH07", name:"Reiche Rose", brand:"Exclusive", gender:"W", status:[]},
  {code:"NKH08", name:"Nachtmond", brand:"Exclusive", gender:"U", status:[]},
  {code:"—",     name:"Royal Life", brand:"Exclusive", gender:"U", status:[]},
];

// ============================================================
// RENDER ENGINE
// ============================================================

const WA_NUMBER = "60179814597";

function waLink(code, name) {
  const label = code && code !== "—" ? `${name} (${code})` : name;
  const msg = encodeURIComponent(`I want *${label}*`);
  return `https://wa.me/${WA_NUMBER}?text=${msg}`;
}

function waSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;
}

function buildCatalog(data) {
  // Group by brand
  const brands = {};
  data.forEach(p => {
    if (!brands[p.brand]) brands[p.brand] = [];
    brands[p.brand].push(p);
  });

  const brandNames = Object.keys(brands).sort();

  // Build nav
  const navEl = document.getElementById('brandNavInner');
  navEl.innerHTML = brandNames.map(b =>
    `<a href="#brand-${slug(b)}">${b}</a>`
  ).join('');

  // Build catalog
  const container = document.getElementById('catalogContainer');
  container.innerHTML = brandNames.map(brand => {
    const items = brands[brand];
    return `
    <section class="brand-section" id="brand-${slug(brand)}">
      <div class="brand-header">
        <h2 class="brand-name">${brand}</h2>
        <span class="brand-count">${items.length} item${items.length !== 1 ? 's' : ''}</span>
      </div>
      <div class="product-grid">
        ${items.map(p => cardHTML(p)).join('')}
      </div>
    </section>`;
  }).join('');

  // Init carousels
  document.querySelectorAll('.carousel').forEach(initCarousel);
}

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function cardHTML(p) {
  const isOOS = p.status.includes('oos');
  const isBs  = p.status.includes('bs');
  const isRe  = p.status.includes('re');
  const isNew = p.status.includes('new');

  const badges = [
    isBs  ? '<span class="badge badge-bs">Best Seller</span>' : '',
    isRe  ? '<span class="badge badge-re">Restock</span>' : '',
    isOOS ? '<span class="badge badge-oos">Out of Stock</span>' : '',
    isNew ? '<span class="badge badge-new">New</span>' : '',
  ].filter(Boolean).join('');

  const genderLabel = {W:'Women', M:'Men', U:'Unisex'}[p.gender] || p.gender;

  return `
  <div class="card${isOOS ? ' out-of-stock' : ''}"
       data-gender="${p.gender}"
       data-status="${p.status.join(' ')}"
       data-name="${p.name.toLowerCase()}"
       data-brand="${p.brand.toLowerCase()}">
    <div class="carousel" data-slides="3">
      <div class="carousel-track">
        <div class="carousel-slide">
          <div class="carousel-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <span>Add Photo</span>
          </div>
        </div>
        <div class="carousel-slide">
          <div class="carousel-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <span>Add Photo</span>
          </div>
        </div>
        <div class="carousel-slide">
          <div class="carousel-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <span>Add Photo</span>
          </div>
        </div>
      </div>
      <button class="carousel-btn prev" aria-label="Previous">&#8249;</button>
      <button class="carousel-btn next" aria-label="Next">&#8250;</button>
      <div class="carousel-dots">
        <span class="cdot active"></span>
        <span class="cdot"></span>
        <span class="cdot"></span>
      </div>
      ${badges ? `<div class="badges">${badges}</div>` : ''}
    </div>
    <div class="card-body">
      ${p.code && p.code !== '—' ? `<div class="card-code">CODE: ${p.code}</div>` : ''}
      <div class="card-name">${p.name}</div>
      <div class="card-meta">
        <span class="gender-tag">${genderLabel}</span>
        <span>${p.brand}</span>
      </div>
      <a class="order-btn" href="${waLink(p.code, p.name)}" target="_blank" rel="noopener">
        ${waSVG()}
        ${isOOS ? 'Out of Stock' : 'Order via WhatsApp'}
      </a>
    </div>
  </div>`;
}

function initCarousel(el) {
  const track = el.querySelector('.carousel-track');
  const dots  = el.querySelectorAll('.cdot');
  const slides = el.querySelectorAll('.carousel-slide');
  let cur = 0;

  function go(n) {
    cur = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${cur * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === cur));
  }

  el.querySelector('.prev').addEventListener('click', () => go(cur - 1));
  el.querySelector('.next').addEventListener('click', () => go(cur + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
}

// ============================================================
// SEARCH + FILTER
// ============================================================

let activeFilter = 'all';
let searchQuery = '';

function applyFilters() {
  const cards = document.querySelectorAll('.card');
  let visible = 0;

  cards.forEach(card => {
    const gender  = card.dataset.gender;
    const status  = card.dataset.status || '';
    const name    = card.dataset.name;
    const brand   = card.dataset.brand;

    const matchFilter =
      activeFilter === 'all' ||
      (activeFilter === 'W' && gender === 'W') ||
      (activeFilter === 'M' && gender === 'M') ||
      (activeFilter === 'U' && gender === 'U') ||
      (activeFilter === 'new' && status.includes('new')) ||
      (activeFilter === 'bs'  && status.includes('bs'));

    const matchSearch = !searchQuery ||
      name.includes(searchQuery) || brand.includes(searchQuery);

    const show = matchFilter && matchSearch;
    card.style.display = show ? 'flex' : 'none';
    if (show) visible++;
  });

  // Hide empty brand sections
  document.querySelectorAll('.brand-section').forEach(sec => {
    const anyVisible = [...sec.querySelectorAll('.card')].some(c => c.style.display !== 'none');
    sec.style.display = anyVisible ? '' : 'none';
  });

  document.getElementById('noResults').classList.toggle('show', visible === 0);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    applyFilters();
  });
});

document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value.toLowerCase().trim();
  applyFilters();
});

// ============================================================
// BACK TO TOP
// ============================================================

const btt = document.getElementById('btt');
window.addEventListener('scroll', () => {
  btt.classList.toggle('show', window.scrollY > 400);
});

// ============================================================
// INIT
// ============================================================
buildCatalog(CATALOG);