# صور أصناف المنيو | Menu item images

## الطريقة
1. الصور بمجلد `public/images/items/` باسم رقمها: `01.webp` … `73.webp` (الرقم 63 ماكو، لأن السمك المشوي بتبويب الصحي يستخدم `grilled-fish-healthy.webp`).
2. بملف `src/data/menu.ts` كل صنف يأشر على صورته:
   ```ts
   image: '/images/items/09.webp',
   ```
   الأصناف اللي ما عدها `image` تعرض أيقونة placeholder.
3. ولّد الصورة المصغّرة للبطاقة: `python scripts/make-thumbs.py` (تسوي `09-thumb.webp` بنفس المجلد، 176×176، أقل من 10KB).
   البطاقة تحمّل المصغّرة بس، والصورة الكاملة تتحمّل لما تنفتح نافذة الصورة.
   المسار يُضاف له مسار الموقع تلقائياً (`/assyria-menu/` على github.io أو `/` على الدومين)، فلا تكتب `assyria-menu` بنفسك.
4. إذا الصورة ما تحملت، البطاقة والنافذة تعرض الأيقونة بدالها.

## المواصفات
- الصيغة: **WebP**، المقاس **1200×800** (نسبة 3:2).
- سجّل مصدر كل صورة بـ `CREDITS.md`.

> "صدر دجاج مشوي" و"سمك مشوي" صنف موحد يظهر بتبويبين: الصورة بـ `image` للمطعم، وبـ `healthyImage` للتبويب الصحي.

## الصور حسب الرقم

