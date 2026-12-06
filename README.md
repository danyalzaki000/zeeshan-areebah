# Wedding Invitation (Local Copy)

This is a complete local copy of the invitation page, with all assets (HTML, CSS, JS, images, and audio) saved locally.

## How to Customize

Open **`config.js`** in any text editor and update the values:
- **Monogram & Cover**: `couple.monogramLeft`, `couple.monogramRight`, `couple.coverGroom`, `couple.coverBride`, `couple.coverDates`
- **Couple & Parents**: `couple.groomName`, `couple.groomParents`, `couple.brideName`, `couple.brideParents`, `couple.phoneDisplay`, `couple.phoneTel`
- **Nikkah Details**: `nikkah.isoDate`, `nikkah.timeText`, `nikkah.venue`, `nikkah.city`, `nikkah.mapUrl`
- **Reception Details**: `reception.isoDate`, `reception.venue`, `reception.address`, `reception.mapUrl`
- **Texts & Media**: `texts.*` and `media.*` (if you replace the background images in `images/` or audio in `audio/`)

## How to Preview Locally

Run a local web server in this folder:

```bash
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser.
