/**
 * ============================================================
 *  Assyria Restaurant — Menu Data
 *  عدّل الأسعار والأسماء والأقسام من هذا الملف فقط.
 * ============================================================
 *
 *  - price: بالدينار العراقي (رقم بدون فواصل) مثال: 12000
 *  - image: اختياري — مسار الصورة داخل مجلد public (مثلاً "/images/pizza.webp")،
 *    يُضاف له مسار الموقع (base) تلقائياً فيشتغل على github.io وعلى الدومين
 *  - kcal: اختياري — يظهر كشارة سعرات
 *  - schedule: اختياري — أيام توفر الصنف
 *  - options: اختياري — خيارات المرافق (الطبق الجانبي)
 */

export type Lang = 'en' | 'ar';
export type Localized = { en: string; ar: string };

export type IconKey =
  | 'flame'
  | 'utensils'
  | 'sandwich'
  | 'pasta'
  | 'pizza'
  | 'salad'
  | 'shisha'
  | 'coffee'
  | 'juice'
  | 'leaf'
  | 'drink'
  | 'shake';

export interface MenuItem {
  id: string;
  name: Localized;
  description?: Localized;
  price: number;
  kcal?: number;
  kcalNote?: Localized;
  schedule?: Localized;
  options?: Localized[];
  image?: string;
  /** Optional photo used in the Healthy tab instead of `image` (shared items) */
  healthyImage?: string;
  /** Optional description shown in the Healthy tab instead of `description` and `options` (shared items) */
  healthyDescription?: Localized;
  /**
   * DRAFT ONLY, NOT shown in the UI or used by search. Suggested description awaiting the
   * restaurant's review (docs/descriptions-draft.md). Once approved, move it to `description`.
   */
  draftDescription?: Localized;
}

export interface MenuCategory {
  id: string;
  name: Localized;
  icon: IconKey;
  items: MenuItem[];
}

export interface MenuTab {
  id: 'restaurant' | 'healthy';
  name: Localized;
  subtitle?: Localized;
  categories: MenuCategory[];
}

/* ------------------------------------------------------------
 *  أصناف موحدة (تظهر في تبويب المطعم وتبويب الصحي)
 * ------------------------------------------------------------ */

const grilledChickenBreast: MenuItem = {
  id: 'grilled-chicken-breast',
  image: '/images/items/06.webp',
  healthyImage: '/images/items/61.webp',
  name: { en: 'Grilled Chicken Breast', ar: 'صدر دجاج مشوي' },
  price: 17000,
  options: [
    { en: 'French Fries', ar: 'بطاطا مقلية' },
    { en: 'Brown Rice + Vegetables', ar: 'رز أسمر + خضار' },
  ],
  healthyDescription: { en: 'With brown rice + vegetables', ar: 'مع رز أسمر + خضار' },
  kcal: 450,
  kcalNote: { en: 'with rice', ar: 'مع الرز' },
};

const grilledFish: MenuItem = {
  id: 'grilled-fish',
  image: '/images/items/11.webp',
  healthyImage: '/images/grilled-fish-healthy.webp',
  name: { en: 'Grilled Fish', ar: 'سمك مشوي' },
  price: 19000,
  options: [
    { en: 'French Fries & Lemon Sauce', ar: 'بطاطا مقلية وصوص الليمون' },
    { en: 'Brown Rice + Vegetables', ar: 'رز أسمر + خضار' },
  ],
  healthyDescription: { en: 'With brown rice + vegetables', ar: 'مع رز أسمر + خضار' },
  kcal: 430,
  kcalNote: { en: 'with rice', ar: 'مع الرز' },
};

/* ------------------------------------------------------------
 *  تبويب المطعم
 * ------------------------------------------------------------ */

