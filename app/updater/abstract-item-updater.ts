import type { Item } from '../gilded-rose';
import type { ItemUpdater } from './item-updater';

export abstract class AbstractItemUpdater implements ItemUpdater {
  public abstract update(item: Item): void;

  protected increaseQuality(item: Item, amount = 1): void {
    item.quality = Math.min(50, item.quality + amount);
  }

  protected decreaseQuality(item: Item, amount = 1): void {
    item.quality = Math.max(0, item.quality - amount);
  }
}
