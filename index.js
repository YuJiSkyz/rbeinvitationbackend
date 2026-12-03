const buffer = require("buffer");
if (!buffer.SlowBuffer) {
  buffer.SlowBuffer = buffer.Buffer;
}

const express = require("express");
const cors = require("cors");
const { google } = require("googleapis");

const app = express();

// Allow your Vercel frontend to call this API
app.use(cors({
  origin: "https://sophanarothandbormeyeinvitation.vercel.app" // Or "*" during testing
}));
app.use(express.json());

app.get("/", async (req, res) => {
  try {
    // Parse credentials from Vercel Environment Variable
    const credentials = JSON.parse(process.env.GOOGLE_CREDENTIALS);

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    const client = await auth.getClient();
    const googleSheets = google.sheets({ version: "v4", auth: client });
    const spreadsheetId = "1x9g_UrooVQZYaN1-4qBufKIdWTmKNFdxk2qTdMDUQbQ";

    const getRows = await googleSheets.spreadsheets.values.get({
      spreadsheetId,
      range: "Sheet1!A2:C", // A2:C skips the header row
    });

    const rows = getRows.data.values || [];
    const users = rows.map((row) => ({
      uid: row[0] || "",
      name: row[1] || "",
      label: row[2] || "",
      // Check if your frontend expects "/?uid=" instead of "/uid="
      link: `https://sophanarothandbormeyeinvitation.vercel.app/?uid=${row[0]}`,
    }));

    res.json(users);
  } catch (error) {
    console.error("Sheets API Error:", error);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

// Local development server
if (!process.env.VERCEL) {
  const PORT = 3000;
  app.listen(PORT, () => {
    console.log(`Local server running at http://localhost:${PORT}`);
  });
}

// Export the Express app directly for Vercel
module.exports = app;