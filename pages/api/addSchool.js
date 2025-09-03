import { connectToDatabase } from "./db";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { name, address, city, state, contact, email_id, image } = req.body;

    try {
      const connection = await connectToDatabase();
      await connection.execute(
        "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, address, city, state, contact, email_id, image]
      );
      res.status(200).json({ message: "School added successfully!" });
    } catch (error) {
      console.log("Error inserting school:", error);
      res.status(500).json({ error: "Database error" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
