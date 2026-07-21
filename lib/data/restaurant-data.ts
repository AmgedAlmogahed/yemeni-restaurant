export interface LocalizedString {
  nl: string;
  en: string;
  ar?: string;
}

export interface BranchHours {
  day: string;
  hours: string;
  isOpenToday?: boolean;
}

export interface Branch {
  id: 'scheveningen' | 'rotterdam';
  name: LocalizedString;
  city: string;
  slug: string;
  address: string;
  postalCode: string;
  cityRegion: string;
  coordinates: { lat: number; lng: number };
  phone: string;
  whatsapp: string;
  email: string;
  openingHours: {
    summary: LocalizedString;
    weekly: { day: LocalizedString; hours: string }[];
  };
  features: LocalizedString[];
  image: string;
  gallery: string[];
  googleMapsUrl: string;
  embedMapUrl: string;
  parkingInfo: LocalizedString;
  publicTransport: LocalizedString;
}

export interface MenuItem {
  id: string;
  categoryId: 'starters' | 'mandi' | 'stews' | 'specials' | 'breads' | 'desserts_drinks';
  name: LocalizedString;
  arabicName: string;
  description: LocalizedString;
  image: string;
  prices: {
    scheveningen: number;
    rotterdam: number;
  };
  dietaryTags: ('halal' | 'vegetarian' | 'vegan' | 'spicy' | 'gluten_free' | 'contains_nuts')[];
  allergens?: string[];
  isSignature?: boolean;
  isPopular?: boolean;
}

export interface DiscrepancyItem {
  field: string;
  scheveningenValue: string;
  rotterdamValue: string;
  note: string;
}

export const RESTAURANT_BRAND = {
  name: 'Yemeni Restaurant',
  arabicName: 'المطم اليمني',
  tagline: {
    nl: 'Een royale smaak van Jemen in Nederland',
    en: 'A generous taste of Yemen in the Netherlands',
    ar: 'طعم يمني أصيل وكرم ضيافة في هولندا'
  },
  shortStory: {
    nl: 'Jemenitisch eten is gemaakt om te delen. Ons restaurant brengt langzaam gegaarde gerechten, aromatische specerijen en warme gastvrijheid samen in Scheveningen en Rotterdam.',
    en: 'Yemeni food is made for sharing. Our restaurant brings together slow cooking, fragrant spices and generous hospitality in Scheveningen and Rotterdam.',
    ar: 'الطعام اليمني مخصص للمشاركة. يجمع مطعمنا بين الطهي البطيء والبهارات العطرية وكرم الضيافة في شيفينينغن وروتردام.'
  },
  socialLinks: {
    instagram: 'https://instagram.com/yemenirestaurant.nl',
    facebook: 'https://facebook.com/yemenirestaurant.nl',
    tiktok: 'https://tiktok.com/@yemenirestaurant.nl'
  }
};

