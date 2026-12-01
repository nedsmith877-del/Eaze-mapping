# Setting up the shared sales & quotes database (free, about 5 minutes)

The database is a Google Sheet that you own. Easy Mapping reads and writes to it, and everyone who uses the app sees the same list. It's free: there's no billing and no API key.

## 1. Create the sheet
1. Go to https://sheets.new while signed in to your Google account. Use a work account if you want the data kept with the business.
2. Name the sheet something like **Easy Mapping database**.

## 2. Add the script
1. In the sheet, open **Extensions > Apps Script**.
2. Delete everything in the code box.
3. Paste in the whole of `Code.gs`, which is in this folder.
4. Click the 💾 **Save** icon.

## 3. Set a team passcode (recommended)
The app is on a public link, so the passcode stops strangers from reading or changing your sales.
1. In Apps Script, click ⚙️ **Project Settings** (left side).
2. Scroll to **Script properties**, then click **Add script property**.
3. Enter **PASSCODE** as the property and your chosen passcode as the value. Click **Save**.

## 4. Publish it as a web app
1. Click **Deploy > New deployment**.
2. Click the ⚙️ next to "Select type" and choose **Web app**.
3. Set **Execute as** to **Me**, and **Who has access** to **Anyone**.
4. Click **Deploy**, then **Authorize access**, and choose your Google account.
   - If Google shows "Google hasn't verified this app", click **Advanced**, then **Go to (project name)**, then **Allow**. This warning is normal for your own scripts.
5. Copy the **Web app URL**. It ends in `/exec`.

## 5. Connect Easy Mapping
1. Open Easy Mapping, go to the **Database** tab and open **Connect the shared database**.
2. Paste the web app link, then enter the passcode and your name. Click **Save settings**.
3. Send the link to Claude so it can be built into the app. After that, your team only needs the passcode.

## Good to know
- Every record is also a row in the **Records** sheet, so you can view, sort or back it up in Google Sheets.
- Deleting a row in the sheet removes that record from the app.
- To change the passcode, edit the PASSCODE script property. Everyone then enters the new one in the app.
