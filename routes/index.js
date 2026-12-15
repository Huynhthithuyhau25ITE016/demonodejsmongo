
var express = require('express');
var router = express.Router();

const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/quandb')
    .then(() => console.log('Kết nối MongoDB thành công'))
    .catch(err => console.log('Lỗi kết nối MongoDB:', err));

const userSchema = new mongoose.Schema({
    name: String,
    age: Number
});

const user = mongoose.model('user', userSchema);

router.get('/', async function(req, res, next) {
    try {
        const userFind = await user.find();
        res.render('index', { ds: userFind });
    } catch (err) {
        next(err);
    }
});
router.get('/form-add', function(req, res, next) {
    res.render('form-add', {});
});

router.post('/add', async function(req, res, next) {
    try {
        await user.create({
            name: req.body.name,
            age: Number(req.body.age)
        });

        res.redirect('/');
    } catch (err) {
        next(err);
    }
});
// Xóa dữ liệu
router.get('/form-delete/:id', async function(req, res, next) {
    try {
        await user.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        next(err);
    }
});
// Gọi form update
router.get('/form-update/:id', async function(req, res, next) {
    try {
        const userFind = await user.findById(req.params.id);

        if (!userFind) {
            return res.status(404).send('Không tìm thấy người dùng');
        }

        res.render('form-update', { user: userFind });
    } catch (err) {
        next(err);
    }
});
// Hàm cập nhật dữ liệu
router.post('/update', async function(req, res, next) {
    try {
        await user.findByIdAndUpdate(
            req.body.id,
            {
                name: req.body.name,
                age: Number(req.body.age)
            },
            { runValidators: true }
        );

        res.redirect('/');
    } catch (err) {
        next(err);
    }
});
module.exports = router;