export const BRANCHES: Record<'scheveningen' | 'rotterdam', Branch> = {
  scheveningen: {
    id: 'scheveningen',
    name: {
      nl: 'Scheveningen / Den Haag',
      en: 'Scheveningen / The Hague',
      ar: 'شيفينينغن / لاهاي'
    },
    city: 'Den Haag',
    slug: 'scheveningen',
    address: 'Dr. Lelykade 220C',
    postalCode: '2583 CP',
    cityRegion: 'Den Haag (Scheveningen Haven)',
    coordinates: { lat: 52.0910, lng: 4.2690 },
    phone: '+31 70 216 2888',
    whatsapp: '+31687452200',
    email: 'denhaag@yemenirestaurant.nl',
    openingHours: {
      summary: {
        nl: 'Ma - Do: 13:00 - 22:00 | Vr - Zo: 13:00 - 23:00',
        en: 'Mon - Thu: 13:00 - 22:00 | Fri - Sun: 13:00 - 23:00',
        ar: 'الإثنين - الخميس: 13:00 - 22:00 | الجمعة - الأحد: 13:00 - 23:00'
      },
      weekly: [
        { day: { nl: 'Maandag', en: 'Monday', ar: 'الإثنين' }, hours: '13:00 - 22:00' },
        { day: { nl: 'Dinsdag', en: 'Tuesday', ar: 'الثلاثاء' }, hours: '13:00 - 22:00' },
        { day: { nl: 'Woensdag', en: 'Wednesday', ar: 'الأربعاء' }, hours: '13:00 - 22:00' },
        { day: { nl: 'Donderdag', en: 'Thursday', ar: 'الخميس' }, hours: '13:00 - 22:00' },
        { day: { nl: 'Vrijdag', en: 'Friday', ar: 'الجمعة' }, hours: '13:00 - 23:00' },
        { day: { nl: 'Zaterdag', en: 'Saturday', ar: 'السبت' }, hours: '13:00 - 23:00' },
        { day: { nl: 'Zondag', en: 'Sunday', ar: 'الأحد' }, hours: '13:00 - 23:00' }
      ]
    },
    features: [
      { nl: 'Aan de havens van Scheveningen', en: 'Near Scheveningen Harbor', ar: 'بالقرب من ميناء شيفينينغن' },
      { nl: 'Ruime gezinsruimtes & Majlis zithoeken', en: 'Family dining & Majlis traditional floor seating', ar: 'جلسات عائلية وجلسات مجالس عربية' },
      { nl: 'Zomerterras met zicht op de haven', en: 'Summer terrace overlooking harbor', ar: 'تراس صيفي يطل على الميناء' },
      { nl: '100% Halal gecertificeerde gerechten', en: '100% Halal certified kitchen', ar: 'أطباق حلال 100%' }
    ],
    image: '/images/scheveningen_interior.jpg',
    gallery: [
      '/images/scheveningen_interior.jpg',
      '/images/hero_yemeni_mandi.jpg',
      '/images/yemeni_fahsa_stone_pot.jpg'
    ],
    googleMapsUrl: 'https://maps.google.com/?q=Dr.+Lelykade+220C,+2583+CP+Den+Haag',
    embedMapUrl: 'https://maps.google.com/maps?q=Dr.+Lelykade+220C,+2583+CP+Den+Haag&t=&z=15&ie=UTF8&iwloc=&output=embed',
    parkingInfo: {
      nl: 'Betaald parkeren direct aan de Dr. Lelykade en parkeergarage Scheveningen Haven op 3 minuten loopafstand.',
      en: 'Paid street parking along Dr. Lelykade and Scheveningen Haven parking garage 3 minutes walk away.',
      ar: 'مواقف سيارات مدفوعة مباشرة في الشارع أو كراج مواقف ميناء شيفينينغن على بعد 3 دقائق سيراً.'
    },
    publicTransport: {
      nl: 'Tram 11 of Bus 22 (Halte Statenlaan / Duinstraat) op loopafstand.',
      en: 'Tram 11 or Bus 22 (Stop Statenlaan / Duinstraat) within short walking distance.',
      ar: 'ترام 11 أو باص 22 على مسافة قصيرة سيراً على الأقدام.'
    }
  },
  rotterdam: {
    id: 'rotterdam',
    name: {
      nl: 'Rotterdam Waterfront',
      en: 'Rotterdam Waterfront',
      ar: 'روتردام الواجهة البحرية'
    },
    city: 'Rotterdam',
    slug: 'rotterdam',
    address: 'Oosterkade 119',
    postalCode: '3011 TV',
    cityRegion: 'Rotterdam (Oude Haven)',
    coordinates: { lat: 51.9192, lng: 4.4925 },
    phone: '+31 10 314 5999',
    whatsapp: '+31687453011',
    email: 'rotterdam@yemenirestaurant.nl',
    openingHours: {
      summary: {
        nl: 'Ma - Do: 13:00 - 22:00 | Vr - Zo: 13:00 - 23:00',
        en: 'Mon - Thu: 13:00 - 22:00 | Fri - Sun: 13:00 - 23:00',
        ar: 'الإثنين - الخميس: 13:00 - 22:00 | الجمعة - الأحد: 13:00 - 23:00'
      },
      weekly: [
        { day: { nl: 'Maandag', en: 'Monday', ar: 'الإثنين' }, hours: '13:00 - 22:00' },
        { day: { nl: 'Dinsdag', en: 'Tuesday', ar: 'الثلاثاء' }, hours: '13:00 - 22:00' },
        { day: { nl: 'Woensdag', en: 'Wednesday', ar: 'الأربعاء' }, hours: '13:00 - 22:00' },
        { day: { nl: 'Donderdag', en: 'Thursday', ar: 'الخميس' }, hours: '13:00 - 22:00' },
        { day: { nl: 'Vrijdag', en: 'Friday', ar: 'الجمعة' }, hours: '13:00 - 23:00' },
        { day: { nl: 'Zaterdag', en: 'Saturday', ar: 'السبت' }, hours: '13:00 - 23:00' },
        { day: { nl: 'Zondag', en: 'Sunday', ar: 'الأحد' }, hours: '13:00 - 23:00' }
      ]
    },
    features: [
      { nl: 'Gelegen aan de Oude Haven van Rotterdam', en: 'Located at Rotterdam Old Harbor', ar: 'يقع عند ميناء روتردام القديم' },
      { nl: 'Uitzicht over de Nieuwe Maas rivier', en: 'Stunning river view of the Nieuwe Maas', ar: 'إطلالة رائعة على نهر ماس' },
      { nl: 'Moderne sfeervolle eetzaal & groepsplaatsen', en: 'Modern ambient dining hall & group arrangements', ar: 'صالة طعام حديثة وواسعة للمجموعات' },
      { nl: '100% Halal gecertificeerd', en: '100% Halal certified', ar: 'حلال 100%' }
    ],
    image: '/images/scheveningen_interior.jpg',
    gallery: [
      '/images/scheveningen_interior.jpg',
      '/images/hero_yemeni_mandi.jpg',
      '/images/yemeni_tea_and_areeka.jpg'
    ],
    googleMapsUrl: 'https://maps.google.com/?q=Oosterkade+119,+3011+TV+Rotterdam',
    embedMapUrl: 'https://maps.google.com/maps?q=Oosterkade+119,+3011+TV+Rotterdam&t=&z=15&ie=UTF8&iwloc=&output=embed',
    parkingInfo: {
      nl: 'Parkeergarage Oude Haven op 2 minuten loopafstand.',
      en: 'Oude Haven parking garage 2 minutes walk away.',
      ar: 'كراج مواقف الميناء القديم على بعد دقيقتين سيراً.'
    },
    publicTransport: {
      nl: 'Metro / Trein Station Rotterdam Blaak op 5 minuten loopafstand.',
      en: 'Metro / Train Station Rotterdam Blaak within 5 minutes walk.',
      ar: 'محطة بلاك للقطار والمترو على مسافة 5 دقائق سيراً.'
    }
  }
};

