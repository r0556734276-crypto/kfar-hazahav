import { ItemId } from './item.model';

export type CropId = 'corn' | 'wheat' | 'peanut';  //מזהה שדה. שלושה שדות בלבד.
//הגדרה של שדה אחד
export interface Crop {

  name: string;         //שם השדה במלואו, למשל "שדה התירס"
  shortName: string;    // שם שדה קצר
  item: ItemId;         //הפריט שמתקבל בקציר
  seed: ItemId;         //הזרע שצריך כדי לזרוע בשדה הזה
  growSeconds: number;  //מספר שניות בגידול עד להבשלה.
  yieldPerPlot: number; //יחידות קציר של חלקה אחת
  x: number;            //מיקום השדה בעמודה במפה
  y: number;            //מיקום השדה בשורה במפה
  width: number;        //רוחב השדה בחלקות
  depth: number;        // עומק השדה בחלקות
  messages: CropMessages;  //הודעות על מצב היבול
}

// הודעות של שדה.
export interface CropMessages {
  ripe: string;          //כשהחלקות בשלות, למשל "התירס בשל!"
  growing: string;       //כשלוחצים על חלקה שעדיין גדלה, למשל "התירס עוד גדל"
  ripeAdjective: string; //תואר לפריט בשל, למשל "תירס בשל"
  whereItGoes: string;   //כותרת הסעיף שמראה לאן הגידול הולך, למשל "לאן התירס הולך?"
}

//שלבי גידול לחלקה אחת
export type PlotStage = 'empty' | 'sprout' | 'growing' | 'ripe';