import type { MenuItem } from '../data/menu';

/**
 * What a shared item shows in the current tab. In the Healthy tab, `healthyImage` and
 * `healthyDescription` replace the restaurant photo and the description + side options.
 */
export function forTab(item: MenuItem, healthy: boolean) {
  const healthyText = healthy ? item.healthyDescription : undefined;
  return {
    image: (healthy && item.healthyImage) || item.image,
    description: healthyText ?? item.description,
    options: healthyText ? undefined : item.options,
  };
}
