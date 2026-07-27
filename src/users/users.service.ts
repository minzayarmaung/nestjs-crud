import {Injectable, NotFoundException} from '@nestjs/common';
import {CreateUserDto} from "./dto/create-user.dto";
import {UpdateUserDto} from "./dto/update-user.dto";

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
        console.log(id);
        if(id != null){
            this.users = this.users.filter(user => user.id === id);
            if(this.users.length == 0){
                throw new NotFoundException("User Not Found");
            }
        }
        return null;
    }

    delete(id: number){
        return 'User with id ' + id + ' has been deleted successfully.';
    }

    create(createUserDto: CreateUserDto){
        if(createUserDto != null){

        }
    }

    update(id: number, updateUserDto: UpdateUserDto){
        if(id != null){

        }
    }

}
