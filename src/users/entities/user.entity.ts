import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({timestamps: true, collection: 'users'})
export class User {
    @Prop({required: [true, 'Full name is required'], trim: true})
    full_name: string;

    @Prop({required: [true, 'Email is required'], trim: true, unique: true, lowercase: true})
    email: string;

    @Prop({required: [true, 'Password is required'], trim: true})
    password: string;

    @Prop({required: [true, 'Phone number is required'], trim: true, unique: true, maxlength: 15, minlength: 10})
    phone_number: string;

    @Prop({required: [true, 'City is required'], trim: true})
    city: string;
    
    @Prop({ default: "default-profile.png", trim: true })
    profilePicture: string;

    @Prop({ default: "user", enum: ['admin', 'user'], trim: true })
    role: string;

    @Prop({default: false})
    is_verified: boolean;

}

export type UserDocument = User & Document;
export const UserSchema = SchemaFactory.createForClass(User);