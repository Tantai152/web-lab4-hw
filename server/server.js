import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Profile from './models/Profile.js';
import Swipe from './models/Swipe.js';

if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI missing');

const SEED_PROFILES = [
  {
    name: 'Ngọc Anh',
    age: 24,
    role: 'Product Designer',
    bio: 'Thích cà phê sữa đá, chụp ảnh film và những buổi chiều không có deadline. Đang tìm người cùng im lặng mà không thấy khó chịu.',
    tags: ['cà phê', 'chụp ảnh', 'mèo'],
    compatibilityHint: 'Hợp với người biết giữ khoảng cách đúng lúc.',
  },
  {
    name: 'Minh Thư',
    age: 26,
    role: 'Marketing Lead',
    bio: 'Ban ngày chạy campaign, ban đêm chạy bộ. Không cần một nửa hoàn hảo, chỉ cần một người không hẹn rồi hủy.',
    tags: ['chạy bộ', 'podcast', 'nấu ăn'],
    compatibilityHint: 'Cần người đúng giờ và biết nói lời xin lỗi.',
  },
  {
    name: 'Bảo Trân',
    age: 22,
    role: 'Sinh viên năm cuối',
    bio: 'Đang viết khóa luận và tìm người học cùng. Ưu tiên trà sữa ít đường, phim hoạt hình và sự chân thành.',
    tags: ['trà sữa', 'anime', 'thư viện'],
    compatibilityHint: 'Hợp với người kiên nhẫn với lịch thi cử.',
  },
  {
    name: 'Lan Chi',
    age: 27,
    role: 'Backend Engineer',
    bio: 'Viết API rõ ràng, nói chuyện thẳng thắn. Thích lặn biển và những cuối tuần không mở laptop.',
    tags: ['lặn biển', 'code', 'du lịch'],
    compatibilityHint: 'Hợp với người tôn trọng giờ nghỉ của nhau.',
  },
];

const app = express();

app.use(cors());
app.use(express.json());

async function seedProfiles() {
  const profileCount = await Profile.countDocuments();
  if (profileCount === 0) {
    await Profile.insertMany(SEED_PROFILES);
  }
}

app.get('/api/profiles', async (req, res) => {
  try {
    const profiles = await Profile.find().lean();
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/swipe', async (req, res) => {
  try {
    const record = await Swipe.create(req.body);
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/server-time', (req, res) => {
  res.json({ serverTime: Date.now() });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  await mongoose.connect(process.env.MONGODB_URI);
  await seedProfiles();
  app.listen(PORT, () => {
    console.log(`hw-4 API listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
