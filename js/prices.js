// Every price the plans use, in Algerian dinars (DA).
// Row: id, group, English, French, Arabic, unit, buy step (in units), then the price per unit
// at the cheap end, usual (the one the source is for) and at the better end, source key
// Groups: stock = keeps all month, fresh = bought through the month, care, home.
const SOURCES = {
  exdz: { name: 'EXDZ', url: 'https://www.exchangedz.com/fr/cout-de-la-vie-algerie', date: '2026-11-03' },
  maghreb: { name: 'Maghreb Emergent', url: 'https://maghrebemergent.news/fr/marche-des-legumes-en-algerie-entre-flambee-reelle-et-discours-institutionnel-rassurant/', date: '2026-09-09' },
  cosmekarn: { name: 'Cosmekarn', url: 'https://cosmekarn.dz/collections/shampooing', date: '2026-12-24' },
  shopex: { name: 'Shop Express', url: 'https://shopexpressboutique.com/', date: '2026-12-24' },
  superette: { name: 'Superette DZ', url: 'https://superette-dz.com/', date: '2026-12-24' },
  ons: { name: 'ONS, Maghreb Emergent', url: 'https://maghrebemergent.news/fr/prix-en-algerie-les-chiffres-de-lons-a-lepreuve-du-panier-quotidien/', date: '2026-10-21' },
  ultra: { name: 'Ultra Algeria', url: 'https://ultraalgeria.ultrasawt.com/%D9%85%D9%86-%D8%A7%D9%84%D8%A8%D8%B7%D8%A7%D8%B7%D8%A7-%D8%A5%D9%84%D9%89-%D8%A7%D9%84%D8%AA%D9%81%D8%A7%D8%AD-%D8%BA%D9%84%D8%A7%D8%A1-%D8%A7%D9%84%D8%AE%D8%B6%D8%B1-%D9%88%D8%A7%D9%84%D9%81%D9%88%D8%A7%D9%83%D9%87-%D9%8A%D8%AB%D9%82%D9%84-%D9%82%D9%81%D8%A9-%D8%A7%D9%84%D8%AC%D8%B2%D8%A7%D8%A6%D8%B1%D9%8A%D9%8A%D9%86/%D8%A3%D8%B3%D9%85%D8%A7%D8%A1-%D8%A8%D9%87%D9%84%D9%88%D9%84%D9%8A/%D9%85%D8%AC%D8%AA%D9%85%D8%B9', date: '2026-09-27' },
  dinarsquare: { name: 'DinarSquare', url: 'https://dinarsquare.com/tracker-prix-produits-alimentaires-algerie', date: '' },
  orchidea: { name: 'Orchidea', url: 'https://orchidea-dz.com/categorie/hygiene/hygiene-bucco-dentaire/dentifrices/', date: '2026-12-24' },
  est: { name: '', url: '', date: '' } // our own estimate, shown as such
};
const PRICES = [
  ['semolina', 'stock', 'Semolina', 'Semoule', 'سميد', 'kg', 5, 44, 52, 52, 'exdz'],
  ['flour', 'stock', 'Flour', 'Farine', 'فرينة', 'kg', 1, 75, 80, 95, 'superette'],
  ['rice', 'stock', 'Rice', 'Riz', 'أرز', 'kg', 1, 170, 190, 280, 'superette'],
  ['pasta', 'stock', 'Pasta', 'Pâtes', 'عجائن', 'kg', 0.5, 140, 180, 190, 'superette'],
  ['frik', 'stock', 'Frik (green wheat)', 'Frik', 'فريك', 'kg', 0.5, 420, 420, 420, 'superette'],
  ['lentils', 'stock', 'Lentils', 'Lentilles', 'عدس', 'kg', 0.5, 225, 300, 365, 'superette'],
  ['chickpeas', 'stock', 'Chickpeas', 'Pois chiches', 'حمص', 'kg', 0.5, 360, 430, 475, 'superette'],
  ['beans', 'stock', 'White beans', 'Haricots blancs', 'لوبيا', 'kg', 0.5, 310, 400, 460, 'superette'],
  ['splitpeas', 'stock', 'Split peas', 'Pois cassés', 'جلبانة مكسرة', 'kg', 0.5, 310, 310, 310, 'superette'],
  ['oil', 'stock', 'Cooking oil', 'Huile de table', 'زيت المائدة', 'L', 1, 130, 130, 130, 'exdz'],
  ['paste', 'stock', 'Tomato paste', 'Concentré de tomate', 'طماطم مصبرة', 'kg', 0.4, 375, 425, 450, 'superette'],
  ['sugar', 'stock', 'Sugar', 'Sucre', 'سكر', 'kg', 1, 95, 95, 95, 'exdz'],
  ['coffee', 'stock', 'Ground coffee', 'Café moulu', 'قهوة مطحونة', 'kg', 0.25, 1000, 1400, 1800, 'exdz'],
  ['spices', 'stock', 'Salt and spices', 'Sel et épices', 'ملح وتوابل', 'lot', 1, 300, 400, 500, 'est'],
  ['olives', 'stock', 'Olives', 'Olives', 'زيتون', 'kg', 0.5, 500, 600, 800, 'est'],
  ['tuna', 'stock', 'Tinned tuna', 'Thon en boîte', 'تونة مصبرة', 'kg', 0.2, 1130, 1350, 1625, 'superette'],
  ['dates', 'stock', 'Dates', 'Dattes', 'تمر', 'kg', 1, 380, 515, 650, 'dinarsquare'],
  ['chicken', 'fresh', 'Chicken', 'Poulet', 'دجاج', 'kg', 1, 400, 500, 550, 'ons'],
  ['beef', 'fresh', 'Beef', 'Viande de bœuf', 'لحم بقري', 'kg', 0.5, 2400, 2600, 2800, 'exdz'],
  ['lamb', 'fresh', 'Lamb', 'Viande d’agneau', 'لحم غنمي', 'kg', 0.5, 2700, 3000, 3000, 'ons'],
  ['sardines', 'fresh', 'Sardines', 'Sardines', 'سردين', 'kg', 1, 500, 700, 1000, 'exdz'],
  ['eggs', 'fresh', 'Eggs', 'Œufs', 'بيض', 'pc', 15, 17, 20, 23, 'exdz'],
  ['milk', 'fresh', 'Milk', 'Lait en sachet', 'حليب الأكياس', 'L', 1, 25, 25, 25, 'exdz'],
  ['butter', 'fresh', 'Butter', 'Beurre', 'زبدة', 'kg', 0.25, 1600, 2120, 2400, 'superette'],
  ['cheese', 'fresh', 'Cheese', 'Fromage', 'جبن', 'kg', 0.25, 1000, 1500, 2000, 'superette'],
  ['yoghurt', 'fresh', 'Yoghurt', 'Yaourt', 'ياغورت', 'pc', 4, 23, 30, 35, 'superette'],
  ['bread', 'fresh', 'Bread', 'Pain', 'خبز', 'baguette', 1, 10, 15, 15, 'exdz'],
  ['potatoes', 'fresh', 'Potatoes', 'Pommes de terre', 'بطاطا', 'kg', 1, 90, 110, 140, 'ons'],
  ['onions', 'fresh', 'Onions', 'Oignons', 'بصل', 'kg', 1, 100, 120, 130, 'exdz'],
  ['tomatoes', 'fresh', 'Tomatoes', 'Tomates', 'طماطم', 'kg', 1, 100, 140, 180, 'exdz'],
  ['carrots', 'fresh', 'Carrots', 'Carottes', 'جزر', 'kg', 1, 150, 200, 200, 'ultra'],
  ['courgettes', 'fresh', 'Courgettes', 'Courgettes', 'قرعة', 'kg', 1, 160, 210, 220, 'maghreb'],
  ['peppers', 'fresh', 'Peppers', 'Poivrons', 'فلفل', 'kg', 0.5, 150, 150, 150, 'ultra'],
  ['turnips', 'fresh', 'Turnips', 'Navets', 'لفت', 'kg', 0.5, 180, 250, 250, 'ultra'],
  ['greenbeans', 'fresh', 'Green beans', 'Haricots verts', 'لوبيا خضراء', 'kg', 0.5, 250, 350, 350, 'ultra'],
  ['garlic', 'fresh', 'Garlic', 'Ail', 'ثوم', 'kg', 0.25, 800, 875, 900, 'dinarsquare'],
  ['salad', 'fresh', 'Lettuce', 'Laitue', 'سلاطة', 'kg', 0.5, 300, 300, 300, 'ultra'],
  ['oranges', 'fresh', 'Oranges', 'Oranges', 'برتقال', 'kg', 1, 180, 250, 300, 'est'],
  ['bananas', 'fresh', 'Bananas', 'Bananes', 'موز', 'kg', 1, 445, 445, 445, 'dinarsquare'],
  ['apples', 'fresh', 'Apples', 'Pommes', 'تفاح', 'kg', 1, 400, 600, 600, 'ultra'],

  ['soap', 'care', 'Soap', 'Savon', 'صابون', 'pc', 1, 80, 100, 200, 'shopex'],
  ['shampoo', 'care', 'Shampoo', 'Shampooing', 'شامبو', 'pc', 1, 280, 440, 850, 'cosmekarn'],
  ['toothpaste', 'care', 'Toothpaste', 'Dentifrice', 'معجون أسنان', 'pc', 1, 250, 600, 1400, 'orchidea'],
  ['pads', 'care', 'Sanitary pads', 'Serviettes hygiéniques', 'فوط صحية', 'pack', 1, 130, 200, 350, 'est'],
  ['nappies', 'care', 'Nappies', 'Couches bébé', 'حفاضات', 'pack', 1, 1000, 1150, 1500, 'superette'],
  ['wipes', 'care', 'Baby wipes', 'Lingettes bébé', 'مناديل مبللة', 'pack', 1, 250, 530, 900, 'shopex'],
  ['babyshampoo', 'care', 'Baby shampoo', 'Shampooing bébé', 'شامبو للأطفال', 'pc', 1, 400, 650, 1200, 'shopex'],
  ['deodorant', 'care', 'Deodorant', 'Déodorant', 'مزيل العرق', 'pc', 1, 220, 750, 900, 'shopex'],
  ['razors', 'care', 'Razors, pack of 10', 'Rasoirs, lot de 10', 'شفرات حلاقة، 10 قطع', 'pack', 1, 400, 400, 1000, 'superette'],
  ['conditioner', 'care', 'Conditioner', 'Après-shampooing', 'بلسم الشعر', 'pc', 1, 290, 600, 1550, 'est'],
  ['hairmask', 'care', 'Hair mask', 'Masque capillaire', 'قناع الشعر', 'pc', 1, 350, 1200, 3300, 'shopex'],
  ['facecream', 'care', 'Face cream', 'Crème visage', 'كريم الوجه', 'pc', 1, 600, 1500, 3400, 'shopex'],
  ['sunscreen', 'care', 'Sunscreen', 'Crème solaire', 'واقي الشمس', 'pc', 1, 2500, 3500, 4300, 'shopex'],
  ['lipstick', 'care', 'Lipstick', 'Rouge à lèvres', 'أحمر الشفاه', 'pc', 1, 400, 600, 1000, 'shopex'],
  ['mascara', 'care', 'Mascara', 'Mascara', 'ماسكارا', 'pc', 1, 600, 1000, 2500, 'shopex'],
  ['foundation', 'care', 'Foundation', 'Fond de teint', 'كريم الأساس', 'pc', 1, 1350, 2150, 3000, 'shopex'],
  ['shavingfoam', 'care', 'Shaving foam', 'Mousse à raser', 'رغوة الحلاقة', 'pc', 1, 450, 450, 1300, 'superette'],
  ['perfume', 'care', 'Perfume', 'Parfum', 'عطر', 'pc', 1, 1500, 2500, 6000, 'est'],

  ['powder', 'home', 'Washing powder', 'Lessive en poudre', 'مسحوق الغسيل', 'kg', 1, 200, 260, 400, 'est'],
  ['dishsoap', 'home', 'Dish soap', 'Liquide vaisselle', 'سائل الأواني', 'L', 1, 115, 250, 270, 'superette'],
  ['bleach', 'home', 'Bleach', 'Eau de Javel', 'جافيل', 'L', 1, 60, 80, 120, 'est'],
  ['toiletpaper', 'home', 'Toilet paper', 'Papier toilette', 'ورق المرحاض', 'roll', 4, 22, 35, 45, 'est'],
  ['binbags', 'home', 'Bin bags', 'Sacs poubelle', 'أكياس القمامة', 'pack', 1, 120, 150, 200, 'est']
].map(([id, group, en, fr, ar, unit, step, low, price, top, src]) => ({ id, group, name: { en, fr, ar }, unit, step, low, price, top, src }));

