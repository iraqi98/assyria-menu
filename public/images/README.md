# صور أصناف المنيو | Menu item images

## الطريقة
1. سمِّ الصورة باسم **id الصنف** بالضبط (من الجدول تحت)، مثلاً: `lamb-kebab.webp`
2. حطها بهذا المجلد: `public/images/`
3. بملف `src/data/menu.ts` أضف للصنف نفسه السطر:
   ```ts
   image: '/images/lamb-kebab.webp',
   ```
   الأصناف اللي ما عدها `image` تبقى تعرض أيقونة القسم (placeholder).
   المسار يُضاف له مسار الموقع تلقائياً (`/assyria-menu/` على github.io أو `/` على الدومين)، فلا تكتب `assyria-menu` بنفسك.

## المواصفات المقترحة
- الصيغة: **WebP** (أو JPG) — أخف للموبايل.
- المقاس: مربع **800×800** بكسل (تنعرض 64×64 بالبطاقة، والمقاس الأكبر للشاشات عالية الدقة).
- الحجم: أقل من **120KB** للصورة (جودة WebP 80).
- سجّل مصدر كل صورة بـ `CREDITS.md`.
- أحرف صغيرة وبدون مسافات — لازم يطابق الـ id حرفياً.

> ملاحظة: "صدر دجاج مشوي" و"سمك مشوي" صنف موحد يظهر بتبويبين. صورة `<id>.webp` للمطعم (مع بطاطا)، و`<id>-healthy.webp` للتبويب الصحي (رز + خضار) عبر الحقل `healthyImage`.

## المطعم | Restaurant

### الطهي المباشر | Live Station

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `live-pizza-napolitano.webp` | بيتزا نابولي على الحطب | Wood-Fired Pizza Napolitano |
| `live-chicken-shawarma.webp` | شاورما دجاج بالخبز العربي الطازج | Chicken Shawarma with fresh Arabic bread |
| `live-potato-kumpir.webp` | بطاطا كومبير | Potato Kumpir |

### الأطباق الرئيسية | Main Courses

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `grilled-wings-bbq.webp` | أجنحة دجاج مشوية بصوص الباربكيو | Grilled Chicken Wings with BBQ Sauce |
| `fried-wings-buffalo.webp` | أجنحة دجاج مقلية بصوص البافلو | Fried Chicken Wings with Buffalo Sauce |
| `grilled-chicken-breast.webp` | صدر دجاج مشوي | Grilled Chicken Breast |
| `nuggets-cheese-fries.webp` | ناغتس دجاج مع بطاطا بالجبن | Chicken Nuggets with Cheese Fries |
| `chicken-escalope.webp` | إسكالوب دجاج مع بطاطا مقلية وصوص الجبن | Chicken Escalope with French Fries & Cheese Sauce |
| `lamb-kebab.webp` | كباب لحم غنم مع خضار مشوية وبصل أخضر | Lamb Kebab with Grilled Vegetables & Spring Onions |
| `chicken-kebab.webp` | كباب دجاج مع خضار مشوية وبصل أخضر | Chicken Kebab with Grilled Vegetables & Spring Onions |
| `grilled-fish.webp` | سمك مشوي | Grilled Fish |
| `iraqi-dish-of-the-day.webp` | طبخة اليوم العراقية مع تمن | Local Iraqi Dish of the Day with Rice |
| `spanish-tortilla.webp` | تورتيلا إسبانية مع قطع الدجاج | Spanish Tortilla with Diced Chicken |
| `jacket-potatoes.webp` | بطاطا مشوية بقشرها (تونة، ذرة حلوة، جبن أو تشيلي كون كارني) | Jacket Potatoes (Tuna, Sweet Corn, Cheese or Chilli Con Carne) |
| `beef-steak.webp` | ستيك لحم بقر مشوي بصوص الفلفل مع بطاطا مقلية وخضار مشوية | Grilled Beef Steak with Pepper Sauce, Fries & Grilled Vegetables |
| `indian-dhal.webp` | دال هندي (عدس) مع رز | Indian Dhal with Rice |
| `fish-and-chips.webp` | سمك مقلي مع بطاطا (فيش آند تشيبس) | Fish and Chips |
| `fried-rice.webp` | رز مقلي (دجاج، تونة أو خضار) | Fried Rice (Chicken, Tuna or Vegetable) |
| `chicken-curry.webp` | كاري دجاج | Chicken Curry |
| `lamb-curry.webp` | كاري لحم غنم مع رز | Lamb Curry with Rice |
| `stir-fried-noodles.webp` | نودلز مقلية (دجاج، لحم بقر أو نباتي) | Stir Fried Noodles (Chicken, Beef or Vegetarian) |
| `lamb-tikka.webp` | تكة لحم غنم مع خضار مشوية | Lamb Tikka Kebab with Grilled Vegetables |
| `chicken-tenders.webp` | أصابع دجاج (تندر) مع بطاطا مقلية | Chicken Tenders with French Fries |

