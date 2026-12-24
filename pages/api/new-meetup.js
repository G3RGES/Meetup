import { connectToDatabase } from "../../lib/mongodb";

async function handler(req, res) {
  if (req.method === "POST") {
    const data = req.body;

    // const { title, image, address, description } = data;

    const client = await connectToDatabase();
    if (!client) {
      res.status(500).json({ message: "Database not configured" });
      return;
    }

    const db = client.db();
    const meetupsCollection = db.collection("meetups");
    await meetupsCollection.insertOne(data);
    client.close();

    res.status(201).json({ message: "Meetup inserted" });
  }
}

export default handler;
