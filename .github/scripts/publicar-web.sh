#!/usr/bin/env bash
# Publica un build en el repositorio que sirve GitHub Pages, espera a que la web lo sirva y,
# si no llega a hacerlo, revierte la publicación.
#
# Uso: publicar-web.sh <carpeta del build> <clon del repositorio de la web>
set -euo pipefail

dist=$1
web=$2
url="https://$(tr -d '[:space:]' < "$web/CNAME")"
intentos=${INTENTOS:-60}
espera=${ESPERA:-10}

# Nombre del JS principal: lleva el hash del contenido, así que identifica la versión.
version=$(grep -oE 'assets/index-[^"]+\.js' "$dist/index.html")
grep -q 'googletagmanager.com/gtag' "$dist/index.html" || {
  echo "::error::El build no lleva la etiqueta de Google Analytics (¿falta GA_ID?)."
  exit 1
}

# Solo se sustituye lo que genera el build; CNAME, LICENSE y README son de ese repositorio.
rm -rf "$web/assets"
cp -R "$dist/." "$web/"

cd "$web"
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
if git diff --cached --quiet; then
  echo 'La web ya tiene esta versión.'
  exit 0
fi
git commit -q -m "Compilado de curriculum_vitae_react@${GITHUB_SHA:0:7}"
git push origin HEAD:main

for ((i = 1; i <= intentos; i++)); do
  if curl -fsS --max-time 10 "$url/?v=$GITHUB_SHA-$i" | grep -qF "$version" &&
    curl -fsS --max-time 20 -o /dev/null "$url/$version"; then
    echo "Publicado: $url sirve $version"
    exit 0
  fi
  sleep "$espera"
done

echo "::error::$url no sirve $version; se revierte la publicación."
git revert --no-edit HEAD
git push origin HEAD:main
exit 1
