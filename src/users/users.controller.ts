import {Body, Controller, Get, Param, Post} from '@nestjs/common';

@Controller('users')
export class UsersController {

    @Get('interns')
    findInterns(){
        return [];
    }

    @Get()
    findAll() {
        return [];
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return id;
    }

    @Post()
    create(@Body() users: {}){
        return users;
    }






}
