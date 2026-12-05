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
  name: { en: 'Grilled Chicken Breast', ar: 'صدر دجاج مشوي' },
  price: 17000,
  options: [
    { en: 'French Fries', ar: 'بطاطا مقلية' },
    { en: 'Brown Rice + Vegetables', ar: 'رز أسمر + خضار' },
  ],
  kcal: 450,
  kcalNote: { en: 'with rice', ar: 'مع الرز' },
};

const grilledFish: MenuItem = {
  id: 'grilled-fish',
  name: { en: 'Grilled Fish', ar: 'سمك مشوي' },
  price: 19000,
  options: [
    { en: 'French Fries & Lemon Sauce', ar: 'بطاطا مقلية وصوص الليمون' },
    { en: 'Brown Rice + Vegetables', ar: 'رز أسمر + خضار' },
  ],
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
          name: { en: 'Wood-Fired Pizza Napolitano', ar: 'بيتزا نابولي على الحطب' },
          schedule: { en: 'Every Saturday & Tuesday', ar: 'كل سبت وثلاثاء' },
          price: 20000,
        },
        {
          id: 'live-chicken-shawarma',
          name: {
            en: 'Chicken Shawarma with fresh Arabic bread',
            ar: 'شاورما دجاج بالخبز العربي الطازج',
          },
          schedule: { en: 'Every Wednesday', ar: 'كل أربعاء' },
          price: 12000,
        },
        {
          id: 'live-potato-kumpir',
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
          name: {
            en: 'Grilled Chicken Wings with BBQ Sauce',
            ar: 'أجنحة دجاج مشوية بصوص الباربكيو',
          },
          price: 15000,
        },
        {
          id: 'fried-wings-buffalo',
          name: {
            en: 'Fried Chicken Wings with Buffalo Sauce',
            ar: 'أجنحة دجاج مقلية بصوص البافلو',
          },
          price: 15000,
        },
        grilledChickenBreast,
        {
          id: 'nuggets-cheese-fries',
          name: {
            en: 'Chicken Nuggets with Cheese Fries',
            ar: 'ناغتس دجاج مع بطاطا بالجبن',
          },
          price: 15000,
        },
        {
          id: 'chicken-escalope',
          name: {
            en: 'Chicken Escalope with French Fries & Cheese Sauce',
            ar: 'إسكالوب دجاج مع بطاطا مقلية وصوص الجبن',
          },
          price: 17000,
        },
        {
          id: 'lamb-kebab',
          name: {
            en: 'Lamb Kebab with Grilled Vegetables & Spring Onions',
            ar: 'كباب لحم غنم مع خضار مشوية وبصل أخضر',
          },
          price: 22000,
        },
        {
          id: 'chicken-kebab',
          name: {
            en: 'Chicken Kebab with Grilled Vegetables & Spring Onions',
            ar: 'كباب دجاج مع خضار مشوية وبصل أخضر',
          },
          price: 19000,
        },
        grilledFish,
        {
          id: 'iraqi-dish-of-the-day',
          name: {
            en: 'Local Iraqi Dish of the Day with Rice',
            ar: 'طبخة اليوم العراقية مع تمن',
          },
          price: 5000,
        },
        {
          id: 'spanish-tortilla',
          name: {
            en: 'Spanish Tortilla with Diced Chicken',
            ar: 'تورتيلا إسبانية مع قطع الدجاج',
          },
          price: 17000,
        },
        {
          id: 'jacket-potatoes',
          name: {
            en: 'Jacket Potatoes (Tuna, Sweet Corn, Cheese or Chilli Con Carne)',
            ar: 'بطاطا مشوية بقشرها (تونة، ذرة حلوة، جبن أو تشيلي كون كارني)',
          },
          price: 6000,
        },
        {
          id: 'beef-steak',
          name: {
            en: 'Grilled Beef Steak with Pepper Sauce, Fries & Grilled Vegetables',
            ar: 'ستيك لحم بقر مشوي بصوص الفلفل مع بطاطا مقلية وخضار مشوية',
          },
          price: 25000,
        },
        {
          id: 'indian-dhal',
          name: { en: 'Indian Dhal with Rice', ar: 'دال هندي (عدس) مع رز' },
          price: 7000,
        },
        {
          id: 'fish-and-chips',
          name: { en: 'Fish and Chips', ar: 'سمك مقلي مع بطاطا (فيش آند تشيبس)' },
          price: 19000,
        },
        {
          id: 'fried-rice',
          name: {
            en: 'Fried Rice (Chicken, Tuna or Vegetable)',
            ar: 'رز مقلي (دجاج، تونة أو خضار)',
          },
          price: 13000,
        },
        {
          id: 'chicken-curry',
          name: { en: 'Chicken Curry', ar: 'كاري دجاج' },
          price: 13000,
        },
        {
          id: 'lamb-curry',
          name: { en: 'Lamb Curry with Rice', ar: 'كاري لحم غنم مع رز' },
          price: 18000,
        },
        {
          id: 'stir-fried-noodles',
          name: {
            en: 'Stir Fried Noodles (Chicken, Beef or Vegetarian)',
            ar: 'نودلز مقلية (دجاج، لحم بقر أو نباتي)',
          },
          price: 15000,
        },
        {
          id: 'lamb-tikka',
          name: {
            en: 'Lamb Tikka Kebab with Grilled Vegetables',
            ar: 'تكة لحم غنم مع خضار مشوية',
          },
          price: 24000,
        },
        {
          id: 'chicken-tenders',
          name: {
            en: 'Chicken Tenders with French Fries',
            ar: 'أصابع دجاج (تندر) مع بطاطا مقلية',
          },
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
          name: { en: 'Falafel with Tahini Sauce', ar: 'فلافل بصوص الطحينة' },
          price: 4000,
        },
        {
          id: 'chicken-burger',
          name: {
            en: 'Chicken Burger with Fries & Coleslaw',
            ar: 'برغر دجاج مع بطاطا مقلية وكول سلو',
          },
          price: 7000,
        },
        {
          id: 'chicken-fajita',
          name: {
            en: 'Chicken Fajita with Fries & Coleslaw',
            ar: 'فاهيتا دجاج مع بطاطا مقلية وكول سلو',
          },
          price: 16000,
        },
        {
          id: 'steak-baguette',
          name: {
            en: 'Grilled Steak Baguette with Fries & Coleslaw',
            ar: 'باغيت ستيك مشوي مع بطاطا مقلية وكول سلو',
          },
          price: 16000,
        },
        {
          id: 'double-cheeseburger',
          name: {
            en: 'Double Beef Cheeseburger with Fries & Coleslaw',
            ar: 'دبل تشيز برغر لحم مع بطاطا مقلية وكول سلو',
          },
          price: 11000,
        },
        {
          id: 'hotdog',
          name: {
            en: 'Hotdog Sandwich with Fries & Coleslaw',
            ar: 'ساندويتش هوت دوغ مع بطاطا مقلية وكول سلو',
          },
          price: 10000,
        },
        {
          id: 'vegetable-sandwich',
          name: {
            en: 'Vegetable Sandwich with Onion Rings',
            ar: 'ساندويتش خضار مع حلقات البصل',
          },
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
          name: { en: 'Chicken Pasta Alfredo', ar: 'باستا ألفريدو بالدجاج' },
          price: 17000,
        },
        {
          id: 'penne-arrabiata',
          name: { en: 'Penne Arrabiata', ar: 'بيني أرابياتا' },
          price: 12000,
        },
        {
          id: 'spaghetti-bolognese',
          name: { en: 'Spaghetti Bolognese', ar: 'سباغيتي بولونيز' },
          price: 15000,
        },
        {
          id: 'pasta-caponata',
          name: { en: 'Pasta Caponata', ar: 'باستا كابوناتا' },
          price: 15000,
        },
        {
          id: 'vegetable-lasagna',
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
          name: { en: 'Pizza Napolitana', ar: 'بيتزا نابولي' },
          price: 20000,
        },
        {
          id: 'pizza-custom',
          name: {
            en: 'Pizza with your Desired Toppings',
            ar: 'بيتزا بالإضافات حسب اختيارك',
          },
          price: 15000,
        },
        {
          id: 'meat-pie',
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
          name: { en: 'Grilled Vegetables', ar: 'خضار مشوية' },
          price: 3000,
        },
        {
          id: 'side-potatoes',
          name: { en: 'Potatoes to your Liking', ar: 'بطاطا حسب رغبتك' },
          price: 4000,
        },
        {
          id: 'side-french-fries',
          name: { en: 'French Fries', ar: 'بطاطا مقلية' },
          price: 4000,
        },
        {
          id: 'side-green-salad',
          name: { en: 'Green Salad', ar: 'سلطة خضراء' },
          price: 6000,
        },
        {
          id: 'side-coleslaw',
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
        { id: 'shisha-lemon-mint', name: { en: 'Lemon with Mint', ar: 'ليمون ونعناع' }, price: 10000 },
        { id: 'shisha-english', name: { en: 'English', ar: 'إنكليزي' }, price: 10000 },
        { id: 'shisha-gum-mint', name: { en: 'Gum with Mint', ar: 'علكة ونعناع' }, price: 10000 },
        { id: 'shisha-mix-fruit', name: { en: 'Mix Fruit', ar: 'فواكه مشكلة' }, price: 10000 },
        { id: 'shisha-double-apple', name: { en: 'Double Apple', ar: 'تفاحتين' }, price: 10000 },
      ],
    },
    {
      id: 'beverages',
      name: { en: 'Beverages', ar: 'المشروبات' },
      icon: 'coffee',
      items: [
        { id: 'tea', name: { en: 'Tea', ar: 'شاي' }, price: 2000 },
        { id: 'water', name: { en: 'Water', ar: 'ماء' }, price: 1000 },
        { id: 'soft-drink', name: { en: 'Soft Drink', ar: 'مشروب غازي' }, price: 1000 },
        { id: 'rani-juice', name: { en: 'Rani Juice', ar: 'عصير راني' }, price: 1500 },
        { id: 'turkish-coffee', name: { en: 'Turkish Coffee', ar: 'قهوة تركية' }, price: 3000 },
        { id: 'cappuccino', name: { en: 'Cappuccino', ar: 'كابتشينو' }, price: 6000 },
        { id: 'espresso', name: { en: 'Espresso', ar: 'إسبريسو' }, price: 3000 },
        { id: 'black-coffee', name: { en: 'Black Coffee', ar: 'قهوة سوداء' }, price: 2000 },
      ],
    },
    {
      id: 'fresh-juice',
      name: { en: 'Fresh Juice', ar: 'العصائر الطبيعية' },
      icon: 'juice',
      items: [
        { id: 'orange-juice', name: { en: 'Fresh Orange Juice', ar: 'عصير برتقال طازج' }, price: 5000 },
        { id: 'lemon-juice', name: { en: 'Fresh Lemon Juice', ar: 'عصير ليمون طازج' }, price: 5000 },
        { id: 'carrot-juice', name: { en: 'Fresh Carrot Juice', ar: 'عصير جزر طازج' }, price: 5000 },
        { id: 'fruit-platter', name: { en: 'Fruit Platter', ar: 'طبق فواكه' }, price: 10000 },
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
          name: { en: 'Lean Grilled Beef', ar: 'لحم بقر مشوي قليل الدهن' },
          description: { en: 'Roasted Potatoes + Salad', ar: 'بطاطا مشوية بالفرن + سلطة' },
          kcal: 500,
          price: 15000,
        },
        grilledFish,
        {
          id: 'tuna-wholegrain',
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
          name: { en: 'Grilled Chicken Salad', ar: 'سلطة دجاج مشوي' },
          kcal: 300,
          price: 6000,
        },
        {
          id: 'quinoa-bowl',
          name: { en: 'Quinoa Vegetable Bowl', ar: 'طبق كينوا بالخضار' },
          kcal: 280,
          price: 7000,
        },
        {
          id: 'boiled-eggs-veg',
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
          name: { en: 'Beetroot & Ginger Juice', ar: 'عصير شوندر وزنجبيل' },
          price: 4000,
        },
        { id: 'green-tea', name: { en: 'Green Tea', ar: 'شاي أخضر' }, price: 1500 },
        {
          id: 'passion-mojito',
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
        { id: 'protein-shake', name: { en: 'Protein Shake', ar: 'بروتين شيك' }, price: 5000 },
        {
          id: 'banana-pb',
          name: { en: 'Banana & Peanut Butter', ar: 'موز وزبدة الفول السوداني' },
          price: 4500,
        },
        {
          id: 'strawberry-oat',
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
