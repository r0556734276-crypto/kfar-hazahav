import { Inventory } from './item.model';

export interface Order {
  id: string;        //מזהה ההזמנה
  customer: string;  //שם הלקוח
  items: Inventory;  //המוצרים המבוקשים
  coins: number;     //שכר במטבעות
  xp: number;        //נקודות נסיון
  fresh?: boolean;  //הזמנה חדשה שטרם נצפתה.
}