### ساندويتش | Sandwiches

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `falafel.webp` | فلافل بصوص الطحينة | Falafel with Tahini Sauce |
| `chicken-burger.webp` | برغر دجاج مع بطاطا مقلية وكول سلو | Chicken Burger with Fries & Coleslaw |
| `chicken-fajita.webp` | فاهيتا دجاج مع بطاطا مقلية وكول سلو | Chicken Fajita with Fries & Coleslaw |
| `steak-baguette.webp` | باغيت ستيك مشوي مع بطاطا مقلية وكول سلو | Grilled Steak Baguette with Fries & Coleslaw |
| `double-cheeseburger.webp` | دبل تشيز برغر لحم مع بطاطا مقلية وكول سلو | Double Beef Cheeseburger with Fries & Coleslaw |
| `hotdog.webp` | ساندويتش هوت دوغ مع بطاطا مقلية وكول سلو | Hotdog Sandwich with Fries & Coleslaw |
| `vegetable-sandwich.webp` | ساندويتش خضار مع حلقات البصل | Vegetable Sandwich with Onion Rings |

### الباستا | Pasta

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `chicken-alfredo.webp` | باستا ألفريدو بالدجاج | Chicken Pasta Alfredo |
| `penne-arrabiata.webp` | بيني أرابياتا | Penne Arrabiata |
| `spaghetti-bolognese.webp` | سباغيتي بولونيز | Spaghetti Bolognese |
| `pasta-caponata.webp` | باستا كابوناتا | Pasta Caponata |
| `vegetable-lasagna.webp` | لازانيا خضار | Vegetable Lasagna |

### البيتزا | Pizza

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `pizza-napolitana.webp` | بيتزا نابولي | Pizza Napolitana |
| `pizza-custom.webp` | بيتزا بالإضافات حسب اختيارك | Pizza with your Desired Toppings |
| `meat-pie.webp` | فطيرة لحم | Meat Pie |

### الأطباق الجانبية | Sides

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `side-grilled-vegetables.webp` | خضار مشوية | Grilled Vegetables |
| `side-potatoes.webp` | بطاطا حسب رغبتك | Potatoes to your Liking |
| `side-french-fries.webp` | بطاطا مقلية | French Fries |
| `side-green-salad.webp` | سلطة خضراء | Green Salad |
| `side-coleslaw.webp` | كول سلو | Coleslaw |

### الأراكيل | Shisha

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `shisha-lemon-mint.webp` | ليمون ونعناع | Lemon with Mint |
| `shisha-english.webp` | إنكليزي | English |
| `shisha-gum-mint.webp` | علكة ونعناع | Gum with Mint |
| `shisha-mix-fruit.webp` | فواكه مشكلة | Mix Fruit |
| `shisha-double-apple.webp` | تفاحتين | Double Apple |

### المشروبات | Beverages

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `tea.webp` | شاي | Tea |
| `water.webp` | ماء | Water |
| `soft-drink.webp` | مشروب غازي | Soft Drink |
| `rani-juice.webp` | عصير راني | Rani Juice |
| `turkish-coffee.webp` | قهوة تركية | Turkish Coffee |
| `cappuccino.webp` | كابتشينو | Cappuccino |
| `espresso.webp` | إسبريسو | Espresso |
| `black-coffee.webp` | قهوة سوداء | Black Coffee |

### العصائر الطبيعية | Fresh Juice

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `orange-juice.webp` | عصير برتقال طازج | Fresh Orange Juice |
| `lemon-juice.webp` | عصير ليمون طازج | Fresh Lemon Juice |
| `carrot-juice.webp` | عصير جزر طازج | Fresh Carrot Juice |
| `fruit-platter.webp` | طبق فواكه | Fruit Platter |

## صحي | Healthy

### وجبات رئيسية | Main Meals

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `grilled-chicken-breast.webp` | صدر دجاج مشوي | Grilled Chicken Breast _(نفس الصورة أعلاه)_ |
| `lean-grilled-beef.webp` | لحم بقر مشوي قليل الدهن | Lean Grilled Beef |
| `grilled-fish.webp` | سمك مشوي | Grilled Fish _(نفس الصورة أعلاه)_ |
| `tuna-wholegrain.webp` | تونة مع خبز الحبوب الكاملة | Tuna & Whole-Grain Bread |

### وجبات خفيفة | Light Meals

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `grilled-chicken-salad.webp` | سلطة دجاج مشوي | Grilled Chicken Salad |
| `quinoa-bowl.webp` | طبق كينوا بالخضار | Quinoa Vegetable Bowl |
| `boiled-eggs-veg.webp` | بيض مسلوق مع خضار | Boiled Eggs & Vegetables |

### مشروبات صحية | Healthy Drinks

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `beetroot-ginger.webp` | عصير شوندر وزنجبيل | Beetroot & Ginger Juice |
| `green-tea.webp` | شاي أخضر | Green Tea |
| `passion-mojito.webp` | موهيتو باشن فروت | Passion Fruit Mojito |

### سموذي وشيك | Smoothies & Shakes

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `protein-shake.webp` | بروتين شيك | Protein Shake |
| `banana-pb.webp` | موز وزبدة الفول السوداني | Banana & Peanut Butter |
| `strawberry-oat.webp` | سموذي فراولة وشوفان | Strawberry & Oat Smoothie |

