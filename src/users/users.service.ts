import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        {
            id: 1,
            name: 'John Doe',
            email: 'johndoe@gmail.com',
            role: 'ADMIN'
        },

        {
            id: 2,
            name: 'Johnny',
            email: 'johnny@gmail.com',
            role: 'HR'
        },

        {
            id: 3,
            name: 'David',
            email: 'david@gmail.com',
            role: 'QA'
        },

        {
            id: 4,
            name: 'Michael',
            email: 'michael@gmail.com',
            role: 'HR'
        }
    ]

    findAll(role?: 'ADMIN' | 'HR' | 'QA'){
        if(role){
            return this.users.filter(user => user.role === role);
        }
        return this.users;
    }

    findOne(id: number){
        if(id != null){
            return this.users.filter(user => user.id === id);
        }
        return null;
    }

}
