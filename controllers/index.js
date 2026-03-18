const MoviesModel = require('../models/index');
const { uploadFile } = require('../utils/aws-helper');

const Controller = {};

Controller.getAll = async (req, res) => {
    try {
        const items = await MoviesModel.getAll();
        res.render('index', { items: items || [] });
    } catch (error) {
        res.status(500).send('Error');
    }
};

Controller.addForm = (req, res) => { res.render('add'); };

Controller.post = async (req, res) => {
    try {
        const bodyData = req.body;
        const image = req.file;
        const imageUrl = await uploadFile(image);
        await MoviesModel.create({ ...bodyData, poster: imageUrl });
        res.redirect('/movies');
    } catch (error) {
        res.status(500).send('Error');
    }
};

Controller.getOne = async (req, res) => {
    const id = req.params.id;
    const item = await MoviesModel.getOne(id);
    res.render('edit', { item: item });
};

Controller.put = async (req, res) => {
    try {
        const id = req.params.id;
        const bodyData = req.body;
        const newFile = req.file;

        // 1. Lấy lại link ảnh: Ưu tiên file mới > ảnh cũ
        let posterUrl = bodyData.oldPoster;
        if (newFile) {
            posterUrl = await uploadFile(newFile);
        }

        // 2. Chuẩn bị dữ liệu để update
        const updatedData = {
            ...bodyData,
            poster: posterUrl
        };

        // 3. Dọn dẹp các field rác (Các field hidden chỉ dùng để trung chuyển, không nên lưu vào DB)
        const originalName = bodyData.old_name; // Tên cũ để DynamoDB tìm đúng item
        delete updatedData.old_name;
        delete updatedData.oldPoster;

        // 4. Gọi Model: Dùng 'originalName' thay vì 'bodyData.name' ở tham số Key
        await MoviesModel.update(id, originalName, updatedData);

        res.redirect('/movies');
    } catch (error) {
        console.error("Lỗi khi sửa:", error);
        res.status(500).send("Lỗi cập nhật dữ liệu");
    }
};

Controller.delete = async (req, res) => {
    const id = req.params.id;
    const name = req.body.name;
    await MoviesModel.delete(id, name);
    res.redirect('/movies');
};

module.exports = Controller;