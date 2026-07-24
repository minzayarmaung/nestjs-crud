export declare class UsersService {
    private users;
    findAll(role?: 'ADMIN' | 'HR' | 'QA'): {
        id: number;
        name: string;
        email: string;
        role: string;
    }[];
}
