import mongoose from 'mongoose';

const swipeSchema = new mongoose.Schema(
  {
    profileId: { type: String, required: true },
    profileName: { type: String, required: true },
    direction: { type: String, required: true },
    actionType: {
      type: String,
      required: true,
      enum: ['LIKE', 'PASS', 'SUPER_LIKE'],
    },
    scoreDelta: { type: Number, required: true },
  },
  { timestamps: true },
);

export default mongoose.model('Swipe', swipeSchema);
