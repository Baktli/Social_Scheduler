
import mongoose, { InferSchemaType, HydratedDocument } from "mongoose";

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    zernioProfileId: { type: String }
}, { timestamps: true });

export type UserType = InferSchemaType<typeof userSchema>;

export type UserDocument = HydratedDocument<UserType>;

export const User = mongoose.model("User", userSchema);
