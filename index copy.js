const express = require("express");
const { google } = require("googleapis");

const app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// app.get("/", (req, res) => {
//   res.render("index");
// });

// app.get("/", async (req, res) => {
//   const { uid } = req.query; // frontend sends ?uid=1

//   if (!uid) return res.status(400).json({ error: "UID is required" });

//   const auth = new google.auth.GoogleAuth({
//     keyFile: "credentials.json",
//     scopes: "https://www.googleapis.com/auth/spreadsheets",
//   });

//   const client = await auth.getClient();
//   const googleSheets = google.sheets({ version: "v4", auth: client });
//   const spreadsheetId = "1DuTKRhntS-JlHqTnob-tltIgLFZ9hVHC0p64obZmGXk";

//   // Read columns: uid, name, label
//   const getRows = await googleSheets.spreadsheets.values.get({
//     spreadsheetId,
//     range: "Sheet1!A:C", // UID, Name, Label
//   });

//   const rows = getRows.data.values || [];

//   // Find the row that matches the UID
//   const matched = rows.find(row => row[0] === uid);

//   if (!matched)
//     return res.status(404).json({ error: "UID not found" });

//   const [_, name, label] = matched; // row[0]=uid, row[1]=name, row[2]=label

//   // Generate the link dynamically
//   const link = `https://testingweddinginvitation.vercel.app/uid=${uid}`;

//   res.json({ name, label, link });
// });

app.get("/", async (req, res) => {
  const auth = new google.auth.GoogleAuth({
    keyFile: "credentials.json",
    scopes: "https://www.googleapis.com/auth/spreadsheets",
  });

  const client = await auth.getClient();
  const googleSheets = google.sheets({ version: "v4", auth: client });
  const spreadsheetId = "1DuTKRhntS-JlHqTnob-tltIgLFZ9hVHC0p64obZmGXk";

  try {
    // Read all rows: UID, Name, Label
    const getRows = await googleSheets.spreadsheets.values.get({
      spreadsheetId,
      range: "Sheet1!A:C", // Columns A, B, C
    });

    const rows = getRows.data.values || [];

    // Convert rows to objects for easier frontend use
    const users = rows.map(row => ({
      uid: row[0],
      name: row[1],
      label: row[2],
      link: `https://testingweddinginvitation.vercel.app/uid=${row[0]}`
    }));

    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});




// app.post("/", async (req, res) => {
//   const { request, name } = req.body;

//   const auth = new google.auth.GoogleAuth({
//     keyFile: "credentials.json",
//     scopes: "https://www.googleapis.com/auth/spreadsheets",
//   });

//   // Create client instance for auth
//   const client = await auth.getClient();

//   // Instance of Google Sheets API
//   const googleSheets = google.sheets({ version: "v4", auth: client });

//   // const spreadsheetId = "1J5OesnSTJCgLTTA0hQ_QSk_UPVK1nwRTEkvvRHHrEqM";
//   const spreadsheetId = "1DuTKRhntS-JlHqTnob-tltIgLFZ9hVHC0p64obZmGXk";

//   // Get metadata about spreadsheet
//   const metaData = await googleSheets.spreadsheets.get({
//     auth,
//     spreadsheetId,
//   });
//   res.send(metaData.data);

//   // Read rows from spreadsheet
//   // const getRows = await googleSheets.spreadsheets.values.get({
//   //   auth,
//   //   spreadsheetId,
//   //   range: "Sheet1!A:A",
//   // });

//   // // Write row(s) to spreadsheet
//   // await googleSheets.spreadsheets.values.append({
//   //   auth,
//   //   spreadsheetId,
//   //   range: "Sheet1!A:B",
//   //   valueInputOption: "USER_ENTERED",
//   //   resource: {
//   //     values: [[request, name]],
//   //   },
//   // });

//   // res.send("Successfully submitted! Thank you!");
// });

app.listen(1337, (req, res) => console.log("running on 1337"));
