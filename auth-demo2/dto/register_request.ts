export class RegisterRequest {
    name: string;
    email: string;
    password: string;

    constructor(name: string, email: string, password: string) {
        this.name = name;
        this.email = email;
        this.password = password;
    }

    static from(request: object): RegisterRequest {
        const { name, email, password } = request as Record<string, string>;;
        return new RegisterRequest(name, email, password)
    }
}

