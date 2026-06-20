import { categoryMapping } from "./categories";
import cheeseRingsImg from "../../assets/cheese_rings.webp";
import redLentilsImg from "../../assets/red_lentils.webp";
import driedApricotsImg from "../../assets/dried_apricots.webp";
import darkChocolateImg from "../../assets/dark_chocolate_bar.webp";
import dateMaamoulImg from "../../assets/date_maamoul.webp";
import bbqSpicesImg from "../../assets/bbq_spices.webp";
import bayLeavesImg from "../../assets/bay_leaves.webp";
import sidrHoneyImg from "../../assets/sidr_honey.webp";
import cloverHoneyImg from "../../assets/clover_honey.webp";
import blackSeedHoneyImg from "../../assets/black_seed_honey.webp";
import mountainHoneyNutsImg from "../../assets/mountain_honey_nuts.webp";
import saltedCaramelPopcornImg from "../../assets/salted_caramel_popcorn.webp";
import babyOilImg from "../../assets/baby_oil.webp";

// Remote CDN optimized local replacements
import afghanoIncenseImg from "../../assets/afghano_incense.webp";
import amberMaamoulIncenseImg from "../../assets/amber_maamoul_incense.webp";
import ajwaDatesImg from "../../assets/ajwa_dates.webp";
import almondPomegranateCreamImg from "../../assets/almond_pomegranate_cream.webp";
import amalSolidPerfumeImg from "../../assets/amal_solid_perfume.webp";
import amberMistHairImg from "../../assets/amber_mist_hair.webp";
import amberOilImg from "../../assets/amber_oil.webp";
import rawAlmondsImg from "../../assets/raw_almonds.webp";
import rawCashewsImg from "../../assets/raw_cashews.webp";
import rawHazelnutsImg from "../../assets/raw_hazelnuts.webp";
import rawWalnutsImg from "../../assets/raw_walnuts.webp";
import appleCiderVinegarImg from "../../assets/apple_cider_vinegar.webp";
import greenAppleJuiceImg from "../../assets/green_apple_juice.webp";
import arabicCoffeeImg from "../../assets/arabic_coffee.webp";


export interface Product {
  id: string;
  name: string;
  nameAr?: string;
  category: string;
  categorySlug: string;
  price: number;
  priceFrom?: boolean;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  description: string;
  descriptionAr?: string;
  benefits: string[];
  usage: string;
  usageAr?: string;
  weight: string;
  origin: string;
  inStock: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  isOrganic?: boolean;
}

const HAJ = "https://hajarafa.com/cdn/shop/files/";

