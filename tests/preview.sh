#!/bin/sh
# Construit une copie jouable de la branche courante dans preview/ (sauvegarde separee, sans service worker).
# En ligne sur https://megaol.github.io/sylve/preview/ une fois poussee sur main.
set -e; cd "$(dirname "$0")/.."
rm -rf /tmp/sylve-preview && mkdir -p /tmp/sylve-preview
cp -r index.html *.js js fonts data icons manifest.json /tmp/sylve-preview/
rm -f /tmp/sylve-preview/sw.js /tmp/sylve-preview/art.js
sed -i "s/SAVE='sylve2'/SAVE='sylvePreview'/" /tmp/sylve-preview/game.js
sed -i '/serviceWorker/d' /tmp/sylve-preview/index.html
sed -i "s|<body>|<body><div style=\"position:fixed;top:0;left:0;background:#c0504a;color:#fff;font:10px monospace;padding:2px 4px;z-index:9\">APERCU</div>|" /tmp/sylve-preview/index.html
echo "Apercu pret dans /tmp/sylve-preview"
