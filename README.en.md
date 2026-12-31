# LabClone (랩클론)

[한국어](README.md) | [Website](https://chunwol.github.io/labclone/en/) | [Download](https://chunwol.github.io/labclone/en/download.html) | [Manual](https://chunwol.github.io/labclone/en/manual.html) | [Features](https://chunwol.github.io/labclone/en/features.html)

LabClone is a USB drive that clones, deploys and repairs classroom PCs. Start the source PC from the drive and the others from the network. They all get the same Windows, each with its own name and IP address.

This repository holds the website, the documents and the release files. LabClone's own source code is not public. The source code of the GPL and LGPL programs it ships with is in the [release](https://github.com/Chunwol/labclone/releases/latest).

From version 1.9.0 you choose Korean or English when you create the drive. The boot menu, the screens on the drive and on the receiving PCs, the window on cloned PCs, Windows PE and Windows 11 setup all use that language. **1.9.0 is not released yet.**

![Deploying to many PCs](img/deploy-run-en.png)

## Getting started

1. Get `LabClone-USB.exe` from the [download page](https://chunwol.github.io/labclone/en/download.html) and run it on Windows 10 or 11.
2. Choose `English`.
3. Schools, public institutions, non-profit organisations and individuals press `Start` next to `Free for non-commercial use`. There is no limit on time or number of PCs. Schools and organisations must [tell us by email](https://chunwol.github.io/labclone/en/#users) before they start. Anyone else enters a licence key. [Cost and licence keys](https://chunwol.github.io/labclone/en/buy.html)
4. Choose the USB drive and the tools. The program downloads what it needs, writes it to the drive and reads it back to verify.
5. Start a PC from the drive. On HP PCs, press `F9` right after turning it on.

| USB maker | Boot menu |
|---|---|
| ![Choose tools](img/usb-tools-en.png) | ![Boot menu](img/boot-menu-en.png) |

A drive that already has LabClone is not erased. The program checks it, rewrites only the files that changed.

![A drive that already has LabClone](img/usb-made-en.png)

## Screens

| | |
|---|---|
| Clone a disk ![Clone a disk](img/disk-en.png) | Choose the PCs to deploy to ![Deployment](img/deploy-ready-en.png) |
| PC check results ![PC check results](img/check-done-en.png) | Windows PE ![Windows PE](img/pe-en.png) |

The other screens are in the [manual](https://chunwol.github.io/labclone/en/manual.html).

## Licence

- LabClone: [license agreement](LICENSE). All rights reserved. Free for non-commercial use; any other use needs a licence key.
- Programs it ships with: each keeps its own licence. See [NOTICE.md](NOTICE.md) for the list and where to get the source.

Contact: chunwol@kakao.com. Schools, public institutions and non-profit organisations must email their name, where they will use LabClone and its size before they start. Their name and size are listed on the [website](https://chunwol.github.io/labclone/en/#users).

Made by Seokhyeon Im, Department of Computer Engineering