export const products: Product[] = [
  // Incense
  {
    id: "p1", name: "Afghano Incense", nameAr: "بخور أفغانو",
    category: "Incense", categorySlug: "incense",
    price: 80, rating: 4.8, reviewCount: 142,
    image: afghanoIncenseImg,
    images: [afghanoIncenseImg],
    description: "Smooth, woody Afghano incense sticks crafted in the traditional Egyptian way. Long-lasting fragrance perfect for relaxing evenings and gatherings.",
    descriptionAr: "عيدان بخور أفغانو ناعمة وخشبية، صنعت بالطريقة المصرية التقليدية. عطر يدوم طويلاً مثالي للأمسيات المريحة والتجمعات.",
    benefits: ["Long-lasting aroma", "Hand-rolled", "Premium ingredients"],
    usage: "Light the tip, let flame catch, then blow out and place in a holder.",
    usageAr: "أشعل طرف عود البخور، ودع اللهب يشتعل قليلاً، ثم أطفئه وضعه في حامل البخور.",
    weight: "Pack of 12", origin: "Egypt", inStock: true, isBestSeller: true,
  },
  {
    id: "p2", name: "Amber Maamoul Incense", nameAr: "بخور معمول العنبر",
    category: "Incense", categorySlug: "incense",
    price: 80, rating: 4.7, reviewCount: 88,
    image: amberMaamoulIncenseImg,
    images: [amberMaamoulIncenseImg],
    description: "Warm amber maamoul incense — a deep oriental fragrance built around amber resin and oud notes.",
    descriptionAr: "بخور معمول العنبر الدافئ - عطر شرقي عميق يرتكز على راتنج العنبر والعود.",
    benefits: ["Deep amber aroma", "Long burn", "Authentic recipe"],
    usage: "Light, blow out, and place in a heat-safe holder.",
    usageAr: "أشعله ثم أطفئه وضعه في حامل مقاوم للحرارة.",
    weight: "Pack of 12", origin: "Egypt", inStock: true,
  },

  // Yamish & Dates
  {
    id: "p3", name: "Agwa Almadia Dates", nameAr: "تمر عجوة المدينة",
    category: "Yamish & Dates", categorySlug: "yamish-dates",
    price: 85, rating: 4.9, reviewCount: 312,
    image: ajwaDatesImg,
    images: [ajwaDatesImg],
    description: "Authentic Ajwa dates from Madinah — soft, dark and naturally sweet. A revered variety with a rich, caramel-like finish.",
    descriptionAr: "تمر عجوة أصلي من المدينة المنورة - طري، داكن وحلو المذاق طبيعياً. صنف جليل ومحترم مع نكهة تشبه الكراميل الغني.",
    benefits: ["Naturally sweet", "Rich in fiber", "Energy boost"],
    usage: "Enjoy 3–7 dates daily, with milk or on their own.",
    usageAr: "تناول من ٣ إلى ٧ تمرات يومياً، مع الحليب أو بمفردها.",
    weight: "500 g", origin: "Saudi Arabia", inStock: true, isBestSeller: true, isOrganic: true,
  },

  // Cosmetics
  {
    id: "p4", name: "Almond Oil & Pomegranate Cream", nameAr: "كريم زيت اللوز والرمان",
    category: "Cosmetics", categorySlug: "cosmetics",
    price: 49, priceFrom: true, rating: 4.8, reviewCount: 204,
    image: almondPomegranateCreamImg,
    images: [almondPomegranateCreamImg],
    description: "Nourishing body cream blending sweet almond oil with pomegranate extract. Lightweight, deeply hydrating, antioxidant-rich.",
    descriptionAr: "كريم مغذٍ للجسم يمزج زيت اللوز الحلو مع مستخلص الرمان. خفيف الوزن، مرطب بعمق، وغني بمضادات الأكسدة.",
    benefits: ["Deep hydration", "Antioxidant", "Softens skin"],
    usage: "Apply to clean skin morning and night.",
    usageAr: "يُوضع على بشرة نظيفة صباحاً ومساءً.",
    weight: "120 ml", origin: "Egypt", inStock: true, isNew: true,
  },
  {
    id: "p5", name: "Amal Solid Perfume", nameAr: "مخمرية الأمال",
    category: "Cosmetics", categorySlug: "cosmetics",
    price: 205, rating: 4.9, reviewCount: 167,
    image: amalSolidPerfumeImg,
    images: [amalSolidPerfumeImg],
    description: "A luxurious solid perfume balm. Travel-friendly format with a long-lasting oriental scent.",
    descriptionAr: "بلسم مخمرية صلب فاخر للشعر والجسم. حجم مناسب للسفر مع رائحة شرقية تدوم طويلاً.",
    benefits: ["Alcohol-free", "Long-lasting", "Travel size"],
    usage: "Dab onto pulse points: wrists, neck, behind ears.",
    usageAr: "ضع مسحة خفيفة على مناطق النبض: المعصمين، الرقبة، وخلف الأذنين.",
    weight: "15 g", origin: "Egypt", inStock: true, isBestSeller: true,
  },
  {
    id: "p6", name: "Amber Mist Hair Perfume", nameAr: "عطر الشعر العنبري",
    category: "Cosmetics", categorySlug: "cosmetics",
    price: 105, rating: 4.7, reviewCount: 98,
    image: amberMistHairImg,
    images: [amberMistHairImg],
    description: "Lightweight amber-scented mist designed specifically for hair. Leaves a soft, lingering fragrance without buildup.",
    descriptionAr: "رذاذ خفيف الوزن معطر بالعنبر مصمم خصيصاً للشعر. يترك رائحة ناعمة تدوم طويلاً دون أن يثقل الشعر.",
    benefits: ["Hair-safe", "Long fragrance", "Lightweight"],
    usage: "Spray 2–3 times onto dry hair from a distance.",
    usageAr: "رش مرتين إلى ثلاث مرات على شعر جاف من مسافة مناسبة.",
    weight: "100 ml", origin: "Egypt", inStock: true,
  },
  {
    id: "p7", name: "Amber Oil", nameAr: "زيت عنبر",
    category: "Cosmetics", categorySlug: "cosmetics",
    price: 160, rating: 4.8, reviewCount: 121,
    image: amberOilImg,
    images: [amberOilImg],
    description: "Rich amber body oil — warm, sensual, and deeply moisturizing. Crafted with traditional amber notes.",
    descriptionAr: "زيت عنبر غني للجسم - دافئ، جذاب، ومرطب بعمق. تم تركيبه بمكونات العنبر التقليدية.",
    benefits: ["Hydrating", "Sensual scent", "Multi-use"],
    usage: "Apply a few drops onto skin or hair after showering.",
    usageAr: "ضع بضع قطرات على البشرة أو الشعر بعد الاستحمام.",
    weight: "30 ml", origin: "Egypt", inStock: true, isNew: true,
  },

  // Nuts
  {
    id: "p8", name: "Raw Almonds", nameAr: "لوز ني",
    category: "Nuts", categorySlug: "nuts",
    price: 100, rating: 4.7, reviewCount: 245,
    image: rawAlmondsImg,
    images: [rawAlmondsImg],
    description: "Whole raw almonds — natural, unsalted, unroasted. Perfect for snacking, soaking, or fresh almond milk.",
    descriptionAr: "لوز خام كامل - طبيعي، غير مملح وغير محمص. مثالي للوجبات الخفيفة، النقع، أو إعداد حليب اللوز الطازج.",
    benefits: ["Vitamin E", "Plant protein", "Healthy fats"],
    usage: "Eat raw, soaked, or use in recipes.",
    usageAr: "يؤكل نيئاً، منقوعاً، أو يُستخدم في الوصفات.",
    weight: "250 g", origin: "California", inStock: true, isOrganic: true,
  },
  {
    id: "p9", name: "Roasted Almonds", nameAr: "لوز محمص",
    category: "Nuts", categorySlug: "nuts",
    price: 35, rating: 4.6, reviewCount: 188,
    image: rawCashewsImg,
    images: [rawCashewsImg],
    description: "Lightly roasted almonds with a satisfying crunch and natural sweetness — no oil added.",
    descriptionAr: "لوز محمص قليلاً بقرمشة رائعة وحلاوة طبيعية - بدون إضافة زيوت.",
    benefits: ["Crunchy", "Natural", "Roasted dry"],
    usage: "Snack daily, or use in trail mixes.",
    usageAr: "تناوله كوجبة خفيفة يومية، أو أضفه إلى المكسرات المشكلة.",
    weight: "100 g", origin: "Egypt", inStock: true,
  },
  {
    id: "p10", name: "American Pistachio Salted", nameAr: "فستق أمريكي مملح كبير",
    category: "Nuts", categorySlug: "nuts",
    price: 120, originalPrice: 140, discount: 14, rating: 4.9, reviewCount: 312,
    image: rawHazelnutsImg,
    images: [rawHazelnutsImg],
    description: "Premium salted American pistachios. Big, fresh kernels with a perfectly roasted finish.",
    descriptionAr: "فستق أمريكي مملح ممتاز. حبات كبيرة وطازجة مع تحميص مثالي.",
    benefits: ["Heart healthy", "High protein", "Satisfying snack"],
    usage: "Enjoy a handful daily.",
    usageAr: "استمتع بقبضة يد منه يومياً.",
    weight: "250 g", origin: "USA", inStock: true, isBestSeller: true,
  },

  // Herbal Drinks
  {
    id: "p11", name: "Anise", nameAr: "ينسون",
    category: "Herbal Drinks", categorySlug: "herbal-drinks",
    price: 39.9, rating: 4.7, reviewCount: 156,
    image: rawWalnutsImg,
    images: [rawWalnutsImg],
    description: "Whole aniseed for brewing — sweet, warm and digestive-friendly. A timeless evening drink.",
    descriptionAr: "بذور ينسون كاملة للتحضير - حلو، دافئ ومريح للهضم. مشروب كلاسيكي مثالي للأمسيات.",
    benefits: ["Digestive aid", "Calming", "Sweet aroma"],
    usage: "Steep 1 tsp in hot water for 5 minutes.",
    usageAr: "انقع ملعقة صغيرة في الماء الساخن لمدة ٥ دقائق.",
    weight: "100 g", origin: "Egypt", inStock: true,
  },

  // Healthy Corner
  {
    id: "p12", name: "Apple Cider Vinegar", nameAr: "خل تفاح طبيعي",
    category: "Healthy Corner", categorySlug: "healthy-corner",
    price: 99, rating: 4.8, reviewCount: 273,
    image: appleCiderVinegarImg,
    images: [appleCiderVinegarImg],
    description: "Raw, unfiltered apple cider vinegar with the mother. Naturally fermented, no additives.",
    descriptionAr: "خل تفاح طبيعي خام وغير مصفى مع 'أم الخل'. مخمر طبيعياً وبدون أي إضافات.",
    benefits: ["Gut health", "Raw & unfiltered", "Versatile"],
    usage: "Take 1–2 tbsp diluted in water before meals.",
    usageAr: "تناول ملعقة أو ملعقتين كبيرتين مخففتين بالماء قبل الوجبات.",
    weight: "500 ml", origin: "Egypt", inStock: true, isOrganic: true, isBestSeller: true,
  },

  // Drinks
  {
    id: "p13", name: "Apple Juice", nameAr: "عصير تفاح",
    category: "Drinks", categorySlug: "drinks",
    price: 60, rating: 4.6, reviewCount: 84,
    image: greenAppleJuiceImg,
    images: [greenAppleJuiceImg],
    description: "Cold-pressed pure apple juice — no added sugar, no preservatives. Bright, fresh, and naturally sweet.",
    descriptionAr: "عصير تفاح نقي معصور على البارد - بدون سكر مضاف، وبدون مواد حافظة. منعش وطبيعي تماماً.",
    benefits: ["100% fruit", "No added sugar", "Fresh-pressed"],
    usage: "Serve chilled. Refrigerate after opening.",
    usageAr: "يُقدم بارداً. ويُحفظ في الثلاجة بعد الفتح.",
    weight: "1 L", origin: "Egypt", inStock: true, isNew: true,
  },

  // Coffee & Drinks
  {
    id: "p14", name: "Arabic Coffee with Cardamom & Saffron", nameAr: "قهوة عربي بالهيل والزعفران",
    category: "Coffee & Drinks", categorySlug: "coffee-drinks",
    price: 120, rating: 4.9, reviewCount: 421,
    image: arabicCoffeeImg,
    images: [arabicCoffeeImg],
    description: "Hand-blended Arabic coffee infused with green cardamom and authentic saffron threads. A ceremonial cup, freshly ground.",
    descriptionAr: "قهوة عربية مخلوطة يدوياً وممزوجة بالهيل الأخضر وخيوط الزعفران الأصلي. فنجان ضيافة فاخر ومطحون طازجاً.",
    benefits: ["Hand-blended", "Cardamom & saffron", "Ceremonial grade"],
    usage: "Brew 1 tbsp in 100 ml water, simmer 5 minutes.",
    usageAr: "اغلِ ملعقة كبيرة في ١٠٠ مل من الماء، ودعه يغلي على نار هادئة لمدة ٥ دقائق.",
    weight: "200 g", origin: "Egypt", inStock: true, isBestSeller: true,
  },

  // Spices (curated additions in HajArafa style)
  {
    id: "p15", name: "BBQ Spice Mix", nameAr: "بهارات مشاوي",
    category: "Spices", categorySlug: "spices",
    price: 35, rating: 4.7, reviewCount: 201,
    image: bbqSpicesImg,
    images: [bbqSpicesImg],
    description: "House BBQ blend — paprika, cumin, garlic and a hint of smoke. Perfect for grilled meats and vegetables.",
    descriptionAr: "خلطة بهارات المشاوي الخاصة بنا - بابريكا، كمون، ثوم ولمسة مدخنة. مثالية لتتبيل اللحوم والخضروات المشوية.",
    benefits: ["No additives", "Bold flavor", "Versatile"],
    usage: "Rub generously onto meat or vegetables before grilling.",
    usageAr: "افركها بسخاء على اللحم أو الخضروات قبل الشواء.",
    weight: "100 g", origin: "Egypt", inStock: true,
  },
  {
    id: "p16", name: "Bay Leaves", nameAr: "ورق لاورو",
    category: "Spices", categorySlug: "spices",
    price: 35, rating: 4.6, reviewCount: 76,
    image: bayLeavesImg,
    images: [bayLeavesImg],
    description: "Whole, hand-picked bay leaves with a deep aromatic profile.",
    descriptionAr: "أوراق غار (لاورو) كاملة منتقاة يدوياً ذات رائحة عطرية عميقة ومميزة.",
    benefits: ["Aromatic", "Whole leaves", "Long shelf-life"],
    usage: "Add 1–2 leaves to soups, stews and rice.",
    usageAr: "أضف ورقة أو ورقتين إلى الحساء، اليخنات والأرز أثناء الطهي.",
    weight: "50 g", origin: "Turkey", inStock: true,
  },

  // Honey
  {
    id: "p17", name: "Sidr Honey", nameAr: "عسل سدر",
    category: "Honey", categorySlug: "honey",
    price: 450, rating: 5.0, reviewCount: 134,
    image: sidrHoneyImg,
    images: [sidrHoneyImg],
    description: "Rare Yemeni Sidr honey, harvested from pristine mountain valleys. Robust flavor with caramel and herbal notes.",
    descriptionAr: "عسل سدر يمني نادر وفاخر، يُحصد من أودية الجبال البكر. نكهة قوية وغنية مع نوتات الكراميل والأعشاب.",
    benefits: ["Premium grade", "Naturally raw", "Antioxidant rich"],
    usage: "1 tsp daily on its own or in warm water.",
    usageAr: "ملعقة صغيرة يومياً بمفردها أو مذابة في ماء دافئ.",
    weight: "250 g", origin: "Yemen", inStock: true, isBestSeller: true, isOrganic: true,
  },
  {
    id: "p17a", name: "Clover Honey", nameAr: "عسل برسيم",
    category: "Honey", categorySlug: "honey",
    price: 120, rating: 4.8, reviewCount: 92,
    image: cloverHoneyImg,
    images: [cloverHoneyImg],
    description: "100% pure Egyptian clover flower honey. Delicate floral aroma and light, sweet flavor.",
    descriptionAr: "عسل زهور البرسيم المصري نقي ١٠٠٪. ذو رائحة زهرية رقيقة ونكهة حلوة وخفيفة.",
    benefits: ["Natural energy boost", "Daily sweetener", "Rich in minerals"],
    usage: "Use in tea, on toast, or daily.",
    usageAr: "يُستخدم في الشاي، على الخبز المحمص، أو كتحلية يومية.",
    weight: "450 g", origin: "Egypt", inStock: true,
  },
  {
    id: "p17b", name: "Black Seed Honey", nameAr: "عسل حبة البركة",
    category: "Honey", categorySlug: "honey",
    price: 180, rating: 4.9, reviewCount: 104,
    image: blackSeedHoneyImg,
    images: [blackSeedHoneyImg],
    description: "Unique dark honey from bees feeding on Nigella Sativa (black seed) flowers. Renowned for its immunity-boosting benefits.",
    descriptionAr: "عسل داكن فريد ينتجه النحل الذي يتغذى على زهور حبة البركة (الحبة السوداء). يشتهر بفوائده في تعزيز المناعة.",
    benefits: ["Immune support", "Anti-inflammatory", "Rich bold taste"],
    usage: "1 tsp in morning on empty stomach.",
    usageAr: "ملعقة صغيرة في الصباح على معدة فارغة.",
    weight: "450 g", origin: "Egypt", inStock: true, isBestSeller: true,
  },
  {
    id: "p17c", name: "Mountain Honey with Nuts", nameAr: "عسل جبلي بالمكسرات",
    category: "Honey", categorySlug: "honey",
    price: 290, rating: 4.9, reviewCount: 78,
    image: mountainHoneyNutsImg,
    images: [mountainHoneyNutsImg],
    description: "Wild mountain honey loaded with premium toasted almonds, cashews, hazelnuts, and walnuts.",
    descriptionAr: "عسل جبلي بري غني ومغطى بالمكسرات الفاخرة المحمصة: اللوز، الكاجو، البندق، واللوز.",
    benefits: ["High protein snack", "Rich in nutrients", "Delicious flavor"],
    usage: "Great on desserts or as a healthy snack.",
    usageAr: "رائع لتحلية الحلويات أو كوجبة خفيفة مغذية وصحية.",
    weight: "450 g", origin: "Egypt", inStock: true, isNew: true,
  },

  // Snacks
  {
    id: "p18", name: "Salted Caramel Popcorn", nameAr: "فشار كراميل مملح",
    category: "Snacks", categorySlug: "snacks",
    price: 35, rating: 4.7, reviewCount: 156,
    image: saltedCaramelPopcornImg,
    images: [saltedCaramelPopcornImg],
    description: "Crunchy popcorn in buttery salted caramel — perfect movie-night snack.",
    descriptionAr: "فشار مقرمش مغطى بالكراميل المملح والزبدة الغنية - وجبة خفيفة مثالية لسهرات الأفلام.",
    benefits: ["Whole grain", "Sweet & salty"],
    usage: "Open and enjoy.",
    usageAr: "افتح العبوة واستمتع بها.",
    weight: "120 g", origin: "Egypt", inStock: true, isNew: true,
  },
  {
    id: "p19", name: "Protein Rings Cheese", nameAr: "بروتين رينجز جبنة",
    category: "Snacks", categorySlug: "snacks",
    price: 25, rating: 4.5, reviewCount: 64,
    image: cheeseRingsImg,
    images: [cheeseRingsImg],
    description: "Cheese-flavored crunchy rings with added protein. Light and savory.",
    descriptionAr: "حلقات مقرمشة بنكهة الجبن وغنية بالبروتين. خفيفة ولذيذة.",
    benefits: ["Protein-rich", "Light snack"],
    usage: "Open and enjoy.",
    usageAr: "افتح العبوة واستمتع بها.",
    weight: "40 g", origin: "Egypt", inStock: true,
  },

  // Legumes
  {
    id: "p20", name: "Red Lentils", nameAr: "عدس أحمر",
    category: "Legumes", categorySlug: "legumes",
    price: 45, rating: 4.8, reviewCount: 92,
    image: redLentilsImg,
    images: [redLentilsImg],
    description: "Cleaned, premium red lentils — quick-cooking and rich in plant protein.",
    descriptionAr: "عدس أحمر منقى وممتاز - سريع الطهي وغني بالبروتين النباتي.",
    benefits: ["Plant protein", "Quick cooking", "Premium grade"],
    usage: "Rinse and simmer 15 minutes for soup.",
    usageAr: "يُغسل ويُسلق لمدة ١٥ دقيقة لإعداد حساء دافئ ولذيذ.",
    weight: "500 g", origin: "Egypt", inStock: true,
  },

  // Dried Fruits
  {
    id: "p21", name: "Dried Apricots", nameAr: "مشمش مجفف",
    category: "Dried Fruits", categorySlug: "dried-fruits",
    price: 75, rating: 4.7, reviewCount: 58,
    image: driedApricotsImg,
    images: [driedApricotsImg],
    description: "Sun-dried Turkish apricots — soft, tangy and naturally sweet.",
    descriptionAr: "مشمش تركي مجفف تحت أشعة الشمس - طري، حامض حلو ومغذي طبيعياً.",
    benefits: ["No added sugar", "High fiber", "Natural"],
    usage: "Eat as a snack or add to oatmeal.",
    usageAr: "تناوله كوجبة خفيفة أو أضفه إلى الشوفان والحلويات.",
    weight: "200 g", origin: "Turkey", inStock: true,
  },

  // Sweets & Chocolates
  {
    id: "p22", name: "Dark Chocolate Bar 70%", nameAr: "شوكولاتة دارك 70%",
    category: "Sweets & Chocolates", categorySlug: "sweets-chocolates",
    price: 65, rating: 4.8, reviewCount: 142,
    image: darkChocolateImg,
    images: [darkChocolateImg],
    description: "Smooth 70% dark chocolate with deep cocoa notes. Crafted in small batches.",
    descriptionAr: "شوكولاتة داكنة ناعمة بنسبة ٧٠٪ مع نكهات كاكاو عميقة وغنية. صنعت في مجموعات صغيرة فاخرة.",
    benefits: ["70% cocoa", "Antioxidant", "Small batch"],
    usage: "Enjoy 2–3 squares daily.",
    usageAr: "استمتع بقطعتين أو ثلاث يومياً.",
    weight: "100 g", origin: "Egypt", inStock: true,
  },

  // Maamoul
  {
    id: "p23", name: "Date Maamoul", nameAr: "معمول تمر",
    category: "Maamoul", categorySlug: "maamoul",
    price: 90, rating: 4.9, reviewCount: 78,
    image: dateMaamoulImg,
    images: [dateMaamoulImg],
    description: "Buttery shortbread cookies stuffed with rich date paste. A traditional festive favorite.",
    descriptionAr: "كعك معمول هش وغني بالزبدة محشو بمعجون التمر الفاخر. حلوى تقليدية مميزة.",
    benefits: ["Traditional recipe", "Hand-shaped"],
    usage: "Enjoy with coffee or tea.",
    usageAr: "استمتع به مع القهوة أو الشاي.",
    weight: "300 g", origin: "Egypt", inStock: true, isNew: true,
  },

  // Dr. Baby
  {
    id: "p24", name: "Baby Soothing Oil", nameAr: "زيت بيبي مهدئ",
    category: "Dr. Baby", categorySlug: "dr-baby",
    price: 110, rating: 4.9, reviewCount: 112,
    image: babyOilImg,
    images: [babyOilImg],
    description: "Gentle natural oil blend formulated for delicate baby skin. Soothing and lightly fragranced.",
    descriptionAr: "مزيج لطيف من الزيوت الطبيعية مخصص لبشرة الأطفال الحساسة. مهدئ وذو رائحة خفيفة زكية.",
    benefits: ["Hypoallergenic", "Light scent", "Pediatrician-approved formula"],
    usage: "Massage gently onto baby's skin after bath.",
    usageAr: "دلكه بلطف على بشرة الطفل بعد الاستحمام.",
    weight: "100 ml", origin: "Egypt", inStock: true,
  },
];

export const getProductById = (id: string) => products.find(p => p.id === id);
export const getProductsByCategory = (slug: string) => {
  const subSlugs = Object.entries(categoryMapping)
    .filter(([_, parent]) => parent === slug)
    .map(([sub, _]) => sub);
  const matchSlugs = subSlugs.length > 0 ? subSlugs : [slug];
  return products.filter(p => matchSlugs.includes(p.categorySlug));
};
export const getProductsByCategorySlugs = (slugs: string[]) => products.filter(p => slugs.includes(p.categorySlug));
export const getBestSellers = () => products.filter(p => p.isBestSeller);
export const getNewProducts = () => products.filter(p => p.isNew);
export const getDiscountedProducts = () => products.filter(p => p.discount);

export const formatLE = (price: number, from = false) =>
  `${from ? "From " : ""}LE ${price.toFixed(2)}`;
