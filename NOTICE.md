# Mentions et composants tiers

Grafyo est la propriété de Mawuli Comlan NOUWOSSAN. Tous droits réservés : voir `LICENSE`.

## SSF Charts (licence MIT)

Grafyo intègre et modifie du code du projet open source **SSF Charts** (version 0.7.0). La licence MIT de ce projet impose de reproduire la mention ci-dessous dans toute copie du logiciel. Elle ne s'applique qu'au code issu de SSF Charts. Les ajouts et modifications de Grafyo relèvent de la licence propriétaire de `LICENSE`.

```
MIT License

Copyright (c) 2026 SSF Charts contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Marques

Microsoft, PowerPoint et Excel sont des marques de Microsoft Corporation. Grafyo n'est ni affilié à Microsoft, ni approuvé par Microsoft.

## fast-xml-parser (licence MIT)

Grafyo intègre, sans la modifier, la version compilée 5.12.1 de **fast-xml-parser** (`vendor/fast-xml-parser/`), qui inclut ses dépendances `@nodable/entities`, `fast-xml-builder`, `is-unsafe`, `path-expression-matcher`, `strnum` et `xml-naming`. Elle sert à vérifier les fichiers produits et à lire les sources de données XML.

```
MIT License

Copyright (c) 2017 Amit Kumar Gupta

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## OpenPPTX (licence MIT)

Les notes de l'orateur (`src/core/speaker-notes.ts`) suivent la méthode d'**OpenPPTX AI** (Copyright (c) 2026 OpenPPTX Add-in contributors, licence MIT) : exporter la diapositive, ajouter la partie de notes et son masque au paquet, réinsérer la diapositive. Le code de Grafyo est réécrit ; la licence MIT d'OpenPPTX s'applique à la méthode reprise et est identique au texte de la licence MIT reproduite ci-dessus.

## ProDeck (licence MIT)

Les outils Disposer, Couleurs et polices, Marquages et Avant l'envoi de l'onglet Mise en forme (`src/core/arrange.ts`, `marks.ts`, `send-clean.ts`, `src/taskpane/layout-*.ts`) reprennent les idées de **ProDeck** (Copyright (c) 2025 Rodrigo Farinha, licence MIT), complément VBA pour PowerPoint. Aucun code n'est repris : les fonctions sont réécrites en TypeScript pour Office.js.

## openEfficiency (idées seulement, aucun code)

La revue des titres, le contrôle de style, la présentation à partir de réponses, les feux tricolores, notes en étoiles, jauges, pastilles de statut, le QR code, les compléments de Disposer (étirer jusqu'à un bord, supprimer les écarts, grille, cercle, copier/coller position et taille), le déplacement en annexe et les cartes (`src/core/storyline.ts`, `style-check.ts`, `deck-read.ts`, `answers.ts`, `elements-extra.ts`, `qr.ts`, `arrange.ts`, `src/core/maps/`) s'inspirent des fonctions décrites par **openEfficiency** (complément PowerPoint en C#, licence GNU AGPL v3). Seules les idées sont reprises : aucune ligne de code, aucune icône, aucune illustration ni aucune donnée de ce projet ne figure dans Grafyo. Tout est écrit en TypeScript pour Grafyo ; l'encodeur de QR code suit la norme ISO/IEC 18004.

## Natural Earth (domaine public)

Made with Natural Earth. Les contours des cartes (`src/core/maps/geo-world.ts`, `geo-tgo.ts`, construits par `scripts/build-maps.py` à partir des fichiers de `assets/maps-src/`) viennent de **Natural Earth** : « Admin 0 – Countries » au 1:110m et « Admin 1 – States, Provinces » au 1:10m, version 5.1.1. Natural Earth place ces données dans le domaine public (https://www.naturalearthdata.com/about/terms-of-use/). Natural Earth n'approuve pas Grafyo. Les colonnes de population et de PIB de la source sont retirées : Grafyo n'affiche que les chiffres de l'utilisateur.

## nivo (MIT)

Le site de démonstration (`src/demo-site/`, grafyo.app/demo), les graphiques de classement (bump), à barres radiales et en arbre (`src/core/layout/bump.ts`, `radialbar.ts`, `tree.ts`), l'interactivité dans le navigateur (`src/web/chart-interact.ts` : infobulles, mise en avant, légende interactive, mouvement) et le choix des palettes de couleurs reprennent la mise en page, le mode opératoire et les idées de **nivo** (https://github.com/plouc/nivo), réécrits en TypeScript sur le moteur de Grafyo.

```
Copyright (c) Raphaël Benitte

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## Palettes de couleurs (ColorBrewer, viridis)

Les étapes des palettes de `src/core/color-schemes.ts` suivent celles de d3-scale-chromatic : palettes **ColorBrewer** de Cynthia Brewer, Mark Harrower et The Pennsylvania State University (licence Apache 2.0), **viridis** et **cividis** (domaine public, CC0).

## visx (MIT)

L'accessibilité des graphiques (`src/core/a11y.ts` : résumé chiffré, tableau de données pour lecteurs d'écran ; navigation au clavier et annonces dans `src/web/chart-interact.ts`), l'infobulle au point le plus proche et le réticule partagé, la sélection d'une période (brosse), le zoom avec déplacement, la zone de seuil bicolore (`fillBetweenThreshold`) et le nuage de mots (`src/core/wordcloud.ts`) reprennent les idées de **visx** (https://github.com/airbnb/visx), réécrites en TypeScript sur le moteur de Grafyo.

```
MIT License

Copyright (c) 2017-2018 Harrison Shoff

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## reveal.js, Swiper et impress.js (MIT)

Le livret interactif de grafyo.app/demo (`src/demo-site/booklet/`) reprend, réécrites en TypeScript sur les pages de Grafyo, des idées de trois projets :

- **reveal.js** (https://github.com/hakimel/reveal.js) : anneau de lecture, barre de progression, vue d'ensemble, raccourcis clavier, fragments, défilement automatique arrêté par le lecteur, adresse par page ;
- **Swiper** (https://github.com/nolimits4web/swiper) : balayage tactile avec résistance aux bords, transitions glisser et fondu, rôles et annonces d'accessibilité ;
- **impress.js** (https://github.com/impress/impress.js) : sous-étapes, liste « aller à », zoom 3D façon caméra, lecture automatique.

### reveal.js

````
Copyright (C) 2011-2026 Hakim El Hattab, http://hakim.se, and reveal.js contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.```

### Swiper

````

The MIT License (MIT)

Copyright (c) 2019 Vladimir Kharlampidi

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

### impress.js

```

The MIT License (MIT)

Copyright (c) 2011-2016 Bartek Szopka

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```

```
