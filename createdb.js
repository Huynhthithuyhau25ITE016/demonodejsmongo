const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    age: Number
});

const User = mongoose.model('user', userSchema);

async function createUser() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/quandb');

        console.log('Kết nối MongoDB thành công');

        await User.create([
            { name: 'le', age: 41 },
            { name: 'the', age: 22 }
        ]);

        console.log('Đã thêm dữ liệu thành công');
    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.disconnect();
    }
}

createUser();