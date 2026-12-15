const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    age: Number
});

const User = mongoose.model('user', userSchema);

async function deleteUser() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/quandb');

        await User.deleteOne({ name: 'quannew' });

        const userFind = await User.find();

        console.log('Danh sách user sau khi xóa:');
        console.log(userFind);
    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.disconnect();
    }
}

deleteUser();