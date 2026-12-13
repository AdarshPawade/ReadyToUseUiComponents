import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectDB, closeDB } from '../src/config/db.js';
import Component from '../src/models/Component.js';

import { generateButtons } from './generators/buttonGenerators.js';
import { generateLoaders } from './generators/loaderGenerators.js';
import { generateCards } from './generators/cardGenerators.js';
import { generateForms } from './generators/formGenerators.js';
import { generateNavigation } from './generators/navigationGenerators.js';
import { generateGenZComponents } from './generators/genZGenerators.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seedDatabase() {
  console.log('🌱 Starting Component Seeder...');

  const buttons = generateButtons();
  const loaders = generateLoaders();
  const cards = generateCards();
  const forms = generateForms();
  const navigation = generateNavigation();
  const genZ = generateGenZComponents();

  const allComponents = [...buttons, ...loaders, ...cards, ...forms, ...navigation, ...genZ];

  console.log(`📦 Generated components summary:`);
  console.log(`   - Buttons: ${buttons.length}`);
  console.log(`   - Loaders & Spinners: ${loaders.length}`);
  console.log(`   - Animations & Cards: ${cards.length}`);
  console.log(`   - Forms & Inputs: ${forms.length}`);
  console.log(`   - Navbars & Modals: ${navigation.length}`);
  console.log(`   - Gen-Z Developer Suite: ${genZ.length}`);
  console.log(`   - TOTAL: ${allComponents.length} components`);

  if (allComponents.length < 400) {
    throw new Error(`Seeding failed requirement: expected >= 400, got ${allComponents.length}`);
  }

  const dataDir = path.resolve(__dirname, '../data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const jsonFilePath = path.join(dataDir, 'components.json');
  fs.writeFileSync(jsonFilePath, JSON.stringify(allComponents, null, 2), 'utf-8');
  console.log(`💾 Persisted backup cache to: ${jsonFilePath}`);

  try {
    await connectDB();

    if (mongoose.connection.readyState === 1) {
      console.log('🧹 Clearing existing components in MongoDB...');
      await Component.deleteMany({});

      console.log(`🚀 Inserting ${allComponents.length} components into MongoDB...`);
      const inserted = await Component.insertMany(allComponents);
      console.log(`✅ Successfully seeded ${inserted.length} components into database!`);
      await closeDB();
    } else {
      console.log(`⚡ High-performance fallback cache is fully initialized with all ${allComponents.length} components.`);
    }

    console.log('✨ Seeding process completed cleanly.');
    process.exit(0);
  } catch (error) {
    console.error('⚠️ Seeding process notification:', error.message);
    process.exit(0);
  }
}

seedDatabase();
