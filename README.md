# Stackable Auto Heading
Simple WordPress plugin for people who **only want to use Stackable Heading**, when pasting ready‑formatted content from **Google Docs or Microsoft Word**.
When you paste from Docs/Word, WordPress normally creates **core Heading** blocks.

This plugin:
1. **Automatically converts** new `core/heading` blocks to **Stackable Heading** `stackable/heading`
2. **Optionally blocks** core Heading via allowed blocks (when a list is already defined)
Result: your editors always end up with **Stackable Heading**, not core Heading.
---
## Features
- Detects new **core Heading** blocks created in the editor (including from paste).
- Converts them to **Stackable Heading** while keeping:
  - The heading **text**
  - The heading **level** (H1–H6 → `textTag` = `h1`–`h6`)
- Very small and focused. No database changes, no front‑end changes.
---
## Requirements
- WordPress 5.8+ (block editor / Gutenberg)
- PHP 7.4+ (recommended)
- **Stackable plugin active** (to provide the `stackable/heading` block)
---
## Installation
### Method 1: Upload ZIP in admin
1. Download this plugin as a ZIP (folder name should be `stackable-auto-heading`).
2. In WordPress admin go to  
   **Plugins → Add New → Upload Plugin**
3. Upload the ZIP file and click **Install Now**.
4. Click **Activate**.
5. Make sure the **Stackable** plugin is also active.
### Method 2: Manual upload
1. Download or clone this repository.
2. Copy the folder `stackable-auto-heading` into:  
   `wp-content/plugins/stackable-auto-heading/`
3. In WordPress admin go to **Plugins** and activate  
   **Stackable Auto Heading**.
4. Make sure **Stackable** is active.
