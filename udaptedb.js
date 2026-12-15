const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    age: Number
});

const User = mongoose.model('user', userSchema);

async function updateUser() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/quandb');

        await User.updateOne(
            { age: { $gte: 40 } },
            { $set: { name: 'quannew' } }
        );

        const userFind = await User.find();

        console.log('Danh sách user sau khi cập nhật:');
        console.log(userFind);
    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.disconnect();
    }
}

updateUser();