// Asking rents by month from EXDZ: usual price, low, high, for a two-room (F2) and three-room (F3) flat.
const RENTS = {
  Alger: { f2: [55000, 35000, 90000], f3: [75000, 50000, 130000] },
  Oran: { f2: [30000, 20000, 45000], f3: [40000, 25000, 60000] },
  Constantine: { f2: [22000, 15000, 30000], f3: [30000, 18000, 40000] },
  other: { f2: [20000, 12000, 30000], f3: [28000, 18000, 40000] }
};
const WILAYAS = 'Adrar|أدرار,Chlef|الشلف,Laghouat|الأغواط,Oum El Bouaghi|أم البواقي,Batna|باتنة,Béjaïa|بجاية,Biskra|بسكرة,Béchar|بشار,Blida|البليدة,Bouira|البويرة,Tamanrasset|تمنراست,Tébessa|تبسة,Tlemcen|تلمسان,Tiaret|تيارت,Tizi Ouzou|تيزي وزو,Alger|الجزائر,Djelfa|الجلفة,Jijel|جيجل,Sétif|سطيف,Saïda|سعيدة,Skikda|سكيكدة,Sidi Bel Abbès|سيدي بلعباس,Annaba|عنابة,Guelma|قالمة,Constantine|قسنطينة,Médéa|المدية,Mostaganem|مستغانم,M’Sila|المسيلة,Mascara|معسكر,Ouargla|ورقلة,Oran|وهران,El Bayadh|البيض,Illizi|إليزي,Bordj Bou Arréridj|برج بوعريريج,Boumerdès|بومرداس,El Tarf|الطارف,Tindouf|تندوف,Tissemsilt|تيسمسيلت,El Oued|الوادي,Khenchela|خنشلة,Souk Ahras|سوق أهراس,Tipaza|تيبازة,Mila|ميلة,Aïn Defla|عين الدفلى,Naâma|النعامة,Aïn Témouchent|عين تموشنت,Ghardaïa|غرداية,Relizane|غليزان,Timimoun|تيميمون,Bordj Badji Mokhtar|برج باجي مختار,Ouled Djellal|أولاد جلال,Béni Abbès|بني عباس,In Salah|عين صالح,In Guezzam|عين قزام,Touggourt|تقرت,Djanet|جانت,El M’Ghair|المغير,El Meniaa|المنيعة,Aflou|أفلو,Barika|بريكة,Ksar Chellala|قصر الشلالة,Messaad|مسعد,Aïn Oussera|عين وسارة,Bou Saâda|بوسعادة,El Abiodh Sidi Cheikh|الأبيض سيدي الشيخ,El Kantara|القنطرة,Bir El Ater|بئر العاتر,Ksar El Boukhari|قصر البخاري,El Aricha|العريشة'.split(',').map(x => x.split('|'));
