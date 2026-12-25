Alislamiah BI - starter project

1. Upload all files and folders to the GitHub Pages repository root.
2. Add your own image assets:
   - BI.png
   - Alislamiah.png
3. Firebase project is configured for alislamiah-ai-34202.
4. Enable Email/Password in Firebase Authentication.
5. Publish Firestore rules from firestore.rules after merging them with your existing Alislamiah AI / Sales rules.
6. Expected Alislamiah Sales records path:
   users/{uid}/sales/{type}/records/{recordId}
   types: customers, leads, opportunities, sales, activities
7. Midad-EBTB is an internal spreadsheet module. Its data is stored separately at:
   users/{uid}/bi_workbooks/{workbookId}/sheets/{sheetId}

Important:
- Do not replace existing Firestore rules wholesale if other apps depend on them. Merge the relevant matches.
- This starter reads Sales records and writes only BI's own workbook data.
- If your live Sales app uses different collection paths or field names, update js/sales-data.js to match its actual schema.
- Passwords are handled by Firebase Authentication and are never written as plaintext to Firestore.
