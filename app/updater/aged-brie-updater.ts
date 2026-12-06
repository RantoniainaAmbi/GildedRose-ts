import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './abstract-item-updater';

export class AgedBrieUpdater extends AbstractItemUpdater {
  public update(item: Item): void {
    this.increaseQuality(item, item.sellIn <= 0 ? 2 : 1);
    item.sellIn -= 1;
  }
}
