import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        passwordHash: { type: String, required: true }
    },
    { timestamps: true }
);

userSchema.statics.hashPassword = async function (plainText) {
    return bcrypt.hash(plainText, 10);
};

userSchema.methods.verifyPassword = function (plainText) {
    return bcrypt.compare(plainText, this.passwordHash);
};

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;
