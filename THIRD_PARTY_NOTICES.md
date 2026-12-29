# Third-Party Notices

`invar-ui` itself is licensed under the MIT License (see [`LICENSE`](LICENSE)).

Invar's own icons (`packages/invar_icons/`) are original to this repository and under its license, all but those whose name ends in `-logo`.
Those, and the same in colour (`packages/invar_logos/`), show the marks of companies, products and systems, to say whose something is. The marks belong to their owners; the license of this
repository grants no right to them, and showing one says nothing of its owner's consent. Before you use one, read its owner's rules. Their
outlines come from the sets in [Logos](#logos), or from their owners' own sites. The same holds
for `comma-logo` and `comma-logo-tile` in `packages/invar_icons_color/`, the mark of Comma. The icon engines in `packages/desktop_icon_pack/` and `packages/mobile_icon_pack/` bundle vector glyph outlines
extracted from permissively licensed open-source icon libraries (`scripts/gen_desktop_icons.py`,
`scripts/desktop_icon_map.txt`, `scripts/gen_lucide_pack.py`, `scripts/lucide_map.txt`). The bundled Inter
Variable subsets live under `packages/{desktop,mobile}_tokens/fonts/`. Each upstream library and font retains its own
copyright notice and license below.

> **Build-time private icon hooks (`INVAR_DESKTOP_ICONS=central`, `INVAR_MOBILE_ICONS=central`)**: No licensed or
> commercial icon data (such as Central Icons by Iconists) is committed to or redistributed in this repository. The
> optional `scripts/deps_desktop_icons.sh` and `scripts/deps_mobile_icons.sh` hooks replace only the local
> `data_lucide.pion` / `pack.pion` slot during internal builds.

---

## 1. Lucide Icons (`lucide-static@1.94.0`)

- **Files**: `packages/desktop_icon_pack/src/data_lucide.pion`, `packages/mobile_icon_pack/src/pack.pion`
- **Source**: <https://lucide.dev/> / <https://github.com/lucide-icons/lucide> (npm `lucide-static@1.94.0`)
- **License**: ISC License (Feather-derived icons retain the MIT License below)
- **Copyright**:
  - `Copyright (c) 2026 Lucide Icons and Contributors`
  - `Copyright (c) 2013-present Cole Bemis` (for icons derived from Feather)
- **Modifications**: Selected 241 semantic glyphs encoded into compact base-62 vector commands on a 24×24 grid, with
  34 `-filled` solid pairs derived from Lucide outlines, `expand-corners` made of two corners of Lucide's `maximize`,
  and precomputed mathematical optical offsets.

```text
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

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
---

## 2. Tabler Icons (`@tabler/icons@3.60.0`)

- **Files**: `packages/desktop_icon_pack/src/data_tabler.pion`, `packages/mobile_icon_pack/src/data_tabler.pion`
- **Source**: <https://tabler.io/icons> / <https://github.com/tabler/tabler-icons> (npm `@tabler/icons@3.60.0`)
- **License**: MIT License
- **Copyright**: `Copyright (c) 2020-2026 Paweł Kuna`
- **Modifications**: Selected 241 outline and filled glyphs encoded into compact base-62 vector commands on a 24×24
  grid (with `users-filled` and the three solid speakers derived from Tabler's own outlines, and `expand-corners` made
  of two corners of its `maximize`) and precomputed mathematical optical offsets.

```text
MIT License

Copyright (c) 2020-2026 Paweł Kuna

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

---

## 3. Phosphor Icons (`@phosphor-icons/core@2.1.1`)

- **Files**: `packages/desktop_icon_pack/src/data_phosphor.pion`, `packages/mobile_icon_pack/src/data_phosphor.pion`
- **Source**: <https://phosphoricons.com/> / <https://github.com/phosphor-icons/core> (npm `@phosphor-icons/core@2.1.1`)
- **License**: MIT License
- **Copyright**: `Copyright (c) 2023 Phosphor Icons`
- **Modifications**: Selected 241 regular and fill glyphs normalized from 256×256 to a 24×24 grid, encoded into compact
  base-62 vector commands, with `expand-corners` made of two corners of Phosphor's `corners-out` and precomputed
  mathematical optical offsets.

```text
MIT License

Copyright (c) 2023 Phosphor Icons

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

---

## 4. Remix Icon (`remixicon@4.8.0`)

- **Files**: `packages/desktop_icon_pack/src/data_remix.pion`
- **Source**: <https://remixicon.com/> / <https://github.com/Remix-Design/RemixIcon> (npm `remixicon@4.8.0`)
- **License**: Apache License, Version 2.0 (pinned to `4.8.0`, the final release under Apache-2.0)
- **Copyright**: `Copyright (c) Remix Design`
- **Modifications**: Selected 241 line and fill glyphs encoded into compact base-62 vector commands on a 24×24 grid,
  with `expand-corners` made of two corners of Remix's `fullscreen-line` and precomputed mathematical optical offsets.

```text
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```

---

## Logos

- **Files**: `scripts/icon_logos.txt`, from which the logos of `packages/invar_icons/` and of the npm package `@invar-ui/icons` are made. Each row says
  which set its outline is from. In colour: `packages/invar_logos/`, and from it the logos of the npm package; which set each is from is in
  [`SOURCES.md`](packages/invar_logos/SOURCES.md).
- **Modifications**: each outline is written in lines and circles, brought to one size and to the middle of a 16×16 grid. Each drawing in colour is made
  shorter and brought to the same size and middle.
- **Trademarks**: the marks belong to their owners. None of the licenses below, nor that of this repository, grants a right to them.

| Set | License | Copyright |
| --- | --- | --- |
| [Simple Icons](https://github.com/simple-icons/simple-icons) (npm `simple-icons` 16.42.0, 13.21.0 and 9.0.0) | CC0 1.0 Universal | dedicated to the public domain |
| [Lobe Icons](https://github.com/lobehub/lobe-icons) (npm `@lobehub/icons-static-svg@1.107.0`) | MIT License, below | `Copyright (c) 2023 LobeHub` |
| [TDesign Icons](https://github.com/Tencent/tdesign-icons) 0.4.8 | MIT License, below | `Copyright (c) 2021-present TDesign` |
| [Remix Icon](https://github.com/Remix-Design/RemixIcon) (npm `remixicon@4.8.0`) | Apache License 2.0, [above](#4-remix-icon-remixicon480) | `Copyright (c) Remix Design` |
| [SVG Logos](https://github.com/gilbarbara/logos) (npm `@iconify-json/logos@1.2.21`) | CC0 1.0 Universal | dedicated to the public domain by Gil Barbara |
| [svgl](https://github.com/pheralb/svgl) 5.5.0 | MIT License, below | `Copyright (c) 2022 Pablo Hdez` |
| [theSVG](https://github.com/glincker/thesvg) (npm `@iconify-json/thesvg-color@1.2.42`) | MIT License, below | `Copyright (c) 2025 thesvg.org` |
| [Devicon](https://github.com/devicons/devicon) (npm `@iconify-json/devicon@1.2.96`) | MIT License, below | `Copyright (c) 2015 konpa` |
| [Dashboard Icons](https://github.com/homarr-labs/dashboard-icons) | Apache License 2.0, [above](#4-remix-icon-remixicon480) | the authors of Dashboard Icons |
| [Skill Icons](https://github.com/tandpfun/skill-icons) (npm `@iconify-json/skill-icons@1.2.4`) | MIT License, below | `Copyright (c) 2022 tandpfun` |
| [Ant Design Icons](https://github.com/ant-design/ant-design-icons) (npm `@iconify-json/ant-design@1.2.9`) | MIT License, below | `Copyright (c) 2018-present Ant UED` |
| The owner's own site or server, named in the row; of `nio` its logo on [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NIO_logo.svg), public domain | none: the mark is its owner's, shown to say whose something is | the owner of the mark |

```text
MIT License

Copyright (c) 2023 LobeHub
Copyright (c) 2021-present TDesign
Copyright (c) 2022 Pablo Hdez
Copyright (c) 2025 thesvg.org
Copyright (c) 2015 konpa
Copyright (c) 2022 tandpfun
Copyright (c) 2018-present Ant UED, https://xtech.antfin.com/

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

---

## 5. Bundled Fonts (SIL Open Font License 1.1)

- **Inter**: `packages/desktop_tokens/fonts/OFL-Inter.txt`, `packages/mobile_tokens/fonts/OFL-Inter.txt`,
  `packages/playground/fonts/OFL-Inter.txt`, `website/web/assets/OFL-Inter.txt`
- **Newsreader, Geist Mono, Plus Jakarta Sans, Space Grotesk, Nunito, Bricolage Grotesque** (subsets, from
  <https://github.com/google/fonts>): `packages/playground/assets/faces/OFL-*.txt`
  - Copyright 2016 The Inter Project Authors (<https://github.com/rsms/inter>), SIL Open Font License 1.1.
- **JetBrains Mono 2.211** (a subset, from <https://github.com/JetBrains/JetBrainsMono>; how it was made:
  [`website/README.md`](website/README.md)): `website/web/assets/OFL-JetBrainsMono.txt`
  - Copyright 2020 The JetBrains Mono Project Authors (<https://github.com/JetBrains/JetBrainsMono>), SIL Open Font
    License 1.1.