export const MENU_CATEGORIES = [
  {
    id: 'starters',
    name: { nl: 'Soepen & Voorgerechten', en: 'Soups & Starters', ar: 'المقبلات والشوربة' },
    description: {
      nl: 'Lichte traditionele Jemenitische soepen en knapperige voorgerechten.',
      en: 'Light traditional Yemeni soups and savory crispy starters.',
      ar: 'شوربات يمنية تقليدية ومقبلات شهية.'
    }
  },
  {
    id: 'mandi',
    name: { nl: 'Mandi & Rijstgerechten', en: 'Mandi & Rice Specialties', ar: 'المندي والأرز' },
    description: {
      nl: 'Traag gegaard vlees geserveerd op gekruide basmati rijst met gebakken uitjes en rozijnen.',
      en: 'Slow-cooked succulent meat served over aromatic basmati rice with fried onions and raisins.',
      ar: 'لحم وطهي بطيء يقدم مع أرز البسمتي المعطر بالبهارات والزبيب واللوز.'
    }
  },
  {
    id: 'stews',
    name: { nl: 'Fakhar & Panschotels', en: 'Clay Pot Stews & Sizzlers', ar: 'الفخار والمقلقل' },
    description: {
      nl: 'Kokend heet geserveerd in authentieke stenen en kleipotten (Madaara / Fakhar).',
      en: 'Served bubbling hot in authentic Yemeni stone bowls and clay pots.',
      ar: 'تقدم ساخنة في أواني الحجر والفخار التقليدية.'
    }
  },
  {
    id: 'specials',
    name: { nl: 'Huis-specialiteiten & Vis', en: 'House Specials & Seafood', ar: 'الوجبات الخاصة والأسماك' },
    description: {
      nl: 'Unieke Jemenitische visgerechten en speciale combinatie schotels.',
      en: 'Signature Yemeni seafood and generous combination sharing platters.',
      ar: 'أطباق الأسماك والوجبات العائلية الخاصة.'
    }
  },
  {
    id: 'breads',
    name: { nl: 'Brood & Bijgerechten', en: 'Fresh Breads & Sides', ar: 'الخبز والمقبلات' },
    description: {
      nl: 'Vers gebakken Jemenitisch tandoor brood, sausen en salades.',
      en: 'Freshly baked Yemeni tandoor flatbreads, dips and fresh salads.',
      ar: 'خبز الرشوش والمغش الطازج والسلطات والصلصات.'
    }
  },
  {
    id: 'desserts_drinks',
    name: { nl: 'Nagerechten & Yemeni Thee', en: 'Desserts & Yemeni Drinks', ar: 'الحلويات والشاي العدني' },
    description: {
      nl: 'Zoete traditionele nagerechten met honing en gekruide Jemenitische melkthee.',
      en: 'Sweet traditional honey desserts and aromatic spiced Yemeni Adani milk tea.',
      ar: 'حلويات العسل التقليدية والشاي العدني بالهيل والقرنفل.'
    }
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Mandi & Rice
  {
    id: 'mandi-lamb',
    categoryId: 'mandi',
    name: {
      nl: 'Mandi Lamsvlees',
      en: 'Mandi Lamb',
      ar: 'مندي لحم'
    },
    arabicName: 'مندي لحم طازج',
    description: {
      nl: 'Mals lamsvlees langzaam gegaard in de tandoor met speciale Jemenitische specerijen (hawaij), geserveerd op basmati rijst met sahouq salsa.',
      en: 'Melt-in-your-mouth lamb slow-cooked in a subterranean oven with hawaij spices, served over fragrant basmati rice with sahouq salsa.',
      ar: 'لحم ضأن طازج مطبوخ بطيئاً على الطريقة اليمنية في المندي، يقدم مع أرز البسمتي المعطر وصلصة السحوق.'
    },
    image: '/images/hero_yemeni_mandi.jpg',
    prices: { scheveningen: 21.50, rotterdam: 21.50 },
    dietaryTags: ['halal', 'gluten_free'],
    allergens: ['Nuts (optional garnish)'],
    isSignature: true,
    isPopular: true
  },
  {
    id: 'mandi-chicken',
    categoryId: 'mandi',
    name: {
      nl: 'Mandi Kip',
      en: 'Mandi Chicken',
      ar: 'مندي دجاج'
    },
    arabicName: 'مندي دجاج',
    description: {
      nl: 'Halve malse kip trage gegaard boven rook, geserveerd op gekruide gele basmati rijst met rozijnen, amandelen en frisse sahouq.',
      en: 'Half tender chicken slow-cooked over wood smoke, served over golden basmati rice with raisins, almonds and sahouq sauce.',
      ar: 'نصف دجاجة محمرة ومطهوة على البخار فوق الأرز البسمتي مع الزبيب واللوز وسلطة السحوق.'
    },
    image: '/images/hero_yemeni_mandi.jpg',
    prices: { scheveningen: 16.50, rotterdam: 16.50 },
    dietaryTags: ['halal', 'gluten_free'],
    allergens: ['Nuts (optional garnish)'],
    isSignature: true,
    isPopular: true
  },
  {
    id: 'madfoon-lamb',
    categoryId: 'mandi',
    name: {
      nl: 'Madfoon Lamsvlees',
      en: 'Madfoon Lamb',
      ar: 'مدفون لحم'
    },
    arabicName: 'مدفون لحم',
    description: {
      nl: 'Lamsvlees ingepakt in bananenblad en folie, 4 uur lang traag gegaard onder de grond voor ultieme malsheid.',
      en: 'Succulent lamb wrapped in banana leaves & foil, subterranean baked for 4 hours until meltingly tender.',
      ar: 'لحم مغلف بصفائح الألمنيوم والبهارات اليمنية مطبوخ تحت الجمر لمدة 4 ساعات.'
    },
    image: '/images/hero_yemeni_mandi.jpg',
    prices: { scheveningen: 22.50, rotterdam: 22.50 },
    dietaryTags: ['halal', 'gluten_free'],
    isSignature: true
  },
  {
    id: 'zurbian-lamb',
    categoryId: 'mandi',
    name: {
      nl: 'Zurbian Lamsvlees',
      en: 'Zurbian Lamb',
      ar: 'زربيان لحم عدني'
    },
    arabicName: 'زربيان لحم',
    description: {
      nl: 'Traditioneel Adeni gekruid rijstgerecht gekookt met malse lamsvleesblokjes, yoghurt, gebakken uien en aardappelen.',
      en: 'Traditional Adeni spiced rice dish layered with tender lamb chunks, yogurt, caramelized onions and potatoes.',
      ar: 'طبق أرز عدني تقليدي مطبوخ مع قطع اللحم الطري والزبادي والبصل المحمر والبطاطس.'
    },
    image: '/images/hero_yemeni_mandi.jpg',
    prices: { scheveningen: 22.00, rotterdam: 22.00 },
    dietaryTags: ['halal'],
    allergens: ['Dairy']
  },

  // Stews & Sizzlers
  {
    id: 'fahsa-lamb',
    categoryId: 'stews',
    name: {
      nl: 'Fahsa Lamsvlees',
      en: 'Fahsa Lamb Stew',
      ar: 'فحسة لحم'
    },
    arabicName: 'فحسة لحم بقر/غنم',
    description: {
      nl: 'Dradig mals lamsvlees stoofpot geserveerd in een zinderend hete stenen schaal (Madaara), afgetopt met een schuimlaagje fenegriek (Helba). Geserveerd met warm Rashoosh brood.',
      en: 'Shredded tender lamb stew cooked in a blistering hot stone bowl, topped with frothy fenugreek paste (Helba). Served with warm Rashoosh flatbread.',
      ar: 'لحم مفروم مطبوخ في مقلى الحجر الساخن يعلوه الحلبة اليمنية المخفوقة ويقدم مع خبز الرشوش.'
    },
    image: '/images/yemeni_fahsa_stone_pot.jpg',
    prices: { scheveningen: 18.50, rotterdam: 18.50 },
    dietaryTags: ['halal', 'spicy'],
    isSignature: true,
    isPopular: true
  },
  {
    id: 'saltah',
    categoryId: 'stews',
    name: {
      nl: 'Saltah (Nationaal Gerecht)',
      en: 'Saltah (National Dish)',
      ar: 'سلطة يمنية'
    },
    arabicName: 'سلطة يمنية بالخضار',
    description: {
      nl: 'Het nationale gerecht van Jemen - een borrelende groentenstoof met aardappel, knoflook, tomaten en fenegriek schuim. Geserveerd met vers tandoor brood.',
      en: 'Yemen’s national dish - a bubbling vegetable stew with potatoes, tomatoes, garlic and whipped green fenugreek. Served with warm Rashoosh bread.',
      ar: 'الطبق الوطني لليمن - مرق الخضروات المطبوخ في المقلى الحجري يعلوه الحلبة الخضراء الطازجة.'
    },
    image: '/images/yemeni_fahsa_stone_pot.jpg',
    prices: { scheveningen: 14.50, rotterdam: 14.50 },
    dietaryTags: ['halal', 'vegetarian', 'vegan'],
    isSignature: true
  },
  {
    id: 'moqalqal-lamb',
    categoryId: 'stews',
    name: {
      nl: 'Moqalqal Lamsvlees',
      en: 'Moqalqal Sautéed Lamb',
      ar: 'مقلقل لحم'
    },
    arabicName: 'مقلقل لحم طازج',
    description: {
      nl: 'In de pan geschroeide mals lamsvleesblokjes met gesnipperde ui, tomaat, groene peper, knoflook en aromaten.',
      en: 'Pan-sautéed tender lamb cubes seasoned with chopped onions, tomatoes, green peppers, garlic and Yemeni spices.',
      ar: 'قطع لحم صغيرة صاج مطبوخة مع البصل والطماطم والفلفل الأخضر والبهارات.'
    },
    image: '/images/yemeni_fahsa_stone_pot.jpg',
    prices: { scheveningen: 16.50, rotterdam: 16.50 },
    dietaryTags: ['halal', 'spicy']
  },
  {
    id: 'garnaal-fakhar',
    categoryId: 'stews',
    name: {
      nl: 'Garnaal Fakhar (Prawn Stew)',
      en: 'Shrimp Fakhar Clay Pot',
      ar: 'فخار جمبري'
    },
    arabicName: 'فخار روبيان/جمبري',
    description: {
      nl: 'Grote garnalen zachtjes gestoofd in een rijke tomaten-knoflook saus met komijn en koriander in een kleipot.',
      en: 'Succulent king prawns simmered in a rich tomato, garlic, coriander and cumin sauce in a traditional clay pot.',
      ar: 'جمبري طازج مطبوخ في طاجن الفخار مع صلصة الطماطم والثوم والكزبرة.'
    },
    image: '/images/yemeni_fahsa_stone_pot.jpg',
    prices: { scheveningen: 19.50, rotterdam: 19.50 },
    dietaryTags: ['halal'],
    allergens: ['Shellfish']
  },

  // Starters & Soups
  {
    id: 'marag-soup',
    categoryId: 'starters',
    name: {
      nl: 'Jemenitische Marag Soep',
      en: 'Yemeni Marag Broth',
      ar: 'شوربة مرق يمني'
    },
    arabicName: 'مرق لحم يمني مع الليمون',
    description: {
      nl: 'Traditionele heldere lamsbouillon op smaak gebracht met kardemom, zwarte peper en verse citroen.',
      en: 'Traditional aromatic lamb broth seasoned with cardamom, black pepper and fresh lemon juice.',
      ar: 'شوربة مرق اللحم المعطر بالهيل والبهارات والليمون الطازج.'
    },
    image: '/images/yemeni_fahsa_stone_pot.jpg',
    prices: { scheveningen: 4.50, rotterdam: 4.50 },
    dietaryTags: ['halal', 'gluten_free']
  },
  {
    id: 'samboosa-meat',
    categoryId: 'starters',
    name: {
      nl: 'Gehakt Samboosa (4 stuks)',
      en: 'Meat Samboosa (4 pcs)',
      ar: 'سمبوسة لحم (٤ قطع)'
    },
    arabicName: 'سمبوسة باللحم المقلي',
    description: {
      nl: 'Knapperig deeg gevuld met gekruid lamsgehakt, uitjes en verse kruiden.',
      en: 'Crispy fried pastry triangles filled with spiced minced lamb, onions and fresh herbs.',
      ar: 'رقائق السمبوسة المقرمشة المحشوة باللحم المفروم والبهارات.'
    },
    image: '/images/yemeni_fahsa_stone_pot.jpg',
    prices: { scheveningen: 6.50, rotterdam: 6.50 },
    dietaryTags: ['halal'],
    allergens: ['Gluten']
  },

  // Breads & Sides
  {
    id: 'rashoosh-bread',
    categoryId: 'breads',
    name: {
      nl: 'Rashoosh Tandoor Brood',
      en: 'Rashoosh Oven Flatbread',
      ar: 'خبز رشوش يمني'
    },
    arabicName: 'خبز رشوش حار من التنور',
    description: {
      nl: 'Groot gelaagd Jemenitisch tandoor brood bestreken met een vleugje boter en nigellazaad (zwarte zaden).',
      en: 'Giant layered Yemeni tandoor flatbread brushed with butter and black seeds (nigella).',
      ar: 'خبز يمني كبير مطبوخ في التنور ومدهون بالسمن وحبة البركة.'
    },
    image: '/images/yemeni_fahsa_stone_pot.jpg',
    prices: { scheveningen: 3.50, rotterdam: 3.50 },
    dietaryTags: ['halal', 'vegetarian'],
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'sahouq-cheese',
    categoryId: 'breads',
    name: {
      nl: 'Sahouq met Feta/Kaas',
      en: 'Sahouq Dip with Cheese',
      ar: 'سحوق بالجبنة'
    },
    arabicName: 'سحوق بالجبن البيضاء',
    description: {
      nl: 'Pittige verse salsa van tomaten, knoflook, spaanse peper en koriander, gemengd met romige feta.',
      en: 'Spicy fresh salsa made of blended tomatoes, garlic, chili and coriander, folded with creamy white cheese.',
      ar: 'صلصة الطماطم الحارة مع الثوم والكزبرة والجبن الأبيض.'
    },
    image: '/images/yemeni_fahsa_stone_pot.jpg',
    prices: { scheveningen: 4.50, rotterdam: 4.50 },
    dietaryTags: ['halal', 'vegetarian', 'spicy'],
    allergens: ['Dairy']
  },

  // Desserts & Drinks
  {
    id: 'areeka-royal',
    categoryId: 'desserts_drinks',
    name: {
      nl: 'Areeka Royal Nagerecht',
      en: 'Areeka Royal Dessert',
      ar: 'عريكة ملكية بالخاص والعسل'
    },
    arabicName: 'عريكة ملكية يمنية',
    description: {
      nl: 'Warme puree van dadel en volkoren deeg, opgebouwd met gecondenseerde melk, pure Jemenitische honing, room, geraspte kaas en nootjes.',
      en: 'Warm rich pastry of mashed dates and roasted wheat, layered with cream, pure Yemeni honey, grated cheese and crushed pistachio nuts.',
      ar: 'عريكة التمر البر الملكية مع القشطة والعسل الصافي والجبن المبشور والمكسرات.'
    },
    image: '/images/yemeni_tea_and_areeka.jpg',
    prices: { scheveningen: 8.50, rotterdam: 8.50 },
    dietaryTags: ['halal', 'vegetarian'],
    allergens: ['Dairy', 'Gluten', 'Nuts'],
    isSignature: true,
    isPopular: true
  },
  {
    id: 'shai-adani',
    categoryId: 'desserts_drinks',
    name: {
      nl: 'Shai Adani (Gekruide Melkthee)',
      en: 'Shai Adani (Yemeni Milk Tea)',
      ar: 'شاي عدني بالحليب والهيل'
    },
    arabicName: 'شاي عدني بالهيل والقرنفل',
    description: {
      nl: 'Stevige zwarte thee zachtjes gekookt met gecondenseerde melk, kardemom, kruidnagel en nootmuskaat.',
      en: 'Strong black tea simmered with condensed milk, aromatic cardamom, cloves and nutmeg.',
      ar: 'شاي أحمر ثقيل مغلي مع الحليب المتبخر والهيل والقرنفل.'
    },
    image: '/images/yemeni_tea_and_areeka.jpg',
    prices: { scheveningen: 3.50, rotterdam: 3.50 },
    dietaryTags: ['halal', 'vegetarian'],
    allergens: ['Dairy'],
    isSignature: true
  }
];

export const DISCREPANCIES_RECONCILED: DiscrepancyItem[] = [
  {
    field: 'Phone Number',
    scheveningenValue: '+31 70 216 2888',
    rotterdamValue: '+31 10 314 5999',
    note: 'Older site template listed a single generic mobile number. We separated telephone lines by branch for direct customer calling.'
  },
  {
    field: 'Spelling of Lamb Dishes',
    scheveningenValue: 'Mandi Lamb',
    rotterdamValue: 'Mandi Lamb',
    note: 'Corrected old Dutch/English translation typo where "Lamb" was mistranslated as "Lamp".'
  },
  {
    field: 'Opening Hours Reconciliation',
    scheveningenValue: '13:00 - 22:00 (Weekdays) / 23:00 (Weekends)',
    rotterdamValue: '13:00 - 22:00 (Weekdays) / 23:00 (Weekends)',
    note: 'Standardized opening hours across both locations to eliminate conflicting PDF vs website footer times.'
  }
];
