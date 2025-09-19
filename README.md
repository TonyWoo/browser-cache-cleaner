# Cache Cleaner Chrome Extension

This Chrome extension allows you to clear the cache for the current domain with a single click. After clearing the cache, it will open the HSTS settings page for manual adjustments.

## Installation

1.  Download the extension files and place them in a directory.
2.  Open Chrome and navigate to `chrome://extensions`.
3.  Enable "Developer mode" in the top right corner.
4.  Click on "Load unpacked".
5.  Select the directory where you saved the extension files.

## Usage

1.  Navigate to the website for which you want to clear the cache.
2.  Click on the extension's icon (a blue square with "CC" in it) in the Chrome toolbar.
3.  A popup will appear with a button that says "Clear Current Domain Cache".
4.  Click the button.
5.  The cache for the current domain will be cleared, and you will see a notification.
6.  A new tab will open to `chrome://net-internals/#hsts` where you can manually manage HSTS settings.

## Credits

- **Author:** Tony & Gemini

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
