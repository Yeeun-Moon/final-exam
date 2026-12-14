require('dotenv').config({ quiet: true});
const mongoose = require('mongoose')
const Event = require('./server')

const events = [
 {
   "title": "AI & Machine Learning Summit",
   "organizer": "CSIS Tech Society",
   "capacity": 250,
   "ticketPrice": 49.99
 },
 {
   "title": "Full Stack Web Development Workshop",
   "organizer": "Developer Community",
   "capacity": 100,
   "ticketPrice": 20.0
 }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Event.deleteMany({});                 
  const saved = await Event.insertMany(events);
  console.log(`Added ${saved.length} events`);
  await mongoose.disconnect();       
}

seed().catch((err) => {
    console.log(err.message);
    process.exit(1);
});