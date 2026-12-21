import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forRoot(
    process.env.MONGO_URI ?? 'mongodb://localhost:27017/hamrodeals'
  ),UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
