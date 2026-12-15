import { Recipe } from './recipe.model';

//מזהה מבנה. שבעה מבנים בלבד.
export type BuildingId =
  | 'mill'| 'bakery'| 'dairy'| 'factory'
  | 'barn'| 'goats'| 'coop';

export interface Building {
  name: string;         //שם המבנה
  icon: string;         //אייקון המבנה
  description: string;  //תיאור המבנה
  isAnimal?: boolean;   //האם זה מבנה חיות
  recipes: Recipe[];    //רשימת המתכונים של המבנה
}
