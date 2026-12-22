#!/bin/sh
# Lance toutes les vérifications, six à la fois : sh outils/essais.sh [dossier de captures] [appareils]
cd "$(dirname "$0")/.." || exit 1
D="${1:-$(mktemp -d)}"; mkdir -p "$D"; rm -f "$D"/resultat-*.txt
A="${2:-telephone petit tablette paysage ordinateur}"
node build.mjs || exit 1
{ echo "tests.mjs"; for a in $A; do for p in ecrans1 ecrans2 parcours; do echo "e2e.mjs $a $D/$a-$p $p"; done; done; } |
  xargs -P 6 -I{} sh -c 'n=$(echo "{}" | tr -c "a-z0-9\n" "-" | tail -c 60); node outils/{} > "'"$D"'/resultat-$n.txt" 2>&1'
cat "$D"/resultat-*.txt
! grep -L '✅' "$D"/resultat-*.txt | grep -q .
