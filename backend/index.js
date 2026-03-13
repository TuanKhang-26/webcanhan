// PHẦN THIẾU: Bạn phải khai báo thư viện ở đầu file
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// 1. Chỗ này mình đã đóng dấu ngoặc kép giúp bạn (phải có dấu " ở cuối link)
const mongoURI = "mongodb://khang:khang041126@ac-rmc6fdr-shard-00-00.nkpocv2.mongodb.net:27017,ac-rmc6fdr-shard-00-01.nkpocv2.mongodb.net:27017,ac-rmc6fdr-shard-00-02.nkpocv2.mongodb.net:27017/?ssl=true&replicaSet=atlas-m3boq1-shard-0&authSource=admin&appName=Cluster0";

mongoose.connect(mongoURI)
  .then(() => console.log("🔥 Đã kết nối MongoDB Atlas thành công!"))
  .catch(err => console.log("❌ Lỗi kết nối:", err));

// 2. Tạo một cái "khuôn" (Schema) cho dữ liệu
const UserSchema = new mongoose.Schema({
  name: String,
  major: String
});
const User = mongoose.model('User', UserSchema);

// 3. Đường dẫn để tạo thử dữ liệu
app.get('/add-user', async (req, res) => {
  try {
    const newUser = new User({ name: "Huỳnh Tuấn Khang", major: "An toàn thông tin" });
    await newUser.save();
    res.send("Đã lưu Khang vào hệ thống!");
  } catch (error) {
    res.status(500).send("Lỗi khi lưu dữ liệu: " + error);
  }
});

app.get('/', (req, res) => {
  res.send('Backend đã sẵn sàng kết nối MongoDB!');
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server chạy tại http://localhost:${PORT}`);
});