| الملف | id الصنف | الصنف | Item |
|---|---|---|---|
| `01.webp` | `live-pizza-napolitano` | بيتزا نابولي على الحطب | Wood-Fired Pizza Napolitano |
| `02.webp` | `live-chicken-shawarma` | شاورما دجاج | Chicken Shawarma |
| `03.webp` | `live-potato-kumpir` | بطاطا كومبير | Potato Kumpir |
| `04.webp` | `grilled-wings-bbq` | أجنحة دجاج مشوية | Grilled Chicken Wings |
| `05.webp` | `fried-wings-buffalo` | أجنحة دجاج مقلية | Fried Chicken Wings |
| `06.webp` | `grilled-chicken-breast` | صدر دجاج مشوي | Grilled Chicken Breast |
| `07.webp` | `nuggets-cheese-fries` | ناغتس دجاج | Chicken Nuggets |
| `08.webp` | `chicken-escalope` | إسكالوب دجاج | Chicken Escalope |
| `09.webp` | `lamb-kebab` | كباب لحم غنم | Lamb Kebab |
| `10.webp` | `chicken-kebab` | كباب دجاج | Chicken Kebab |
| `11.webp` | `grilled-fish` | سمك مشوي | Grilled Fish |
| `12.webp` | `iraqi-dish-of-the-day` | طبخة اليوم العراقية | Local Iraqi Dish of the Day |
| `13.webp` | `spanish-tortilla` | تورتيلا إسبانية | Spanish Tortilla |
| `14.webp` | `jacket-potatoes` | بطاطا مشوية بقشرها | Jacket Potatoes |
| `15.webp` | `beef-steak` | ستيك لحم بقر مشوي | Grilled Beef Steak |
| `16.webp` | `indian-dhal` | دال هندي (عدس) | Indian Dhal |
| `17.webp` | `fish-and-chips` | سمك مقلي مع بطاطا (فيش آند تشيبس) | Fish and Chips |
| `18.webp` | `fried-rice` | رز مقلي | Fried Rice |
| `19.webp` | `chicken-curry` | كاري دجاج | Chicken Curry |
| `20.webp` | `lamb-curry` | كاري لحم غنم | Lamb Curry |
| `21.webp` | `stir-fried-noodles` | نودلز مقلية | Stir Fried Noodles |
| `22.webp` | `lamb-tikka` | تكة لحم غنم | Lamb Tikka Kebab |
| `23.webp` | `chicken-tenders` | أصابع دجاج (تندر) | Chicken Tenders |
| `24.webp` | `falafel` | فلافل | Falafel |
| `25.webp` | `chicken-burger` | برغر دجاج | Chicken Burger |
| `26.webp` | `chicken-fajita` | فاهيتا دجاج | Chicken Fajita |
| `27.webp` | `steak-baguette` | باغيت ستيك مشوي | Grilled Steak Baguette |
| `28.webp` | `double-cheeseburger` | دبل تشيز برغر لحم | Double Beef Cheeseburger |
| `29.webp` | `hotdog` | ساندويتش هوت دوغ | Hotdog Sandwich |
| `30.webp` | `vegetable-sandwich` | ساندويتش خضار | Vegetable Sandwich |
| `31.webp` | `chicken-alfredo` | باستا ألفريدو بالدجاج | Chicken Pasta Alfredo |
| `32.webp` | `penne-arrabiata` | بيني أرابياتا | Penne Arrabiata |
| `33.webp` | `spaghetti-bolognese` | سباغيتي بولونيز | Spaghetti Bolognese |
| `34.webp` | `pasta-caponata` | باستا كابوناتا | Pasta Caponata |
| `35.webp` | `vegetable-lasagna` | لازانيا خضار | Vegetable Lasagna |
| `36.webp` | `pizza-napolitana` | بيتزا نابولي | Pizza Napolitana |
| `37.webp` | `pizza-custom` | بيتزا بالإضافات حسب اختيارك | Pizza with your Desired Toppings |
| `38.webp` | `meat-pie` | فطيرة لحم | Meat Pie |
| `39.webp` | `side-grilled-vegetables` | خضار مشوية | Grilled Vegetables |
| `40.webp` | `side-potatoes` | بطاطا حسب رغبتك | Potatoes to your Liking |
| `41.webp` | `side-french-fries` | بطاطا مقلية | French Fries |
| `42.webp` | `side-green-salad` | سلطة خضراء | Green Salad |
| `43.webp` | `side-coleslaw` | كول سلو | Coleslaw |
| `44.webp` | `tea` | شاي | Tea |
| `45.webp` | `water` | ماء | Water |
| `46.webp` | `soft-drink` | مشروب غازي | Soft Drink |
| `47.webp` | `rani-juice` | عصير راني | Rani Juice |
| `48.webp` | `turkish-coffee` | قهوة تركية | Turkish Coffee |
| `49.webp` | `cappuccino` | كابتشينو | Cappuccino |
| `50.webp` | `espresso` | إسبريسو | Espresso |
| `51.webp` | `black-coffee` | قهوة سوداء | Black Coffee |
| `52.webp` | `orange-juice` | عصير برتقال طازج | Fresh Orange Juice |
| `53.webp` | `lemon-juice` | عصير ليمون طازج | Fresh Lemon Juice |
| `54.webp` | `carrot-juice` | عصير جزر طازج | Fresh Carrot Juice |
| `55.webp` | `fruit-platter` | طبق فواكه | Fruit Platter |
| `56.webp` | `shisha-lemon-mint` | ليمون ونعناع | Lemon with Mint |
| `57.webp` | `shisha-english` | إنكليزي | English |
| `58.webp` | `shisha-gum-mint` | علكة ونعناع | Gum with Mint |
| `59.webp` | `shisha-mix-fruit` | فواكه مشكلة | Mix Fruit |
| `60.webp` | `shisha-double-apple` | تفاحتين | Double Apple |
| `61.webp` | `grilled-chicken-breast (Healthy)` | صدر دجاج مشوي | Grilled Chicken Breast |
| `62.webp` | `lean-grilled-beef` | لحم بقر مشوي قليل الدهن | Lean Grilled Beef |
| `64.webp` | `tuna-wholegrain` | تونة مع خبز الحبوب الكاملة | Tuna & Whole-Grain Bread |
| `65.webp` | `grilled-chicken-salad` | سلطة دجاج مشوي | Grilled Chicken Salad |
| `66.webp` | `quinoa-bowl` | طبق كينوا بالخضار | Quinoa Vegetable Bowl |
| `67.webp` | `boiled-eggs-veg` | بيض مسلوق مع خضار | Boiled Eggs & Vegetables |
| `68.webp` | `beetroot-ginger` | عصير شوندر وزنجبيل | Beetroot & Ginger Juice |
| `69.webp` | `green-tea` | شاي أخضر | Green Tea |
| `70.webp` | `passion-mojito` | موهيتو باشن فروت | Passion Fruit Mojito |
| `71.webp` | `protein-shake` | بروتين شيك | Protein Shake |
| `72.webp` | `banana-pb` | موز وزبدة الفول السوداني | Banana & Peanut Butter |
| `73.webp` | `strawberry-oat` | سموذي فراولة وشوفان | Strawberry & Oat Smoothie |
