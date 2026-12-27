# LabClone (랩클론)

[한국어](README.md) | [Website](https://chunwol.github.io/labclone/en/) | [Download](https://github.com/Chunwol/labclone/releases/latest) | [Manual](https://chunwol.github.io/labclone/en/manual.html) | [Features](https://chunwol.github.io/labclone/en/features.html)

LabClone is a USB drive that clones, deploys and repairs classroom PCs. Start the source PC from the drive and the others from the network. They all get the same Windows, each with its own name and IP address.

This repository holds the website, the documents and the release files. LabClone's own source code is not public. The source code of the GPL and LGPL programs it ships with is in the [release](https://github.com/Chunwol/labclone/releases/latest).

**The boot menu, the program on the drive and Windows PE are in Korean only.** The USB maker and the documents are also in English.

![Deploying to many PCs](img/deploy-run.png)

## Getting started

1. Download [LabClone-USB.exe](https://github.com/Chunwol/labclone/releases/latest/download/LabClone-USB.exe) and run it on Windows 10 or 11.
2. Enter your licence key. If you do not have one, press `Start the trial`: 30 days, 50 PCs per deployment. [How to buy](https://chunwol.github.io/labclone/en/buy.html)
3. Choose the USB drive and the tools. The program downloads what it needs, writes it to the drive and reads it back to verify.
4. Start a PC from the drive. On HP PCs, press `F9` right after turning it on.

| USB maker | Boot menu |
|---|---|
| ![Choose tools](img/usb-tools-en.png) | ![Boot menu](img/boot-menu.png) |

A drive that already has LabClone is not erased. The program checks it, rewrites only the files that changed and extends the date.

![A drive that already has LabClone](img/usb-made-en.png)

## Screens

| | |
|---|---|
| Clone a disk ![Clone a disk](img/disk.png) | Choose the PCs to deploy to ![Deployment](img/deploy-ready.png) |
| PC check results ![PC check results](img/check-done.png) | Windows PE ![Windows PE](img/pe.png) |

The other screens are in the [manual](https://chunwol.github.io/labclone/en/manual.html).

## Licence

- LabClone: [license agreement](LICENSE). All rights reserved. Organisations with a licence key may use it, and the trial runs for 30 days.
- Programs it ships with: each keeps its own licence. See [NOTICE.md](NOTICE.md) for the list and where to get the source.

Contact: chunwol@kakao.com

Made by Seokhyeon Im, Department of Computer Engineering
