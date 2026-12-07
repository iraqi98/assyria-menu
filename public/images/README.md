# صور أصناف المنيو | Menu item images

## الطريقة
1. سمِّ الصورة باسم **id الصنف** بالضبط (من الجدول تحت)، مثلاً: `lamb-kebab.webp`
2. حطها بهذا المجلد: `public/images/`
3. بملف `src/data/menu.ts` أضف للصنف نفسه السطر:
   ```ts
   image: '/images/lamb-kebab.webp',
   ```
   الأصناف اللي ما عدها `image` تبقى تعرض أيقونة القسم (placeholder).
4. ولّد الصورة المصغّرة للبطاقة: `python scripts/make-thumbs.py` (تسوي `lamb-kebab-thumb.webp` بمقاس 176×176، أقل من 10KB).
   البطاقة تحمّل المصغّرة بس، والصورة الكاملة 800px تتحمّل لما تنفتح نافذة الصورة.
   المسار يُضاف له مسار الموقع تلقائياً (`/assyria-menu/` على github.io أو `/` على الدومين)، فلا تكتب `assyria-menu` بنفسك.

## المواصفات المقترحة
- الصيغة: **WebP** (أو JPG) — أخف للموبايل.
- المقاس: مربع **800×800** بكسل (للنافذة؛ البطاقة 88×88 تستخدم النسخة المصغّرة `-thumb`).
- الحجم: أقل من **120KB** للصورة (جودة WebP 80).
- سجّل مصدر كل صورة بـ `CREDITS.md`.
- أحرف صغيرة وبدون مسافات — لازم يطابق الـ id حرفياً.

> ملاحظة: "صدر دجاج مشوي" و"سمك مشوي" صنف موحد يظهر بتبويبين. صورة `<id>.webp` للمطعم (مع بطاطا)، و`<id>-healthy.webp` للتبويب الصحي (رز + خضار) عبر الحقل `healthyImage`.

## المطعم | Restaurant

### الطهي المباشر | Live Station

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `live-pizza-napolitano.webp` | بيتزا نابولي على الحطب | Wood-Fired Pizza Napolitano |
| `live-chicken-shawarma.webp` | شاورما دجاج | Chicken Shawarma |
| `live-potato-kumpir.webp` | بطاطا كومبير | Potato Kumpir |

### الأطباق الرئيسية | Main Courses

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `grilled-wings-bbq.webp` | أجنحة دجاج مشوية | Grilled Chicken Wings |
| `fried-wings-buffalo.webp` | أجنحة دجاج مقلية | Fried Chicken Wings |
| `grilled-chicken-breast.webp` | صدر دجاج مشوي | Grilled Chicken Breast |
| `nuggets-cheese-fries.webp` | ناغتس دجاج | Chicken Nuggets |
| `chicken-escalope.webp` | إسكالوب دجاج | Chicken Escalope |
| `lamb-kebab.webp` | كباب لحم غنم | Lamb Kebab |
| `chicken-kebab.webp` | كباب دجاج | Chicken Kebab |
| `grilled-fish.webp` | سمك مشوي | Grilled Fish |
| `iraqi-dish-of-the-day.webp` | طبخة اليوم العراقية | Local Iraqi Dish of the Day |
| `spanish-tortilla.webp` | تورتيلا إسبانية | Spanish Tortilla |
| `jacket-potatoes.webp` | بطاطا مشوية بقشرها | Jacket Potatoes |
| `beef-steak.webp` | ستيك لحم بقر مشوي | Grilled Beef Steak |
| `indian-dhal.webp` | دال هندي (عدس) | Indian Dhal |
| `fish-and-chips.webp` | سمك مقلي مع بطاطا (فيش آند تشيبس) | Fish and Chips |
| `fried-rice.webp` | رز مقلي | Fried Rice |
| `chicken-curry.webp` | كاري دجاج | Chicken Curry |
| `lamb-curry.webp` | كاري لحم غنم | Lamb Curry |
| `stir-fried-noodles.webp` | نودلز مقلية | Stir Fried Noodles |
| `lamb-tikka.webp` | تكة لحم غنم | Lamb Tikka Kebab |
| `chicken-tenders.webp` | أصابع دجاج (تندر) | Chicken Tenders |

### ساندويتش | Sandwiches

| اسم الملف (id) | الصنف | Item |
|---|---|---|
| `falafel.webp` | فلافل | Falafel |
| `chicken-burger.webp` | برغر دجاج | Chicken Burger |
| `chicken-fajita.webp` | فاهيتا دجاج | Chicken Fajita |
| `steak-baguette.webp` | باغيت ستيك مشوي | Grilled Steak Baguette |
| `double-cheeseburger.webp` | دبل تشيز برغر لحم | Double Beef Cheeseburger |
| `hotdog.webp` | ساندويتش هوت دوغ | Hotdog Sandwich |
| `vegetable-sandwich.webp` | ساندويتش خضار | Vegetable Sandwich |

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

