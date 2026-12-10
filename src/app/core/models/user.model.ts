export interface User {
  id: number;  //מזהה בDB
  name: string;  
  email: string; 
}

/** מה שולחים לשרת בכניסה */
export interface LoginRequest {
  email: string;
  password: string;
}

/** מה שולחים לשרת בהרשמה */
export interface RegisterRequest extends LoginRequest {
  name: string;
}

// מה שהשרת מחזיר אחרי הרשמה או כניסה מוצלחת.
export interface AuthResponse {
  token: string;
  user: User;
}
