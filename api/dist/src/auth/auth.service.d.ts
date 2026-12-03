export declare class AuthService {
    register(body: any): Promise<any>;
    login(body: any): Promise<{
        access_token: string;
    }>;
}
