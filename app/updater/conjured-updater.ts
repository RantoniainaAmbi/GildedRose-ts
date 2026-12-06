import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './abstract-item-updater';

export class ConjuredUpdater extends AbstractItemUpdater {
  public update(item: Item): void {
    this.decreaseQuality(item, item.sellIn <= 0 ? 4 : 2);
    item.sellIn -= 1;
  }
}
