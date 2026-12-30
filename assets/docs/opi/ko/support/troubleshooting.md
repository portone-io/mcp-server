---
title: 문제 해결
description: 결제 및 본인인증 연동 중 발생하는 문제를 확인하고 해결하는 방법을 안내합니다.
targetVersions:
  - v1
  - v2
---

## 결제·인증 팝업이 열리지 않거나 결과가 돌아오지 않아요

팝업이 아예 열리지 않으면 먼저 브라우저에서 해당 사이트의 팝업을 허용했는지 확인하세요.
팝업을 허용했는데도 열리지 않거나, 인증을 마친 뒤 원래 결제창이 빈 화면에 멈추고 SDK 응답이 오지 않는다면 `Cross-Origin-Opener-Policy`(COOP) 응답 헤더를 확인하세요.

이 헤더가 `same-origin`이면 브라우저가 다른 출처의 팝업과 팝업을 연 창 사이의 연결을 끊을 수 있습니다.
이때 팝업이 열려 있어도 닫힌 것으로 감지되거나 인증 결과가 원래 창에 전달되지 않을 수 있습니다.

### 확인 및 조치 방법

1. 브라우저 개발자 도구의 네트워크(Network) 탭을 열고 결제나 본인인증을 호출하는 가맹점 페이지를 새로고침합니다. 해당 페이지의 문서 응답 헤더에서 `Cross-Origin-Opener-Policy`의 값을 확인합니다.
2. 값이 `same-origin`이라면 결제·본인인증을 호출하는 페이지에 `Cross-Origin-Opener-Policy: same-origin-allow-popups`를 적용해 보세요.
3. 문제가 발생한 브라우저에서 다시 시도합니다. 팝업이 열리고 SDK에 결과가 전달되는지 확인하세요.

팝업을 여는 방식과 브라우저에 따라 `same-origin-allow-popups`를 적용해도 문제가 남을 수 있습니다.

헤더 동작에 대한 자세한 내용은 [HTML 표준의 Cross-origin opener policies](https://html.spec.whatwg.org/multipage/browsers.html#cross-origin-opener-policies)를 참고해 주세요.
