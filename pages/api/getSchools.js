import { connectToDatabase } from "./db";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const connection = await connectToDatabase();
      const [rows] = await connection.execute(
        "SELECT id, name, address, city, image FROM schools"
      );
      res.status(200).json(rows);
    } catch (error) {
      console.error("Error fetching schools:", error);
      res.status(500).json({ error: "Database error" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
