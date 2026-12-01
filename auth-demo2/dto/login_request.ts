export class LoginRequest {
    email: string;
    password: string;

    constructor(name: string, password: string) {
        this.email = name;
        this.password = password;
    }

    static from(request: object): LoginRequest {
        const { email, password } = request as Record<string, string>;;
        return new LoginRequest(email, password);
    }
}