import {
  Citrus,
  Coffee,
  CupSoda,
  Flame,
  GlassWater,
  Leaf,
  Pizza,
  Salad,
  Sandwich,
  Soup,
  UtensilsCrossed,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import type { IconKey } from '../../data/menu';

export const categoryIcons: Record<IconKey, LucideIcon> = {
  flame: Flame,
  utensils: UtensilsCrossed,
  sandwich: Sandwich,
  pasta: Soup,
  pizza: Pizza,
  salad: Salad,
  shisha: Wind,
  coffee: Coffee,
  juice: Citrus,
  leaf: Leaf,
  drink: GlassWater,
  shake: CupSoda,
};
