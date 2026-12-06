import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './abstract-item-updater';

export class NormalItemUpdater extends AbstractItemUpdater {
  public update(item: Item): void {
    this.decreaseQuality(item, item.sellIn <= 0 ? 2 : 1);
    item.sellIn -= 1;
  }
}
