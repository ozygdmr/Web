import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();
await Event.deleteMany({});
await User.deleteMany({});

try {
  const passwordHash = await bcrypt.hash("kampus123", 10);
  const seedUser = await User.create({
    name: "Kampus Kullanıcısı",
    email: "seed@kampus.local",
    passwordHash
  });
  const events = seedEvents.map((event) => ({
    ...event,
    owner: seedUser._id
  }));
  const created = await Event.insertMany(events);
  console.log(`${created.length} etkinlik eklendi`);
} finally {
  await mongoose.disconnect();
}
