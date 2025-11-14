export interface FormData {
  firstName: string;
  lastName: string;
  subject: string;
  email: string;
  phone: string;
  message: string;
}

export interface FormErrors {
  firstName?: string;
  lastName?: string;
  subject?: string;
  email?: string;
  phone?: string;
  message?: string;
  captcha?: string;
}