const restaurant: MenuTab = {
  id: 'restaurant',
  name: { en: 'Restaurant', ar: 'المطعم' },
  categories: [
    {
      id: 'live-station',
      name: { en: 'Live Station', ar: 'الطهي المباشر' },
      icon: 'flame',
      items: [
        {
          id: 'live-pizza-napolitano',
          image: '/images/items/01.webp',
          name: { en: 'Wood-Fired Pizza Napolitano', ar: 'بيتزا نابولي على الحطب' },
          schedule: { en: 'Every Saturday & Tuesday', ar: 'كل سبت وثلاثاء' },
          draftDescription: { en: 'Tomato sauce, fresh mozzarella & basil, baked in a wood-fired oven', ar: 'صلصة طماطم، موزاريلا طازجة وريحان، بفرن الحطب' },
          price: 20000,
        },
        {
          id: 'live-chicken-shawarma',
          image: '/images/items/02.webp',
          name: { en: 'Chicken Shawarma', ar: 'شاورما دجاج' },
          description: { en: 'With fresh Arabic bread', ar: 'بالخبز العربي الطازج' },
          schedule: { en: 'Every Wednesday', ar: 'كل أربعاء' },
          price: 12000,
        },
        {
          id: 'live-potato-kumpir',
          image: '/images/items/03.webp',
          name: { en: 'Potato Kumpir', ar: 'بطاطا كومبير' },
          schedule: { en: 'Every Friday', ar: 'كل جمعة' },
          draftDescription: { en: 'Baked potato mashed with butter & cheese, with toppings of your choice', ar: 'بطاطا مشوية مهروسة بالزبدة والجبن، مع إضافات حسب اختيارك' },
          price: 9000,
        },
      ],
    },
    {
      id: 'main-courses',
      name: { en: 'Main Courses', ar: 'الأطباق الرئيسية' },
      icon: 'utensils',
      items: [
        {
          id: 'grilled-wings-bbq',
          image: '/images/items/04.webp',
          name: { en: 'Grilled Chicken Wings', ar: 'أجنحة دجاج مشوية' },
          description: { en: 'With BBQ sauce', ar: 'بصوص الباربكيو' },
          price: 15000,
        },
        {
          id: 'fried-wings-buffalo',
          image: '/images/items/05.webp',
          name: { en: 'Fried Chicken Wings', ar: 'أجنحة دجاج مقلية' },
          description: { en: 'With Buffalo sauce', ar: 'بصوص البافلو' },
          price: 15000,
        },
        grilledChickenBreast,
        {
          id: 'nuggets-cheese-fries',
          image: '/images/items/07.webp',
          name: { en: 'Chicken Nuggets', ar: 'ناغتس دجاج' },
          description: { en: 'With cheese fries', ar: 'مع بطاطا بالجبن' },
          price: 15000,
        },
        {
          id: 'chicken-escalope',
          image: '/images/items/08.webp',
          name: { en: 'Chicken Escalope', ar: 'إسكالوب دجاج' },
          description: { en: 'With French fries & cheese sauce', ar: 'مع بطاطا مقلية وصوص الجبن' },
          price: 17000,
        },
        {
          id: 'lamb-kebab',
          image: '/images/items/09.webp',
          name: { en: 'Lamb Kebab', ar: 'كباب لحم غنم' },
          description: { en: 'With grilled vegetables & spring onions', ar: 'مع خضار مشوية وبصل أخضر' },
          price: 22000,
        },
        {
          id: 'chicken-kebab',
          image: '/images/items/10.webp',
          name: { en: 'Chicken Kebab', ar: 'كباب دجاج' },
          description: { en: 'With grilled vegetables & spring onions', ar: 'مع خضار مشوية وبصل أخضر' },
          price: 19000,
        },
        grilledFish,
        {
          id: 'iraqi-dish-of-the-day',
          image: '/images/items/12.webp',
          name: { en: 'Local Iraqi Dish of the Day', ar: 'طبخة اليوم العراقية' },
          description: { en: 'With rice', ar: 'مع تمن' },
          price: 5000,
        },
        {
          id: 'spanish-tortilla',
          image: '/images/items/13.webp',
          name: { en: 'Spanish Tortilla', ar: 'تورتيلا إسبانية' },
          description: { en: 'With diced chicken', ar: 'مع قطع الدجاج' },
          price: 17000,
        },
        {
          id: 'jacket-potatoes',
          image: '/images/items/14.webp',
          name: { en: 'Jacket Potatoes', ar: 'بطاطا مشوية بقشرها' },
          description: { en: 'Toppings: tuna, sweet corn, cheese or chilli con carne', ar: 'الإضافات: تونة، ذرة حلوة، جبن أو تشيلي كون كارني' },
          price: 6000,
        },
        {
          id: 'beef-steak',
          image: '/images/items/15.webp',
          name: { en: 'Grilled Beef Steak', ar: 'ستيك لحم بقر مشوي' },
          description: { en: 'With pepper sauce, fries & grilled vegetables', ar: 'بصوص الفلفل مع بطاطا مقلية وخضار مشوية' },
          price: 25000,
        },
        {
          id: 'indian-dhal',
          image: '/images/items/16.webp',
          name: { en: 'Indian Dhal', ar: 'دال هندي (عدس)' },
          description: { en: 'With rice', ar: 'مع رز' },
          price: 7000,
        },
        {
          id: 'fish-and-chips',
          image: '/images/items/17.webp',
          name: { en: 'Fish and Chips', ar: 'سمك مقلي مع بطاطا (فيش آند تشيبس)' },
          draftDescription: { en: 'Crispy battered fish fillet with French fries & tartar sauce', ar: 'فيليه سمك مقلي بالعجينة مع بطاطا مقلية وصوص التارتار' },
          price: 19000,
        },
        {
          id: 'fried-rice',
          image: '/images/items/18.webp',
          name: { en: 'Fried Rice', ar: 'رز مقلي' },
          description: { en: 'Choose: chicken, tuna or vegetable', ar: 'اختر: دجاج، تونة أو خضار' },
          price: 13000,
        },
        {
          id: 'chicken-curry',
          image: '/images/items/19.webp',
          name: { en: 'Chicken Curry', ar: 'كاري دجاج' },
          draftDescription: { en: 'Chicken in a spiced curry sauce with onion, tomato & ginger', ar: 'دجاج بصلصة كاري متبّلة مع بصل وطماطم وزنجبيل' },
          price: 13000,
        },
        {
          id: 'lamb-curry',
          image: '/images/items/20.webp',
          name: { en: 'Lamb Curry', ar: 'كاري لحم غنم' },
          description: { en: 'With rice', ar: 'مع رز' },
          price: 18000,
        },
        {
          id: 'stir-fried-noodles',
          image: '/images/items/21.webp',
          name: { en: 'Stir Fried Noodles', ar: 'نودلز مقلية' },
          description: { en: 'Choose: chicken, beef or vegetarian', ar: 'اختر: دجاج، لحم بقر أو نباتي' },
          price: 15000,
        },
        {
          id: 'lamb-tikka',
          image: '/images/items/22.webp',
          name: { en: 'Lamb Tikka Kebab', ar: 'تكة لحم غنم' },
          description: { en: 'With grilled vegetables', ar: 'مع خضار مشوية' },
          price: 24000,
        },
        {
          id: 'chicken-tenders',
          image: '/images/items/23.webp',
          name: { en: 'Chicken Tenders', ar: 'أصابع دجاج (تندر)' },
          description: { en: 'With French fries', ar: 'مع بطاطا مقلية' },
          price: 12000,
        },
      ],
    },
    {
      id: 'sandwiches',
      name: { en: 'Sandwiches', ar: 'ساندويتش' },
      icon: 'sandwich',
      items: [
        {
          id: 'falafel',
          image: '/images/items/24.webp',
          name: { en: 'Falafel', ar: 'فلافل' },
          description: { en: 'With tahini sauce', ar: 'بصوص الطحينة' },
          price: 4000,
        },
        {
          id: 'chicken-burger',
          image: '/images/items/25.webp',
          name: { en: 'Chicken Burger', ar: 'برغر دجاج' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 7000,
        },
        {
          id: 'chicken-fajita',
          image: '/images/items/26.webp',
          name: { en: 'Chicken Fajita', ar: 'فاهيتا دجاج' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 16000,
        },
        {
          id: 'steak-baguette',
          image: '/images/items/27.webp',
          name: { en: 'Grilled Steak Baguette', ar: 'باغيت ستيك مشوي' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 16000,
        },
        {
          id: 'double-cheeseburger',
          image: '/images/items/28.webp',
          name: { en: 'Double Beef Cheeseburger', ar: 'دبل تشيز برغر لحم' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 11000,
        },
        {
          id: 'hotdog',
          image: '/images/items/29.webp',
          name: { en: 'Hotdog Sandwich', ar: 'ساندويتش هوت دوغ' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 10000,
        },
        {
          id: 'vegetable-sandwich',
          image: '/images/items/30.webp',
          name: { en: 'Vegetable Sandwich', ar: 'ساندويتش خضار' },
          description: { en: 'With onion rings', ar: 'مع حلقات البصل' },
          price: 7000,
        },
      ],
    },
    {
      id: 'pasta',
      name: { en: 'Pasta', ar: 'الباستا' },
      icon: 'pasta',
      items: [
        {
          id: 'chicken-alfredo',
          image: '/images/items/31.webp',
          name: { en: 'Chicken Pasta Alfredo', ar: 'باستا ألفريدو بالدجاج' },
          draftDescription: { en: 'Fettuccine in a creamy parmesan sauce with grilled chicken', ar: 'فيتوتشيني بصلصة الكريمة والبارميزان مع دجاج مشوي' },
          price: 17000,
        },
        {
          id: 'penne-arrabiata',
          image: '/images/items/32.webp',
          name: { en: 'Penne Arrabiata', ar: 'بيني أرابياتا' },
          draftDescription: { en: 'Penne in a spicy tomato sauce with garlic & chili', ar: 'بيني بصلصة طماطم حارة مع ثوم وفلفل حار' },
          price: 12000,
        },
        {
          id: 'spaghetti-bolognese',
          image: '/images/items/33.webp',
          name: { en: 'Spaghetti Bolognese', ar: 'سباغيتي بولونيز' },
          draftDescription: { en: 'Spaghetti with minced beef in tomato sauce', ar: 'سباغيتي مع لحم مفروم بصلصة الطماطم' },
          price: 15000,
        },
        {
          id: 'pasta-caponata',
          image: '/images/items/34.webp',
          name: { en: 'Pasta Caponata', ar: 'باستا كابوناتا' },
          draftDescription: { en: 'Pasta with eggplant, tomato, olives & capers', ar: 'باستا مع باذنجان وطماطم وزيتون وكبر' },
          price: 15000,
        },
        {
          id: 'vegetable-lasagna',
          image: '/images/items/35.webp',
          name: { en: 'Vegetable Lasagna', ar: 'لازانيا خضار' },
          draftDescription: { en: 'Layers of pasta with vegetables, tomato sauce, béchamel & cheese', ar: 'طبقات باستا مع خضار وصلصة طماطم وبشاميل وجبن' },
          price: 14000,
        },
      ],
    },
    {
      id: 'pizza',
      name: { en: 'Pizza', ar: 'البيتزا' },
      icon: 'pizza',
      items: [
        {
          id: 'pizza-napolitana',
          image: '/images/items/36.webp',
          name: { en: 'Pizza Napolitana', ar: 'بيتزا نابولي' },
          draftDescription: { en: 'Tomato sauce, mozzarella & fresh basil', ar: 'صلصة طماطم، موزاريلا وريحان طازج' },
          price: 20000,
        },
        {
          id: 'pizza-custom',
          image: '/images/items/37.webp',
          name: {
            en: 'Pizza with your Desired Toppings',
            ar: 'بيتزا بالإضافات حسب اختيارك',
          },
          draftDescription: { en: 'Tomato sauce & mozzarella, plus the toppings you pick', ar: 'صلصة طماطم وموزاريلا، مع الإضافات اللي تختارها' },
          price: 15000,
        },
        {
          id: 'meat-pie',
          image: '/images/items/38.webp',
          name: { en: 'Meat Pie', ar: 'فطيرة لحم' },
          draftDescription: { en: 'Thin dough topped with spiced minced meat, tomato & onion', ar: 'عجينة رقيقة مع لحم مفروم متبّل وطماطم وبصل' },
          price: 10000,
        },
      ],
    },
    {
      id: 'sides',
      name: { en: 'Sides', ar: 'الأطباق الجانبية' },
      icon: 'salad',
      items: [
        {
          id: 'side-grilled-vegetables',
          image: '/images/items/39.webp',
          name: { en: 'Grilled Vegetables', ar: 'خضار مشوية' },
          draftDescription: { en: 'Grilled zucchini, peppers, eggplant & onion', ar: 'كوسا وفلفل وباذنجان وبصل مشوي' },
          price: 3000,
        },
        {
          id: 'side-potatoes',
          image: '/images/items/40.webp',
          name: { en: 'Potatoes to your Liking', ar: 'بطاطا حسب رغبتك' },
          draftDescription: { en: 'Fried, oven-roasted or mashed, your choice', ar: 'مقلية أو مشوية بالفرن أو مهروسة، حسب اختيارك' },
          price: 4000,
        },
        {
          id: 'side-french-fries',
          image: '/images/items/41.webp',
          name: { en: 'French Fries', ar: 'بطاطا مقلية' },
          draftDescription: { en: 'Crispy and lightly salted', ar: 'مقرمشة ومملّحة خفيف' },
          price: 4000,
        },
        {
          id: 'side-green-salad',
          image: '/images/items/42.webp',
          name: { en: 'Green Salad', ar: 'سلطة خضراء' },
          draftDescription: { en: 'Lettuce, cucumber, tomato & onion with a lemon and olive oil dressing', ar: 'خس وخيار وطماطم وبصل، مع صوص ليمون وزيت زيتون' },
          price: 6000,
        },
        {
          id: 'side-coleslaw',
          image: '/images/items/43.webp',
          name: { en: 'Coleslaw', ar: 'كول سلو' },
          draftDescription: { en: 'Shredded cabbage & carrot in a creamy dressing', ar: 'ملفوف وجزر مبشور بصوص كريمي' },
          price: 5000,
        },
      ],
    },
    {
      id: 'shisha',
      name: { en: 'Shisha', ar: 'الأراكيل' },
      icon: 'shisha',
      items: [
        { id: 'shisha-lemon-mint', image: '/images/items/56.webp', name: { en: 'Lemon with Mint', ar: 'ليمون ونعناع' }, price: 10000 },
        { id: 'shisha-english', image: '/images/items/57.webp', name: { en: 'English', ar: 'إنكليزي' }, draftDescription: { en: '(Ask the restaurant what this flavor is)', ar: '(يُسأل المطعم عن مكونات هذه النكهة)' }, price: 10000 },
        { id: 'shisha-gum-mint', image: '/images/items/58.webp', name: { en: 'Gum with Mint', ar: 'علكة ونعناع' }, price: 10000 },
        { id: 'shisha-mix-fruit', image: '/images/items/59.webp', name: { en: 'Mix Fruit', ar: 'فواكه مشكلة' }, price: 10000 },
        { id: 'shisha-double-apple', image: '/images/items/60.webp', name: { en: 'Double Apple', ar: 'تفاحتين' }, price: 10000 },
      ],
    },
    {
      id: 'beverages',
      name: { en: 'Beverages', ar: 'المشروبات' },
      icon: 'coffee',
      items: [
        { id: 'tea', image: '/images/items/44.webp', name: { en: 'Tea', ar: 'شاي' }, draftDescription: { en: 'Black tea, sugar on the side', ar: 'شاي أسود، والسكر جانباً' }, price: 2000 },
        { id: 'water', image: '/images/items/45.webp', name: { en: 'Water', ar: 'ماء' }, price: 1000 },
        { id: 'soft-drink', image: '/images/items/46.webp', name: { en: 'Soft Drink', ar: 'مشروب غازي' }, draftDescription: { en: 'Ask about the available flavors', ar: 'اسأل عن النكهات المتوفرة' }, price: 1000 },
        { id: 'rani-juice', image: '/images/items/47.webp', name: { en: 'Rani Juice', ar: 'عصير راني' }, draftDescription: { en: 'Fruit drink with real fruit pieces', ar: 'عصير بقطع الفواكه' }, price: 1500 },
        { id: 'turkish-coffee', image: '/images/items/48.webp', name: { en: 'Turkish Coffee', ar: 'قهوة تركية' }, draftDescription: { en: 'Finely ground coffee, brewed the Turkish way', ar: 'قهوة مطحونة ناعم، محضّرة على الطريقة التركية' }, price: 3000 },
        { id: 'cappuccino', image: '/images/items/49.webp', name: { en: 'Cappuccino', ar: 'كابتشينو' }, draftDescription: { en: 'Espresso with steamed milk & foam', ar: 'إسبريسو مع حليب مبخّر ورغوة' }, price: 6000 },
        { id: 'espresso', image: '/images/items/50.webp', name: { en: 'Espresso', ar: 'إسبريسو' }, draftDescription: { en: 'A single shot of strong coffee', ar: 'شوت قهوة مركّز' }, price: 3000 },
        { id: 'black-coffee', image: '/images/items/51.webp', name: { en: 'Black Coffee', ar: 'قهوة سوداء' }, draftDescription: { en: 'Brewed coffee, no milk', ar: 'قهوة مفلترة بدون حليب' }, price: 2000 },
      ],
    },
    {
      id: 'fresh-juice',
      name: { en: 'Fresh Juice', ar: 'العصائر الطبيعية' },
      icon: 'juice',
      items: [
        { id: 'orange-juice', image: '/images/items/52.webp', name: { en: 'Fresh Orange Juice', ar: 'عصير برتقال طازج' }, draftDescription: { en: 'Freshly squeezed oranges', ar: 'برتقال معصور طازج' }, price: 5000 },
        { id: 'lemon-juice', image: '/images/items/53.webp', name: { en: 'Fresh Lemon Juice', ar: 'عصير ليمون طازج' }, draftDescription: { en: 'Freshly squeezed lemons, sweetened', ar: 'ليمون معصور طازج ومحلّى' }, price: 5000 },
        { id: 'carrot-juice', image: '/images/items/54.webp', name: { en: 'Fresh Carrot Juice', ar: 'عصير جزر طازج' }, draftDescription: { en: 'Freshly pressed carrots', ar: 'جزر معصور طازج' }, price: 5000 },
        { id: 'fruit-platter', image: '/images/items/55.webp', name: { en: 'Fruit Platter', ar: 'طبق فواكه' }, draftDescription: { en: 'Sliced seasonal fresh fruit', ar: 'فواكه موسمية طازجة مقطّعة' }, price: 10000 },
      ],
    },
  ],
};

/* ------------------------------------------------------------
 *  تبويب الصحي (بالتعاون مع Sky Gym)
 * ------------------------------------------------------------ */

const healthy: MenuTab = {
  id: 'healthy',
  name: { en: 'Healthy', ar: 'صحي' },
  subtitle: { en: 'In partnership with Sky Gym', ar: 'بالتعاون مع Sky Gym' },
  categories: [
    {
      id: 'healthy-main',
      name: { en: 'Main Meals', ar: 'وجبات رئيسية' },
      icon: 'utensils',
      items: [
        grilledChickenBreast,
        {
          id: 'lean-grilled-beef',
          image: '/images/items/62.webp',
          name: { en: 'Lean Grilled Beef', ar: 'لحم بقر مشوي قليل الدهن' },
          description: { en: 'Roasted Potatoes + Salad', ar: 'بطاطا مشوية بالفرن + سلطة' },
          kcal: 500,
          price: 15000,
        },
        grilledFish,
        {
          id: 'tuna-wholegrain',
          image: '/images/items/64.webp',
          name: { en: 'Tuna & Whole-Grain Bread', ar: 'تونة مع خبز الحبوب الكاملة' },
          description: { en: 'Fresh Salad', ar: 'سلطة طازجة' },
          kcal: 350,
          price: 8000,
        },
      ],
    },
    {
      id: 'healthy-light',
      name: { en: 'Light Meals', ar: 'وجبات خفيفة' },
      icon: 'leaf',
      items: [
        {
          id: 'grilled-chicken-salad',
          image: '/images/items/65.webp',
          name: { en: 'Grilled Chicken Salad', ar: 'سلطة دجاج مشوي' },
          kcal: 300,
          draftDescription: { en: 'Grilled chicken over mixed greens, cucumber & tomato', ar: 'دجاج مشوي على خضار ورقية مع خيار وطماطم' },
          price: 6000,
        },
        {
          id: 'quinoa-bowl',
          image: '/images/items/66.webp',
          name: { en: 'Quinoa Vegetable Bowl', ar: 'طبق كينوا بالخضار' },
          kcal: 280,
          draftDescription: { en: 'Quinoa with roasted vegetables, chickpeas & greens', ar: 'كينوا مع خضار مشوية وحمص وخضار ورقية' },
          price: 7000,
        },
        {
          id: 'boiled-eggs-veg',
          image: '/images/items/67.webp',
          name: { en: 'Boiled Eggs & Vegetables', ar: 'بيض مسلوق مع خضار' },
          kcal: 200,
          draftDescription: { en: 'Two boiled eggs with cucumber, tomato & greens', ar: 'بيضتين مسلوقة مع خيار وطماطم وخضار ورقية' },
          price: 4000,
        },
      ],
    },
    {
      id: 'healthy-drinks',
      name: { en: 'Healthy Drinks', ar: 'مشروبات صحية' },
      icon: 'drink',
      items: [
        {
          id: 'beetroot-ginger',
          image: '/images/items/68.webp',
          name: { en: 'Beetroot & Ginger Juice', ar: 'عصير شوندر وزنجبيل' },
          draftDescription: { en: 'Fresh beetroot pressed with ginger', ar: 'شوندر طازج معصور مع زنجبيل' },
          price: 4000,
        },
        { id: 'green-tea', image: '/images/items/69.webp', name: { en: 'Green Tea', ar: 'شاي أخضر' }, draftDescription: { en: 'Hot green tea, unsweetened', ar: 'شاي أخضر ساخن بدون سكر' }, price: 1500 },
        {
          id: 'passion-mojito',
          image: '/images/items/70.webp',
          name: { en: 'Passion Fruit Mojito', ar: 'موهيتو باشن فروت' },
          draftDescription: { en: 'Passion fruit, lime, mint & soda', ar: 'باشن فروت، ليمون، نعناع وصودا' },
          price: 4500,
        },
      ],
    },
    {
      id: 'smoothies',
      name: { en: 'Smoothies & Shakes', ar: 'سموذي وشيك' },
      icon: 'shake',
      items: [
        { id: 'protein-shake', image: '/images/items/71.webp', name: { en: 'Protein Shake', ar: 'بروتين شيك' }, draftDescription: { en: 'Protein powder blended with milk', ar: 'بروتين مخفوق مع الحليب' }, price: 5000 },
        {
          id: 'banana-pb',
          image: '/images/items/72.webp',
          name: { en: 'Banana & Peanut Butter', ar: 'موز وزبدة الفول السوداني' },
          draftDescription: { en: 'Banana, peanut butter & milk, blended', ar: 'موز وزبدة فول سوداني وحليب، مخفوق' },
          price: 4500,
        },
        {
          id: 'strawberry-oat',
          image: '/images/items/73.webp',
          name: { en: 'Strawberry & Oat Smoothie', ar: 'سموذي فراولة وشوفان' },
          draftDescription: { en: 'Strawberries, oats & milk, blended', ar: 'فراولة وشوفان وحليب، مخفوق' },
          price: 4500,
        },
      ],
    },
  ],
};

export const menu: MenuTab[] = [restaurant, healthy];

/* ------------------------------------------------------------
 *  البطاقات المميزة بأعلى تبويب الصحي
 * ------------------------------------------------------------ */

export const healthyHighlights = {
  slogan: { en: 'Clean Food. Real Results.', ar: 'أكل نظيف. نتائج حقيقية.' },
  cards: [
    {
      id: 'special-offer',
      title: { en: 'Special Offer', ar: 'عرض خاص' },
      text: { en: 'Main meal + drink of your choice', ar: 'وجبة رئيسية + مشروب من اختيارك' },
      highlight: { en: 'From 15,000 IQD', ar: 'يبدأ من 15,000 د.ع' },
    },
    {
      id: 'subscriptions',
      title: { en: 'Subscriptions', ar: 'الاشتراكات' },
      text: { en: 'Daily or monthly plans', ar: 'اشتراكات يومية أو شهرية' },
      highlight: { en: '20% off monthly plans', ar: 'خصم 20% على الاشتراك الشهري' },
    },
  ],
};
