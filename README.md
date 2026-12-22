# FOE Grant Generator

## State request test from synced OneDrive (Windows)

The 2027 workbook is the single data source. Install Node.js and Python 3, then run `npm install` and `python -m pip install openpyxl` once in this repository. With OneDrive synced and the actual workbook, prior-year grant and blank template available locally, run:

```powershell
node state-cli.mjs "Recipient as listed in the State worksheet"
```

The CLI defaults to the OneDrive environment variable. An alternate synced root may be supplied as the second argument, and the year as the third. It finds the current workbook and existing recipient folders, reads the requested amount and submission organization, selects the checked grant purposes from the prior-year editable form, and leaves presentation date, signatures and approvals blank. It writes only a ` - TEST.pdf` copy to the existing charity folder; it refuses to overwrite an existing file or guess an ambiguous folder/purpose. No workbook/status updates or submission occur. Review the form before use.

The State CLI was tested with a local replica of the verified OneDrive folder layout. The existing browser page remains a development JSON-input prototype. No private worksheets or completed PDFs are stored in this repository.
