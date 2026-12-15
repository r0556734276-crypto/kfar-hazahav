export type ItemId =
  | 'corn'| 'wheat' | 'peanut'
  | 'milk'| 'goatmilk'| 'eggs'
  | 'flour'| 'cornmeal'| 'feed'
  | 'bread'| 'cornbread'| 'cake'
  | 'yogurt'| 'cheese' | 'goatcheese'
  | 'popcorn' | 'snack'
  | 'seed_corn'| 'seed_wheat'| 'seed_peanut';

export interface Item {
  name: string;  //שם הפריט */
  icon: string;  //אייקון
  price?: number;//מחיר  מכירה
  buy?: number;  //מחיר קנייה
}

//מלאי מכל פריט
export type Inventory = Partial<Record<ItemId, number>>;