export interface User {
  id: number;  //מזהה בDB
  name: string;  //שם
  email: string;  //אימייל
}

/** מה שולחים לשרת בהרשמה */
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

/** מה שולחים לשרת בכניסה */
export interface LoginRequest {
  email: string;
  password: string;
}

// מה שהשרת מחזיר אחרי הרשמה או כניסה מוצלחת.
export interface AuthResponse {
  token: string;
  user: User;
}
