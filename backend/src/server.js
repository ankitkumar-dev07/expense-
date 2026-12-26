import dns from 'node:dns';
import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

// MongoDB Atlas SRV lookup ke liye Google aur Cloudflare DNS
dns.setServers(['8.8.8.8', '1.1.1.1']);

const port = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(port, () => console.log(`Finora API listening on ${port}`));
} catch (e) {
  console.error('Startup failed:', e.message);
  process.exit(1);
}