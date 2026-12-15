export interface ProductionJob {

  recipeIndex: number; // מספר מתכון במבנה
  startedAt: number;   //שעת התחלת העבודה
  finishesAt: number;  // שעת סיום העבודה
  notified: boolean;   //האם הוצגה הודעה למשתמש בסיום
}