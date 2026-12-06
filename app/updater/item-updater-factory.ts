import type { Item } from '../gilded-rose';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassesUpdater } from './backstage-passes-updater';
import { ConjuredUpdater } from './conjured-updater';
import type { ItemUpdater } from './item-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

export class ItemUpdaterFactory {
  public create(item: Item): ItemUpdater {
    switch (item.name) {
      case 'Aged Brie':
        return new AgedBrieUpdater();
      case 'Sulfuras, Hand of Ragnaros':
        return new SulfurasUpdater();
      case 'Backstage passes to a TAFKAL80ETC concert':
        return new BackstagePassesUpdater();
      case 'Conjured Mana Cake':
        return new ConjuredUpdater();
      default:
        return new NormalItemUpdater();
    }
  }
}
