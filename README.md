# 랩클론 (LabClone)

[English](README.en.md) | [홈페이지](https://chunwol.github.io/labclone/) | [내려받기](https://github.com/Chunwol/labclone/releases/latest) | [사용설명서](https://chunwol.github.io/labclone/manual.html) | [기능명세서](https://chunwol.github.io/labclone/features.html)

강의실 PC를 복제하고, 배포하고, 고치는 USB다. 원본 PC 한 대를 USB로 켜고 나머지를 랜으로 켜면 같은 Windows가 들어가고, PC마다 이름과 IP도 맞춰진다.

이 저장소에는 홈페이지와 설명서, 배포 파일이 있다. 랩클론의 소스는 공개하지 않는다. 함께 들어 있는 GPL, LGPL 프로그램의 소스는 [릴리즈](https://github.com/Chunwol/labclone/releases/latest)에서 받을 수 있다.

![여러 PC에 배포](img/deploy-run.png)

## 시작하기

1. [LabClone-USB.exe](https://github.com/Chunwol/labclone/releases/latest/download/LabClone-USB.exe)를 받아 Windows 10이나 11에서 실행한다.
2. 학교, 공공기관, 비영리 단체, 개인은 `비영리목적 무료`의 `시작`을 누른다. 기한과 PC 대수에 제한이 없다. 학교와 기관은 쓰기 전에 [메일로 알려야](https://chunwol.github.io/labclone/#users) 한다. 그 밖에는 등록 키를 넣는다. [비용과 등록 키](https://chunwol.github.io/labclone/buy.html)
3. USB와 넣을 도구를 고른다. 필요한 파일은 프로그램이 받아서 굽고, 다시 읽어 확인한다.
4. PC를 이 USB로 켠다. HP는 전원을 켜고 `F9`를 누른다.

| USB 만들기 | 부팅 메뉴 |
|---|---|
| ![넣을 도구 고르기](img/usb-tools.png) | ![부팅 메뉴](img/boot-menu.png) |

이미 만든 USB를 꽂으면 지우지 않고 검사한 뒤, 바뀐 파일만 새로 쓴다.

![이미 만든 USB](img/usb-made.png)

## 화면

| | |
|---|---|
| 디스크 복제 ![디스크 복제](img/disk.png) | 이름과 IP 정하고 배포 시작 ![배포할 PC](img/deploy-ready.png) |
| PC 검사 결과 ![PC 검사 결과](img/check-done.png) | Windows PE ![Windows PE](img/pe.png) |

나머지 화면은 [사용설명서](https://chunwol.github.io/labclone/manual.html)에 있다.

## 라이선스

- 랩클론: [사용 계약](LICENSE). 모든 권리를 보유하며, 비영리 목적이면 무료로 쓸 수 있고 그 밖에는 등록 키가 필요하다.
- 함께 들어 있는 프로그램: 각자의 라이선스를 따른다. 목록과 소스 받는 곳은 [NOTICE.md](NOTICE.md)에 있다.

문의: chunwol@kakao.com. 학교, 공공기관, 비영리 단체는 쓰기 전에 기관 이름, 쓰는 곳, 규모를 알려야 한다. 알린 기관은 이름과 규모가 [홈페이지 목록](https://chunwol.github.io/labclone/#users)에 올라간다.

만든 사람: 컴퓨터공학부 임석현
