import { Inventory, ItemId } from './item.model';

export interface Recipe {

  output: ItemId;    //הפריט שמתקבל בסוף
  amount: number;    //כמה יחידות מהפריט מתקבלות. למשל 2 ליטר חלב */
  inputs: Inventory; //מה צריך כדי להתחיל, ובאילו כמויות. למשל: { corn: 2 } = שני תירסים. החומרים יורדים מהמלאי ברגע שמתחילים את העבודה.
  seconds: number;   //כמה שניות לוקחת העבודה
  label?: string;   //שם מותאם לכפתור. אופציונלי. למשל במבני החיות: "האכלת הפרות" במקום להציג את שם המוצר.
}