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
  image: '/images/grilled-chicken-breast.webp',
  healthyImage: '/images/grilled-chicken-breast-healthy.webp',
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
  image: '/images/grilled-fish.webp',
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
          image: '/images/live-pizza-napolitano.webp',
          name: { en: 'Wood-Fired Pizza Napolitano', ar: 'بيتزا نابولي على الحطب' },
          schedule: { en: 'Every Saturday & Tuesday', ar: 'كل سبت وثلاثاء' },
          price: 20000,
        },
        {
          id: 'live-chicken-shawarma',
          image: '/images/live-chicken-shawarma.webp',
          name: { en: 'Chicken Shawarma', ar: 'شاورما دجاج' },
          description: { en: 'With fresh Arabic bread', ar: 'بالخبز العربي الطازج' },
          schedule: { en: 'Every Wednesday', ar: 'كل أربعاء' },
          price: 12000,
        },
        {
          id: 'live-potato-kumpir',
          image: '/images/live-potato-kumpir.webp',
          name: { en: 'Potato Kumpir', ar: 'بطاطا كومبير' },
          schedule: { en: 'Every Friday', ar: 'كل جمعة' },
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
          image: '/images/grilled-wings-bbq.webp',
          name: { en: 'Grilled Chicken Wings', ar: 'أجنحة دجاج مشوية' },
          description: { en: 'With BBQ sauce', ar: 'بصوص الباربكيو' },
          price: 15000,
        },
        {
          id: 'fried-wings-buffalo',
          image: '/images/fried-wings-buffalo.webp',
          name: { en: 'Fried Chicken Wings', ar: 'أجنحة دجاج مقلية' },
          description: { en: 'With Buffalo sauce', ar: 'بصوص البافلو' },
          price: 15000,
        },
        grilledChickenBreast,
        {
          id: 'nuggets-cheese-fries',
          image: '/images/nuggets-cheese-fries.webp',
          name: { en: 'Chicken Nuggets', ar: 'ناغتس دجاج' },
          description: { en: 'With cheese fries', ar: 'مع بطاطا بالجبن' },
          price: 15000,
        },
        {
          id: 'chicken-escalope',
          image: '/images/chicken-escalope.webp',
          name: { en: 'Chicken Escalope', ar: 'إسكالوب دجاج' },
          description: { en: 'With French fries & cheese sauce', ar: 'مع بطاطا مقلية وصوص الجبن' },
          price: 17000,
        },
        {
          id: 'lamb-kebab',
          image: '/images/lamb-kebab.webp',
          name: { en: 'Lamb Kebab', ar: 'كباب لحم غنم' },
          description: { en: 'With grilled vegetables & spring onions', ar: 'مع خضار مشوية وبصل أخضر' },
          price: 22000,
        },
        {
          id: 'chicken-kebab',
          image: '/images/chicken-kebab.webp',
          name: { en: 'Chicken Kebab', ar: 'كباب دجاج' },
          description: { en: 'With grilled vegetables & spring onions', ar: 'مع خضار مشوية وبصل أخضر' },
          price: 19000,
        },
        grilledFish,
        {
          id: 'iraqi-dish-of-the-day',
          image: '/images/iraqi-dish-of-the-day.webp',
          name: { en: 'Local Iraqi Dish of the Day', ar: 'طبخة اليوم العراقية' },
          description: { en: 'With rice', ar: 'مع تمن' },
          price: 5000,
        },
        {
          id: 'spanish-tortilla',
          image: '/images/spanish-tortilla.webp',
          name: { en: 'Spanish Tortilla', ar: 'تورتيلا إسبانية' },
          description: { en: 'With diced chicken', ar: 'مع قطع الدجاج' },
          price: 17000,
        },
        {
          id: 'jacket-potatoes',
          image: '/images/jacket-potatoes.webp',
          name: { en: 'Jacket Potatoes', ar: 'بطاطا مشوية بقشرها' },
          description: { en: 'Toppings: tuna, sweet corn, cheese or chilli con carne', ar: 'الإضافات: تونة، ذرة حلوة، جبن أو تشيلي كون كارني' },
          price: 6000,
        },
        {
          id: 'beef-steak',
          image: '/images/beef-steak.webp',
          name: { en: 'Grilled Beef Steak', ar: 'ستيك لحم بقر مشوي' },
          description: { en: 'With pepper sauce, fries & grilled vegetables', ar: 'بصوص الفلفل مع بطاطا مقلية وخضار مشوية' },
          price: 25000,
        },
        {
          id: 'indian-dhal',
          image: '/images/indian-dhal.webp',
          name: { en: 'Indian Dhal', ar: 'دال هندي (عدس)' },
          description: { en: 'With rice', ar: 'مع رز' },
          price: 7000,
        },
        {
          id: 'fish-and-chips',
          image: '/images/fish-and-chips.webp',
          name: { en: 'Fish and Chips', ar: 'سمك مقلي مع بطاطا (فيش آند تشيبس)' },
          price: 19000,
        },
        {
          id: 'fried-rice',
          image: '/images/fried-rice.webp',
          name: { en: 'Fried Rice', ar: 'رز مقلي' },
          description: { en: 'Choose: chicken, tuna or vegetable', ar: 'اختر: دجاج، تونة أو خضار' },
          price: 13000,
        },
        {
          id: 'chicken-curry',
          image: '/images/chicken-curry.webp',
          name: { en: 'Chicken Curry', ar: 'كاري دجاج' },
          price: 13000,
        },
        {
          id: 'lamb-curry',
          image: '/images/lamb-curry.webp',
          name: { en: 'Lamb Curry', ar: 'كاري لحم غنم' },
          description: { en: 'With rice', ar: 'مع رز' },
          price: 18000,
        },
        {
          id: 'stir-fried-noodles',
          image: '/images/stir-fried-noodles.webp',
          name: { en: 'Stir Fried Noodles', ar: 'نودلز مقلية' },
          description: { en: 'Choose: chicken, beef or vegetarian', ar: 'اختر: دجاج، لحم بقر أو نباتي' },
          price: 15000,
        },
        {
          id: 'lamb-tikka',
          image: '/images/lamb-tikka.webp',
          name: { en: 'Lamb Tikka Kebab', ar: 'تكة لحم غنم' },
          description: { en: 'With grilled vegetables', ar: 'مع خضار مشوية' },
          price: 24000,
        },
        {
          id: 'chicken-tenders',
          image: '/images/chicken-tenders.webp',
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
          image: '/images/falafel.webp',
          name: { en: 'Falafel', ar: 'فلافل' },
          description: { en: 'With tahini sauce', ar: 'بصوص الطحينة' },
          price: 4000,
        },
        {
          id: 'chicken-burger',
          image: '/images/chicken-burger.webp',
          name: { en: 'Chicken Burger', ar: 'برغر دجاج' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 7000,
        },
        {
          id: 'chicken-fajita',
          image: '/images/chicken-fajita.webp',
          name: { en: 'Chicken Fajita', ar: 'فاهيتا دجاج' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 16000,
        },
        {
          id: 'steak-baguette',
          image: '/images/steak-baguette.webp',
          name: { en: 'Grilled Steak Baguette', ar: 'باغيت ستيك مشوي' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 16000,
        },
        {
          id: 'double-cheeseburger',
          image: '/images/double-cheeseburger.webp',
          name: { en: 'Double Beef Cheeseburger', ar: 'دبل تشيز برغر لحم' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 11000,
        },
        {
          id: 'hotdog',
          image: '/images/hotdog.webp',
          name: { en: 'Hotdog Sandwich', ar: 'ساندويتش هوت دوغ' },
          description: { en: 'With fries & coleslaw', ar: 'مع بطاطا مقلية وكول سلو' },
          price: 10000,
        },
        {
          id: 'vegetable-sandwich',
          image: '/images/vegetable-sandwich.webp',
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
          image: '/images/chicken-alfredo.webp',
          name: { en: 'Chicken Pasta Alfredo', ar: 'باستا ألفريدو بالدجاج' },
          price: 17000,
        },
        {
          id: 'penne-arrabiata',
          image: '/images/penne-arrabiata.webp',
          name: { en: 'Penne Arrabiata', ar: 'بيني أرابياتا' },
          price: 12000,
        },
        {
          id: 'spaghetti-bolognese',
          image: '/images/spaghetti-bolognese.webp',
          name: { en: 'Spaghetti Bolognese', ar: 'سباغيتي بولونيز' },
          price: 15000,
        },
        {
          id: 'pasta-caponata',
          image: '/images/pasta-caponata.webp',
          name: { en: 'Pasta Caponata', ar: 'باستا كابوناتا' },
          price: 15000,
        },
        {
          id: 'vegetable-lasagna',
          image: '/images/vegetable-lasagna.webp',
          name: { en: 'Vegetable Lasagna', ar: 'لازانيا خضار' },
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
          image: '/images/pizza-napolitana.webp',
          name: { en: 'Pizza Napolitana', ar: 'بيتزا نابولي' },
          price: 20000,
        },
        {
          id: 'pizza-custom',
          image: '/images/pizza-custom.webp',
          name: {
            en: 'Pizza with your Desired Toppings',
            ar: 'بيتزا بالإضافات حسب اختيارك',
          },
          price: 15000,
        },
        {
          id: 'meat-pie',
          image: '/images/meat-pie.webp',
          name: { en: 'Meat Pie', ar: 'فطيرة لحم' },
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
          image: '/images/side-grilled-vegetables.webp',
          name: { en: 'Grilled Vegetables', ar: 'خضار مشوية' },
          price: 3000,
        },
        {
          id: 'side-potatoes',
          image: '/images/side-potatoes.webp',
          name: { en: 'Potatoes to your Liking', ar: 'بطاطا حسب رغبتك' },
          price: 4000,
        },
        {
          id: 'side-french-fries',
          image: '/images/side-french-fries.webp',
          name: { en: 'French Fries', ar: 'بطاطا مقلية' },
          price: 4000,
        },
        {
          id: 'side-green-salad',
          image: '/images/side-green-salad.webp',
          name: { en: 'Green Salad', ar: 'سلطة خضراء' },
          price: 6000,
        },
        {
          id: 'side-coleslaw',
          image: '/images/side-coleslaw.webp',
          name: { en: 'Coleslaw', ar: 'كول سلو' },
          price: 5000,
        },
      ],
    },
    {
      id: 'shisha',
      name: { en: 'Shisha', ar: 'الأراكيل' },
      icon: 'shisha',
      items: [
        { id: 'shisha-lemon-mint', image: '/images/shisha-lemon-mint.webp', name: { en: 'Lemon with Mint', ar: 'ليمون ونعناع' }, price: 10000 },
        { id: 'shisha-english', image: '/images/shisha-english.webp', name: { en: 'English', ar: 'إنكليزي' }, price: 10000 },
        { id: 'shisha-gum-mint', image: '/images/shisha-gum-mint.webp', name: { en: 'Gum with Mint', ar: 'علكة ونعناع' }, price: 10000 },
        { id: 'shisha-mix-fruit', image: '/images/shisha-mix-fruit.webp', name: { en: 'Mix Fruit', ar: 'فواكه مشكلة' }, price: 10000 },
        { id: 'shisha-double-apple', name: { en: 'Double Apple', ar: 'تفاحتين' }, price: 10000 },
      ],
    },
    {
      id: 'beverages',
      name: { en: 'Beverages', ar: 'المشروبات' },
      icon: 'coffee',
      items: [
        { id: 'tea', image: '/images/tea.webp', name: { en: 'Tea', ar: 'شاي' }, price: 2000 },
        { id: 'water', image: '/images/water.webp', name: { en: 'Water', ar: 'ماء' }, price: 1000 },
        { id: 'soft-drink', name: { en: 'Soft Drink', ar: 'مشروب غازي' }, price: 1000 },
        { id: 'rani-juice', name: { en: 'Rani Juice', ar: 'عصير راني' }, price: 1500 },
        { id: 'turkish-coffee', image: '/images/turkish-coffee.webp', name: { en: 'Turkish Coffee', ar: 'قهوة تركية' }, price: 3000 },
        { id: 'cappuccino', image: '/images/cappuccino.webp', name: { en: 'Cappuccino', ar: 'كابتشينو' }, price: 6000 },
        { id: 'espresso', image: '/images/espresso.webp', name: { en: 'Espresso', ar: 'إسبريسو' }, price: 3000 },
        { id: 'black-coffee', image: '/images/black-coffee.webp', name: { en: 'Black Coffee', ar: 'قهوة سوداء' }, price: 2000 },
      ],
    },
    {
      id: 'fresh-juice',
      name: { en: 'Fresh Juice', ar: 'العصائر الطبيعية' },
      icon: 'juice',
      items: [
        { id: 'orange-juice', image: '/images/orange-juice.webp', name: { en: 'Fresh Orange Juice', ar: 'عصير برتقال طازج' }, price: 5000 },
        { id: 'lemon-juice', image: '/images/lemon-juice.webp', name: { en: 'Fresh Lemon Juice', ar: 'عصير ليمون طازج' }, price: 5000 },
        { id: 'carrot-juice', image: '/images/carrot-juice.webp', name: { en: 'Fresh Carrot Juice', ar: 'عصير جزر طازج' }, price: 5000 },
        { id: 'fruit-platter', image: '/images/fruit-platter.webp', name: { en: 'Fruit Platter', ar: 'طبق فواكه' }, price: 10000 },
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
          image: '/images/lean-grilled-beef.webp',
          name: { en: 'Lean Grilled Beef', ar: 'لحم بقر مشوي قليل الدهن' },
          description: { en: 'Roasted Potatoes + Salad', ar: 'بطاطا مشوية بالفرن + سلطة' },
          kcal: 500,
          price: 15000,
        },
        grilledFish,
        {
          id: 'tuna-wholegrain',
          image: '/images/tuna-wholegrain.webp',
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
          image: '/images/grilled-chicken-salad.webp',
          name: { en: 'Grilled Chicken Salad', ar: 'سلطة دجاج مشوي' },
          kcal: 300,
          price: 6000,
        },
        {
          id: 'quinoa-bowl',
          image: '/images/quinoa-bowl.webp',
          name: { en: 'Quinoa Vegetable Bowl', ar: 'طبق كينوا بالخضار' },
          kcal: 280,
          price: 7000,
        },
        {
          id: 'boiled-eggs-veg',
          image: '/images/boiled-eggs-veg.webp',
          name: { en: 'Boiled Eggs & Vegetables', ar: 'بيض مسلوق مع خضار' },
          kcal: 200,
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
          image: '/images/beetroot-ginger.webp',
          name: { en: 'Beetroot & Ginger Juice', ar: 'عصير شوندر وزنجبيل' },
          price: 4000,
        },
        { id: 'green-tea', image: '/images/green-tea.webp', name: { en: 'Green Tea', ar: 'شاي أخضر' }, price: 1500 },
        {
          id: 'passion-mojito',
          image: '/images/passion-mojito.webp',
          name: { en: 'Passion Fruit Mojito', ar: 'موهيتو باشن فروت' },
          price: 4500,
        },
      ],
    },
    {
      id: 'smoothies',
      name: { en: 'Smoothies & Shakes', ar: 'سموذي وشيك' },
      icon: 'shake',
      items: [
        { id: 'protein-shake', image: '/images/protein-shake.webp', name: { en: 'Protein Shake', ar: 'بروتين شيك' }, price: 5000 },
        {
          id: 'banana-pb',
          image: '/images/banana-pb.webp',
          name: { en: 'Banana & Peanut Butter', ar: 'موز وزبدة الفول السوداني' },
          price: 4500,
        },
        {
          id: 'strawberry-oat',
          image: '/images/strawberry-oat.webp',
          name: { en: 'Strawberry & Oat Smoothie', ar: 'سموذي فراولة وشوفان' },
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
