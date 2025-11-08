import { connect } from "mongoose";

export default async function connectToDatabase(DB_URI) {
  if (!DB_URI) throw new Error("No DB_URI detected");

  try {
    await connect(DB_URI);
    console.log(`Connected to DB`);
  } catch (error) {
    console.log(`Could not connect to DB. ${error}`);
    process.exit(1);
  }
}
