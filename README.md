# Google Sheets Express API
This Express API reads rows from Google Sheets and returns them as JSON for the wedding invitation frontend.

## Tutorial
Find the YouTube tutorial here: https://www.youtube.com/watch?v=PFJNJQCU_lo

## Local setup
Install dependencies:

```sh
npm install
```

Place the Google service-account key in the project root as `credentials.json`, and grant that service account access to the spreadsheet. This file is ignored by Git; do not commit it.

## Run locally
Start the development server on port 3000:

```sh
npm run dev
```

The `GET /` endpoint returns spreadsheet rows as JSON with `uid`, `name`, `label`, and `link` fields.

## Deployment
The API currently expects a local `credentials.json` file. Configure secure credentials and a reachable API URL before connecting the separately hosted Vercel frontend.

## Copyright
(c) 2021 James Grimshaw. You are free to do what you wish with this code.
# rbeinvitationbackend
