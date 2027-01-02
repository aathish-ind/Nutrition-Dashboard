# Backup and restore

## Browser-stored records
Use the export option in the tracker regularly to download a JSON backup. Keep that file somewhere private and separate from the device.

To restore, use the tracker's import option and select a previously exported JSON file. Review the imported records and totals afterward.

## WhatsApp GitHub log
The optional bot stores its log at `data/nutrition-log.json`. Because this file is committed to Git, its history is available in the repository's commit history. You can also download the current JSON file from GitHub and keep a private copy. The public repository itself is not a private backup location.

## Restore carefully
Before replacing the log, download a copy of the current file. Restore only a valid JSON document with the expected top-level `entries` array. A restore committed to this public repository makes the restored entries public too. Do not restore entries that you do not want publicly visible.
