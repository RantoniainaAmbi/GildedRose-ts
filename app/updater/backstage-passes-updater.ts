import type { Item } from '../gilded-rose';
import { AbstractItemUpdater } from './abstract-item-updater';

export class BackstagePassesUpdater extends AbstractItemUpdater {
  public update(item: Item): void {
    if (item.sellIn <= 0) {
      item.quality = 0;
      item.sellIn -= 1;
      return;
    }

    let increase = 1;
    if (item.sellIn < 11) {
      increase += 1;
    }
    if (item.sellIn < 6) {
      increase += 1;
    }

    this.increaseQuality(item, increase);
    item.sellIn -= 1;
  }
}
