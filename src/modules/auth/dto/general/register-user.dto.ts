export class RegisterUserDto {
  email: string;
  name: string;
  password?: string;
  provider?: string;
  providerId?: string;
  isEmailVerified?: boolean;
}
