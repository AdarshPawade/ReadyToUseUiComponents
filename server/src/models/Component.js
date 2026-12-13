import mongoose from 'mongoose';

const componentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Component title is required'],
      trim: true,
      index: true,
    },
    slug: {
      type: String,
      required: [true, 'Component slug is required'],
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['buttons', 'loaders', 'animations', 'forms', 'cards', 'inputs', 'navigation'],
        message: '{VALUE} is not a supported category',
      },
      index: true,
    },
    tags: {
      type: [String],
      default: [],
      index: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    previewBg: {
      type: String,
      default: 'dark', // 'dark', 'light', 'transparent', or hex '#...'
    },
    dependencies: {
      type: [String],
      default: ['framer-motion', 'lucide-react', 'tailwind-merge'],
    },
    code: {
      reactTailwind: {
        type: String,
        required: [true, 'React + Tailwind code is required'],
      },
      htmlCss: {
        type: String,
        required: [true, 'HTML + Pure CSS code is required'],
      },
    },
    copyCount: {
      type: Number,
      default: 0,
      index: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound text index for search across title, description, and tags
componentSchema.index({
  title: 'text',
  description: 'text',
  tags: 'text',
});

const Component = mongoose.model('Component', componentSchema);

export default Component;
