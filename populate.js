require('dotenv').config();
const connectDB = require('./db/connect');
const Job = require('./models/Job');

const jsonJobs = require('./mock-data.json');

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await Job.create(jsonJobs);

    console.log('Successfull!');
    process.exit(0);
  } catch(error) {
    console.log(error);
    process.exit(1);
  }
} 

start();