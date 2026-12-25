# 오픈소스 고지 / Open source notice

랩클론에는 만든 사람이 다른 프로그램이 함께 들어 있다. [사용 계약](LICENSE)은 랩클론이 직접 만든 부분에만 적용되고, 아래 프로그램에는 각각의 라이선스가 적용된다. 랩클론은 이 프로그램들을 별도의 프로그램으로 실행한다.

LabClone ships with programs by other authors. The [license agreement](LICENSE) covers only LabClone's own parts. Each program below keeps its own licence. LabClone runs them as separate programs.

## 소스 받기 / Getting the source

GPL과 LGPL 프로그램의 소스는 랩클론을 받는 곳과 같은 [릴리즈](https://github.com/Chunwol/labclone/releases/latest)의 `labclone-버전-sources.tar`에 있다. 누구나 받을 수 있고 등록 키가 필요 없다.

The source code of the GPL and LGPL programs is in `labclone-<version>-sources.tar` of the same [release](https://github.com/Chunwol/labclone/releases/latest) that LabClone is downloaded from. Anyone can download it, no licence key is needed.

## USB에 들어가는 것 / What goes on the drive

| 대상 / What | 라이선스 / License | 소스 / Source |
|---|---|---|
| Clonezilla Live. 공식 파일을 고치지 않고 공식 서버에서 받는다 / unmodified, downloaded from its official server | GPL-2.0-or-later 등 / and others | https://clonezilla.org/downloads/src |
| Clonezilla에서 고친 것 / modified Clonezilla files: `boot/grub/grub.cfg`, `syslinux/*.cfg`, `etc/drbl/drbl.conf`, `etc/ocs/ocs-live.conf`, `usr/share/drbl/lang/bash/ko_KR.UTF-8` | [GPL-2.0-or-later](licenses/GPL-2.0.txt) | `sources.tar`의 / in `clonezilla/` |
| 텍스트 메뉴 / text menu: `dialogrc`, `dialog`, `fbterm`, `labclone-menu`, `brand.sh` | [GPL-2.0-or-later](licenses/GPL-2.0.txt). Copyright (c) 2026 임석현 (Chunwol) | `sources.tar`의 / in `clonezilla/` |
| 데비안 패키지 / Debian packages: Xorg, GTK, stress-ng 등 / and others (`live/zz-labclone-gui.squashfs`) | 파일 안의 / see `usr/share/doc/*/copyright` inside | GPL, LGPL이 들어간 것은 `sources.tar`의 `debian/`, 나머지는 `debian/packages.txt`에 적힌 데비안 저장소 / those with GPL or LGPL parts are in `debian/` of `sources.tar`, the rest in the Debian snapshot listed in `debian/packages.txt` |
| Firefox ESR. 고치지 않은 데비안 패키지 / unmodified Debian package | MPL-2.0 | `sources.tar`의 `debian/packages.txt`에 적힌 데비안 저장소 / the Debian snapshot listed there |
| Firefox 한국어 언어 팩 / Korean language pack (`labclone-pe-ko-*.zip`) | MPL-2.0 | https://archive.mozilla.org/pub/firefox/releases/ |
| Everything 언어 파일 / language file (`labclone-pe-ko-*.zip`) | [MIT](licenses/Everything.txt) | https://www.voidtools.com |
| D2Coding 글꼴 / font | [OFL-1.1](licenses/D2Coding-OFL.txt) | https://github.com/naver/d2codingfont |
| IBM Plex Sans KR 글꼴 / font | [OFL-1.1](licenses/IBMPlexSansKR-OFL.txt) | https://github.com/IBM/plex |

## USB를 만들 때 받는 것 / Downloaded when you create a drive

USB를 만드는 PC가 제공자의 서버에서 직접 받는다. 랩클론은 이 파일들을 다시 배포하지 않으며 사용 조건은 각 제공자의 것을 따른다. Windows 11과 Office는 사용하는 기관의 라이선스가 필요하다.

The PC that creates the drive downloads these from their providers. LabClone does not redistribute them, and the providers' terms apply. Windows 11 and Office require your organisation's own licence.

- Windows 11 (Microsoft)
- Windows PE를 한국어로 바꾸는 데 쓰는 한국어 Windows 11 평가판의 언어 파일, 글꼴, 입력기 / Language files, fonts and input method of the Korean Windows 11 evaluation edition, used to convert Windows PE (Microsoft)
- Hiren's BootCD PE (https://www.hirensbootcd.org)
- SystemRescue (https://www.system-rescue.org). GPL-3.0 등 / and others
- HP PC Hardware Diagnostics, HP BIOS Configuration Utility (HP)
- Dell Command | Configure (Dell)
- Lenovo Diagnostics (Lenovo)

Clonezilla는 National Center for High-Performance Computing(대만)의 프로그램이다. 랩클론은 Clonezilla, Microsoft, HP, Dell, Lenovo와 관련이 없는 별도의 제품이며 각 이름은 해당 소유자의 상표다.

Clonezilla is developed by the National Center for High-Performance Computing, Taiwan. LabClone is a separate product, not affiliated with Clonezilla, Microsoft, HP, Dell or Lenovo. All names are trademarks of their owners.
