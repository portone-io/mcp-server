---
title: 퀵 가이드
description: 결제연동 퀵 가이드
customLayout: InteractiveDocs
targetVersions:
  - v2
versionVariants:
  v1: /opi/ko/integration/ready/readme?v=v1
---

퀵 가이드 내용을 포함한 포트원 결제 연동 샘플 프로젝트를 [GitHub 저장소](https://github.com/portone-io/portone-sample)에서 추가로 확인하실 수 있습니다.

## 브라우저 측

<!-- SECTION client:import-portone-sdk START -->

### 포트원 브라우저 SDK 불러오기

포트원 브라우저 SDK를 불러옵니다.

<!-- CONDITIONAL CONTENT language=frontend/React START -->

아래 명령어로 브라우저 SDK를 설치합니다.

![NPM Version](https://img.shields.io/npm/v/%40portone%2Fbrowser-sdk)

<div class="tabs-container">

<div class="tabs-content" data-title="npm">

```shell
npm install --save @portone/browser-sdk
```

</div>

<div class="tabs-content" data-title="yarn">

```shell
yarn add @portone/browser-sdk
```

</div>

<div class="tabs-content" data-title="pnpm">

```shell
pnpm add @portone/browser-sdk
```

</div>

<div class="tabs-content" data-title="bun">

```shell
bun add @portone/browser-sdk
```

</div>

<div class="tabs-content" data-title="deno">

```shell
deno add npm:@portone/browser-sdk
```

</div>

<div class="tabs-content" data-title="ni">

```shell
ni @portone/browser-sdk
```

</div>

</div>

<!-- CONDITIONAL CONTENT language=frontend/React END -->

<!-- SECTION client:import-portone-sdk END -->

<!-- SECTION client:fetch-item START -->

### 상품 정보 불러오기

서버로부터 결제할 상품의 정보를 불러옵니다.

<!-- SECTION client:fetch-item END -->

<!-- SECTION client:request-payment START -->

### 결제 요청

포트원 브라우저 SDK를 사용하여 결제를 요청합니다.

- storeId: string

  **상점 아이디**

  포트원 계정에 생성된 상점을 식별하는 고유한 값으로 [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel) 우측 상단에서 확인할 수 있습니다.
- channelKey: string

  **채널 키**

  포트원에 등록된 결제 채널 중 하나를 지정합니다.

  [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel)에서 채널 연동 후 채널 키를 확인할 수 있습니다.

  채널 키와 채널 그룹 ID 중 하나를 지정해야 합니다.
- paymentId: string

  **결제 ID**

  고객사에서 결제마다 고유한 ID를 정합니다.

  이미 결제 완료된 `paymentId`로 결제를 요청하는 경우 실패합니다.
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' START -->

  토스페이먼츠에서는 6\~64자의 영문 대소문자, 숫자, 특수문자 `-`, `_`, `=`를 사용할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kcp' START -->

  KCP에서는 40자 이하의 영문 대소문자, 숫자를 사용할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kcp' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' START -->

  스마트로에서는 40자 이하의 영문 대소문자, 숫자를 사용할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kpn' START -->

  한국결제네트웍스에서는 32자 이하의 영문 대소문자, 숫자를 사용할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kpn' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'inicis' START -->

  KG이니시스에서는 40자 이하의 ASCII 문자를 사용할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'inicis' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kicc' START -->

  KICC에서는 40자 이하의 영문 대소문자, 숫자, 특수문자 `-`, `_`를 사용할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kicc' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'payletter' START -->

  페이레터에서는 50자 이하의 영문 대소문자, 숫자를 사용할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'payletter' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'galaxia' START -->

  갤럭시아머니트리에서는 최대 64자까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'galaxia' END -->
- orderName: string

  **주문명**
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' START -->

  토스페이먼츠에서는 최대 100자까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'nice' START -->

  나이스페이먼츠의 경우 최대 40바이트까지 입력할 수 있으며, 사용 가능한 특수문자는 아래와 같습니다.

  - 사용 가능: `_`
  - 사용 불가: `% & | $ - + = [ ]`
  - 사용 가능하나 권장하지 않음: `( )`

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'nice' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kcp' START -->

  NHN KCP에서는 최대 100바이트까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kcp' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' START -->

  스마트로에서는 최대 40바이트까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kpn' START -->

  한국결제네트웍스에서는 최대 256바이트까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kpn' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'inicis' START -->

  KG이니시스에서는 최대 40바이트까지 입력할 수 있으며, 40바이트 초과시 37바이트에서 잘리고 "..."가 추가됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'inicis' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'welcome' START -->

  웰컴페이먼츠에서는 최대 40바이트까지 입력할 수 있으며, 40바이트 초과시 37바이트에서 잘리고 "..."가 추가됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'welcome' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'ksnet' START -->

  KSNET에서는 EUC-KR 기준 최대 50바이트까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'ksnet' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'naver' START -->

  네이버페이에서는 최대 128자까지 입력할 수 있습니다.
  `bypass.naverpay.productItems`의 개수에 따라 주문명 뒤에 `외 X개`가 붙으므로,
  주문명을 `bypass.naverpay.productItems[0].name`과 똑같이 입력하는 것이 권장됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'naver' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kakao' START -->

  카카오페이에서는 최대 100자까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kakao' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'tosspay' START -->

  토스페이에서는 최대 255자까지 입력할 수 있습니다. 공백으로만 설정할 수 없고, `\`와 `,`를 포함할 수 없습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'tosspay' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'hyphen' START -->

  하이픈에서는 최대 1000바이트까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'hyphen' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'mobilians' START -->

  모빌리언스에서 최대 255바이트까지 입력할 수 있습니다.
  모빌리언스 상품권결제에서 최대 50bytes까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'mobilians' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kicc' START -->

  KICC에는 50바이트까지만 전달됩니다. 해외 결제의 위챗페이, 알리페이 플러스에서는 영문만 사용하는 것을 권장합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kicc' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'payletter' START -->

  페이레터에서는 최대 100자까지 입력할 수 있습니다. `<`, `>`와 제어 문자는 사용할 수 없습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'payletter' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'hecto_global' START -->

  헥토파이낸셜 해외결제에서는 UTF-8 기준 최대 128바이트까지 입력할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'hecto_global' END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'triple_a' START -->

  Triple-A로 전달되지 않으며 포트원 결제 내역 확인 시에만 사용됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'triple_a' END -->
- totalAmount: number

  **결제 금액**

  결제 금액을 정수로 나타냅니다.

  해외 통화의 경우 통화의 최소 단위(minor unit)를 기준으로 합니다. 예를 들어, USD의 최소 단위는 센트(0.01 USD)이므로, 6 USD의 경우 100배하여 600으로 입력합니다.

  최소 단위는 [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)에 표준화된 것을 기준으로 합니다.
  - KRW: 1배
  - USD: 100배
  - JPY: 1배
- currency: string

  **결제 통화**

  원화 결제 시 `KRW`입니다.
  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

  토스페이먼츠는 `KRW`만 지원합니다. 페이팔 결제에서는 `USD`만 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

  나이스페이먼츠는 `KRW`와 `USD`를 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

  스마트로는 `KRW`와 `USD`를 지원합니다. 상점 아이디의 설정에 따라 결제 통화가 고정되어 `currency`와 일치하지 않을 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) START -->

  한국결제네트웍스는 `KRW`와 `USD`를 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

  KSNET은 `KRW`와 `USD`를 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

  NHN KCP는 `KRW`와 `USD`를 지원합니다. `USD`는 별도 계약이 필요합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

  KG이니시스 카드 결제는 `KRW`와 `USD`를 지원합니다. 그 외 결제수단은 `KRW`만 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) START -->

  KG이니시스 일본결제는 `JPY`만 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

  KICC 국내 결제는 `KRW`만 지원합니다. 해외 결제는 `KRW`와 `USD`를 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) START -->

  페이레터 국내 결제는 `KRW`만 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) START -->

  갤럭시아머니트리는 `KRW`만 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) START -->

  카카오페이는 `KRW`만 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['naver'].includes(name) START -->

  네이버페이는 `KRW`만 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['naver'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['tosspay'].includes(name) START -->

  토스페이는 `KRW`만 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['tosspay'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) START -->

  헥토파이낸셜 해외결제에서는 발급받은 상점 아이디에 설정된 통화를 입력합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

  Triple-A에서 사용 가능한 통화 목록은 [Triple-A 공식 문서](https://developers.triple-a.io/docs/triplea-api-doc/8974dfffa9418-presentment-currencies-for-crypto-payments)에서 확인할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->
- payMethod: string

  **결제수단 구분코드**

  PG사별 지원되는 결제수단이 모두 상이합니다.

  [각 PG사별 결제 연동 가이드](https://developers.portone.io/opi/ko/integration/pg/v2/readme?v=v2)를 참고하세요
  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

  토스페이먼츠에서 지원하는 결제수단은 아래와 같습니다. 휴대폰 소액결제, 간편결제, 상품권 결제는 별도 계약이 필요합니다.

  - 카드: `CARD`
  - 실시간 계좌이체: `TRANSFER`
  - 가상계좌: `VIRTUAL_ACCOUNT`
  - 휴대폰 소액결제: `MOBILE`
  - 상품권: `GIFT_CERTIFICATE`
  - 간편결제: `EASY_PAY`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['nice', 'inicis', 'kcp', 'welcome', 'galaxia', 'payletter'].includes(name) START -->

  지원하는 결제수단은 아래와 같습니다.

  - 카드: `CARD`
  - 실시간 계좌이체: `TRANSFER`
  - 가상계좌: `VIRTUAL_ACCOUNT`
  - 휴대폰 소액결제: `MOBILE`
  - 상품권: `GIFT_CERTIFICATE`
  - 간편결제: `EASY_PAY`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['nice', 'inicis', 'kcp', 'welcome', 'galaxia', 'payletter'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro', 'kpn', 'ksnet'].includes(name) START -->

  지원하는 결제수단은 아래와 같습니다.

  - 카드: `CARD`
  - 실시간 계좌이체: `TRANSFER`
  - 가상계좌: `VIRTUAL_ACCOUNT`
  - 휴대폰 소액결제: `MOBILE`
  - 간편결제: `EASY_PAY`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro', 'kpn', 'ksnet'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

  KICC 국내 결제에서 지원하는 결제수단은 아래와 같습니다.

  - 카드: `CARD`
  - 실시간 계좌이체: `TRANSFER`
  - 가상계좌: `VIRTUAL_ACCOUNT`
  - 휴대폰 소액결제: `MOBILE`
  - 간편결제: `EASY_PAY`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) START -->

  KG이니시스 일본결제에서 지원하는 결제수단은 아래와 같습니다.

  - 카드: `CARD`
  - 편의점 결제: `CONVENIENCE_STORE`
  - 간편결제: `EASY_PAY`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) START -->

  헥토파이낸셜 해외결제에서 지원하는 결제수단은 아래와 같습니다.

  - 카드: `CARD`
  - 간편결제: `EASY_PAY`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao', 'naver', 'tosspay'].includes(name) START -->

  간편결제(`EASY_PAY`)만 지원합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao', 'naver', 'tosspay'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) START -->

  엑심베이에서는 결제수단과 관계없이 `CARD`를 입력합니다. 결제창에는 MID에 설정된 결제수단이 표시되며, 특정 결제수단만 표시하려면 `bypass.eximbay_v2`를 사용합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) END -->

<!-- CONDITIONAL CONTENT pgName=(name) => name === 'eximbay' START -->

- card?: object

  **카드 결제 설정**

  - cardCompany?: string

    **카드사 다이렉트 호출 시 필요한 카드사 식별 값**

    구매자가 카드사를 선택하지 않고 지정한 카드사의 결제창으로 바로 이동합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'nice', 'smartro', 'kpn', 'inicis', 'ksnet', 'kicc'].includes(name) START -->

    지원하는 카드사는 아래와 같습니다.

    - `KOREA_DEVELOPMENT_BANK` (KDB산업은행 카드)
    - `KFCC` (새마을금고 카드)
    - `SHINHYUP` (신협 카드)
    - `EPOST` (우체국 카드)
    - `SAVINGS_BANK_KOREA` (저축은행 카드)
    - `KAKAO_BANK` (카카오뱅크 카드)
    - `WOORI_CARD` (우리카드)
    - `BC_CARD` (BC카드)
    - `GWANGJU_CARD` (광주카드)
    - `SAMSUNG_CARD` (삼성카드)
    - `SHINHAN_CARD` (신한카드)
    - `HYUNDAI_CARD` (현대카드)
    - `LOTTE_CARD` (롯데카드)
    - `SUHYUP_CARD` (수협카드)
    - `CITI_CARD` (씨티카드)
    - `NH_CARD` (NH농협카드)
    - `JEONBUK_CARD` (전북카드)
    - `JEJU_CARD` (제주카드)
    - `HANA_CARD` (하나카드)
    - `KOOKMIN_CARD` (국민카드)
    - `K_BANK` (케이뱅크 카드)
    - `TOSS_BANK` (토스뱅크 카드)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'nice', 'smartro', 'kpn', 'inicis', 'ksnet', 'kicc'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    NHN KCP에서 지원하는 카드사는 아래와 같습니다.

    - `KOREA_DEVELOPMENT_BANK` (KDB산업은행 카드)
    - `KFCC` (새마을금고 카드)
    - `SHINHYUP` (신협 카드)
    - `EPOST` (우체국 카드)
    - `SAVINGS_BANK_KOREA` (저축은행 카드)
    - `KAKAO_BANK` (카카오뱅크 카드)
    - `WOORI_CARD` (우리카드)
    - `BC_CARD` (BC카드)
    - `GWANGJU_CARD` (광주카드)
    - `SAMSUNG_CARD` (삼성카드)
    - `SHINHAN_CARD` (신한카드)
    - `HYUNDAI_CARD` (현대카드)
    - `LOTTE_CARD` (롯데카드)
    - `SUHYUP_CARD` (수협카드)
    - `CITI_CARD` (씨티카드)
    - `NH_CARD` (NH농협카드)
    - `JEJU_CARD` (제주카드)
    - `HANA_CARD` (하나카드)
    - `KOOKMIN_CARD` (국민카드)
    - `K_BANK` (케이뱅크 카드)
    - `TOSS_BANK` (토스뱅크 카드)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에서 카드사 단독 노출과 함께 할부를 설정하려면 `card.installment.monthOption.fixedMonth`를 반드시 전달해야 합니다. 전달하지 않으면 일시불로 결제됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    나이스페이먼츠에서 카드사 단독 노출 시 `card.installment.monthOption.fixedMonth`를 반드시 지정해야 합니다. 결제 금액이 할부 지원 금액 미만이면 할부 개월 수를 `0`으로 전달합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서 전북카드, 카카오뱅크 카드는 Windows에서만 단독 노출할 수 있습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    NHN KCP에서 카드사 단독 노출 시 `bypass.kcp_v2.site_name`을 지정해야 할 수 있습니다. 자세한 사항은 해당 파라미터 설명을 참고해 주세요.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) START -->

    한국결제네트웍스에서 카드사 단독 노출 시 아래 3가지 약관 동의 절차가 고객사 페이지에 있어야 합니다. 영어 약관이 필요하면 URL 뒤에 `&langType=ENG`를 추가합니다.

    - `https://www.firstpay.co.kr/jsp/common/agreementPopup.jsp?type=1` (전자금융거래 이용약관)
    - `https://www.firstpay.co.kr/jsp/common/agreementPopup.jsp?type=3` (개인정보 수집 및 이용처리 동의)
    - `https://www.firstpay.co.kr/jsp/common/agreementPopup.jsp?type=4` (개인정보 제3자 제공 동의)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

    KG이니시스에서 카드사 단독 노출을 사용하려면 별도 계약이 필요합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->
  - availableCards?: string\[]

    **일부 카드사만 노출 설정**

    일부 카드사만을 선택 가능하게 하고 싶은 경우 사용하는 옵션입니다.

    입력할 수 있는 카드사 코드는 `cardCompany`와 같습니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 `cardCompany`를 입력하면 `availableCards`는 무시되고 지정한 카드사만 사용됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'kpn', 'inicis'].includes(name) START -->

  - useFreeInterestFromMall?: boolean

    **상점분담 무이자 활성화 여부**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에서 상점 분담 무이자 할부를 이용하려면 별도 계약이 필요합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) START -->

    페이레터에서는 `true`로 입력하면 페이레터에 설정된 상점 분담 무이자 할부 개월이 결제창에 표시됩니다. 페이레터와 상점 분담 무이자 계약이 필요합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'kpn', 'inicis'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'inicis'].includes(name) START -->

  - useInstallment?: boolean

    할부 사용 가능 여부

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'inicis'].includes(name) END -->

  - installment?: object

    **할부 설정**

    신용카드 결제 시 할부 관련 설정을 제어합니다.

    **사용 예시**

    **3개월 고정 할부**

    ```typescript
    installment: {
      monthOption: {
        fixedMonth: 3
      }
    }
    ```

    **2\~6개월 할부 선택**

    ```typescript
    installment: {
      monthOption: {
        availableMonthList: [2, 3, 4, 5, 6]
      }
    }
    ```

    **무이자 할부 설정 (삼성카드 2,3개월)**

    ```typescript
    installment: {
      freeInstallmentPlans: [{
        cardCompany: 'SAMSUNG_CARD',
        months: [2, 3]
      }]
    }
    ```

    **주의사항**

    - 일반적으로 5만원 이상부터 할부가 가능합니다
    - 1개월 할부는 일시불과 동일하게 처리됩니다
    - 카드 다이렉트 호출 시 고정 할부만 가능한 PG사가 있습니다
    - 무이자 할부는 가맹점이 수수료를 부담하는 방식입니다

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'smartro'].includes(name) START -->

    토스페이먼츠, 스마트로에서 신용카드 할부를 이용하려면 별도 계약이 필요합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'smartro'].includes(name) END -->

    - freeInstallmentPlans?: object\[]

      **무이자 할부 설정**

      상점 부담 무이자 할부를 이용하려면 PG사와 사전 협의가 필요합니다.
      요청에 상점 부담 무이자 필드를 직접 설정해야 하는지 PG사에 확인해 주세요.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

      토스페이먼츠에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

      나이스페이먼츠에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

      KG이니시스에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

      NHN KCP에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

      KSNET에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) START -->

      웰컴페이먼츠에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro', 'kpn', 'inicis'].includes(name) START -->

      스마트로, 한국결제네트웍스, KG이니시스에서 상점 부담 무이자 할부를 이용하려면 별도 계약이 필요합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro', 'kpn', 'inicis'].includes(name) END -->

      - cardCompany: string

        **무이자 할부를 제공하는 카드사**
      - months: number\[]

        **무이자 할부를 제공하는 개월 수**

    - monthOption?: object

      **할부 개월 수 설정**

      `fixedMonth`와 `availableMonthList` 중 하나만 입력합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

      토스페이먼츠는 `fixedMonth`와 `availableMonthList`를 지원합니다. 일시불(`0`)과 2개월부터 12개월까지의 할부를 설정할 수 있습니다. `availableMonthList`를 사용하면 배열의 최댓값이 고객이 선택할 수 있는 최대 할부 개월 수가 됩니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

      나이스페이먼츠에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

      KG이니시스에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

      NHN KCP에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

      스마트로에서 고정 할부만 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

      KSNET에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) START -->

      웰컴페이먼츠에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) START -->

      KPN에서 고정 할부만 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss_brandpay'].includes(name) START -->

      토스 브랜드페이에서 고정 할부만 지원합니다. `availableMonthList`에 2개 이상의 값이 있으면 오류가 발생합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss_brandpay'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

      KSNET 간편결제에서는 네이버페이, 카카오페이, L페이만 할부 개월 수를 설정할 수 있습니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->

      - fixedMonth: number

        **구매자가 선택할 수 없도록 고정된 할부 개월수**

        구매자가 할부 개월 수를 선택할 수 있도록 하려면 `availableMonthList`를 사용해주세요.

        일시불은 `0`으로 설정합니다.
        <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

        토스페이먼츠에서는 현대카드는 1만원, 그 외 카드는 5만원 이상 결제에만 적용됩니다.

        <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
        <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) START -->

        카카오페이에서는 결제 금액이 5만원 미만이어도 이 값이 있으면 체크카드로 결제할 수 없습니다.

        <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'smartro', 'inicis'].includes(name) START -->

      - availableMonthList: number\[]

        **구매자가 선택할 수 있는 할부 개월수 리스트**

        구매자가 할부 개월 수를 선택할 수 없도록 하려면 `fixedMonth`를 사용해주세요.

        목록에 `0`을 포함하면 일시불도 선택할 수 있습니다. 예를 들어 `[0, 2, 3, 4, 5, 6]`이면 일시불과 2\~6개월 할부를 선택할 수 있습니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'smartro', 'inicis'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'smartro'].includes(name) START -->

  - useCardPoint?: boolean

    **카드 포인트 사용 설정**
    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' START -->

    토스페이먼츠에서 카드 포인트 사용을 제어합니다. `true`로 설정하면 카드 포인트 사용이 체크된 상태로 결제창이 열리고, `false`로 설정하거나 값을 지정하지 않으면 구매자가 직접 카드 포인트 사용 여부를 선택할 수 있습니다. 별도 계약이 필요합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice', 'inicis'].includes(name) START -->

    나이스페이먼츠, KG이니시스에서 카드사 포인트를 사용하려면 별도 계약이 필요합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice', 'inicis'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 `true`로 설정하면 결제창에서 카드사 포인트 사용 여부를 선택할 수 있습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'smartro'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis'].includes(name) START -->

  - useAppCardOnly?: boolean

    **앱 카드만 허용할지 여부**
    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' START -->

    토스페이먼츠에서 특정 카드사(국민, 농협, 롯데, 삼성, 신한, 우리, 현대)의 앱카드 결제만 사용할지 여부를 설정합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에서 씨티카드에는 적용되지 않습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis'].includes(name) END -->

<!-- CONDITIONAL CONTENT pgName=(name) => name === 'eximbay' END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "virtualAccount" START -->

- virtualAccount?: object

  **가상계좌 결제 설정**

  `payMethod`가 `VIRTUAL_ACCOUNT`일 때 사용합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name !== 'kcp' START -->

  - cashReceiptType?: string

    **현금영수증 유형**

    토스페이먼츠, KG이니시스, 스마트로, 웰컴페이먼츠, 한국결제네트웍스에서 지원합니다. 동작은 PG에 따라 다릅니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에서는 기본값으로 사용되고 UI에서 변경 가능합니다. 단, `ANONYMOUS`의 경우는 현금영수증 설정이 표시되지 않습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) START -->

    KG이니시스, 웰컴페이먼츠에서는 `ANONYMOUS`인 경우 현금영수증 설정이 표시되지 않습니다. 이외의 값은 무시됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서는 UI를 건너뛸 때 필수이며, `bankCode`와 함께 사용해야 합니다. 이외에는 무시됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) START -->

    한국결제네트웍스에서는 `ANONYMOUS`인 경우 현금영수증 설정이 표시되지 않고, `ANONYMOUS` 이외의 값일 경우 UI에서 현금영수증 정보 입력이 강제됩니다.
    지정하지 않으면 현금영수증 정보 입력은 선택입니다.

    `PERSONAL`과 `CORPORATE`의 차이는 없습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) START -->

    페이레터에서는 입력하면 결제창에 현금영수증 발급 창이 표시됩니다. 발급 유형과 식별 번호는 구매자가 결제창에서 직접 입력하므로, 이 값과 `customerIdentifier`는 페이레터로 전달되지 않습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name !== 'kcp' END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'kcp'].includes(name) START -->

  - customerIdentifier?: string

    **현금영수증 구매자 번호**

    카드일련번호, 주민등록번호, 사업자등록번호, 휴대전화번호 중 하나입니다. 스마트로에서 PG UI를 건너뛸 때 사용합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서는 UI를 건너뛰고 `cashReceiptType`이 `ANONYMOUS`가 아닐 때 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'kcp'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'kpn'].includes(name) START -->

  - fixedOption?: oneof object

    **고정식 가상계좌 설정**

    - `pgAccountId`와 `accountNumber` 중 하나만 입력해주세요.

    * pgAccountId?: string

      결제대행사로부터 사전에 가상계좌를 발급받은 경우, 그 번호를 입력해주세요.

    * accountNumber?: string

      고정하여 사용할 가상계좌 번호를 입력해주세요.

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'kpn'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'kpn'].includes(name) START -->

  - bankCode?: string

    **은행**

    가상계좌를 발급할 은행입니다. KCP와 스마트로에서 지원합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    NHN KCP에서는 `availableBanks`에 은행 하나만 지정한 것처럼 동작합니다. `availableBanks`가 우선합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서는 설정하면 UI가 열리지 않고 바로 가상계좌가 발급됩니다. 에스크로 결제에서는 사용할 수 없습니다. 지원하는 은행은 아래와 같습니다.

    - `INDUSTRIAL_BANK_OF_KOREA` (기업은행)
    - `KOOKMIN_BANK` (국민은행)
    - `NH_NONGHYUP_BANK` (NH농협은행)
    - `WOORI_BANK` (우리은행)
    - `SC_BANK_KOREA` (SC제일은행)
    - `DAEGU_BANK` (대구은행)
    - `BUSAN_BANK` (부산은행)
    - `GWANGJU_BANK` (광주은행)
    - `EPOST` (우체국)
    - `HANA_BANK` (하나은행)
    - `SHINHAN_BANK` (신한은행)
    - `K_BANK` (케이뱅크)
    - `SUHYUP_BANK` (수협은행)
    - `JEONBUK_BANK` (전북은행)
    - `KYONGNAM_BANK` (경남은행)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kcp', 'kpn'].includes(name) END -->

  - accountExpiry?: object

    **가상계좌 입금 만료 기한**

    토스페이먼츠, KG이니시스, NHN KCP에서 지원합니다.

    `validHours`와 `dueDate` 중 하나만 지정합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에서는 초 단위로 전달됩니다. 최대 2160시간(90일)까지 설정 가능합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    KCP에서는 초 단위로 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

    KG이니시스에서는 분 단위로 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->

    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) START -->

    모빌리언스 가상계좌 결제에서 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) END -->

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice', 'galaxia', 'kicc'].includes(name) START -->

    나이스페이먼츠, 갤럭시아머니트리, KICC 가상계좌 결제에서 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice', 'galaxia', 'kicc'].includes(name) END -->

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc', 'payletter'].includes(name) START -->

    KICC, 페이레터에서는 입력한 값을 KST 기준 날짜와 시각으로 변환해 전달합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc', 'payletter'].includes(name) END -->

    - validHours?: number

      **유효 시간**

      입금 기한을 시간 단위로 지정합니다. 예를 들어 `3`을 전달하면 지금으로부터 3시간 후가 입금 기한으로 지정됩니다.
    - dueDate?: string

      **만료 시각**

      RFC 3339 date-time 형식(예: `2025-01-01T23:59:59+09:00`)으로 입력하며, 시간대를 반드시 포함해야 합니다. 미래 시각만 허용됩니다.

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "virtualAccount" END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "transfer" START -->

- transfer?: object

  **계좌이체 결제 설정**

  `payMethod`가 `TRANSFER`일 때 사용합니다.

  - cashReceiptType?: string

    **현금영수증 유형**

    토스페이먼츠, NICE페이먼츠, KG이니시스, 스마트로, KSNET, 웰컴페이먼츠, 한국결제네트웍스에서 지원합니다. 동작은 PG에 따라 다릅니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에서는 기본값으로 사용되고 UI에서 변경 가능합니다. 단, `ANONYMOUS`의 경우는 현금영수증 설정이 표시되지 않습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    NICE페이먼츠에서는 PG UI를 건너뛸 때 필수입니다. 이외에는 무시됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'ksnet', 'welcome'].includes(name) START -->

    KG이니시스, KSNET, 웰컴페이먼츠에서는 `ANONYMOUS`인 경우 현금영수증 설정이 표시되지 않습니다. 이외의 값은 무시됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'ksnet', 'welcome'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서는 PG UI를 건너뛸 때 필수입니다. 설정할 경우 자동으로 PG UI를 건너뜁니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) START -->

    한국결제네트웍스에서는 `ANONYMOUS`인 경우 현금영수증 설정이 표시되지 않고, `ANONYMOUS` 이외의 값일 경우 UI에서 현금영수증 정보 입력이 강제됩니다.
    지정하지 않으면 현금영수증 정보 입력은 선택입니다.

    `PERSONAL`과 `CORPORATE`의 차이는 없습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) START -->

    페이레터에서는 가상계좌의 `cashReceiptType`과 같이 결제창에 현금영수증 발급 창을 표시할지만 결정합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['inicis', 'kcp'].includes(name) START -->

  - customerIdentifier?: string

    **현금영수증 구매자 번호**

    카드일련번호, 주민등록번호, 사업자등록번호, 휴대전화번호 중 하나입니다. NICE페이먼츠와 스마트로에서 PG UI를 건너뛸 때 사용합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    NICE페이먼츠에서는 PG UI를 건너뛰고 `cashReceiptType`이 `ANONYMOUS`가 아닐 때 필수입니다. 이외에는 무시됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서는 PG UI를 건너뛰고 `cashReceiptType`이 `ANONYMOUS`가 아닐 때 필수입니다. 설정할 경우 자동으로 PG UI를 건너뜁니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET에서는 휴대전화번호와 사업자등록번호를 숫자만 입력해야 합니다. 하이픈(`-`) 등 다른 문자가 포함되면 결제는 정상 승인되지만 현금영수증이 발급되지 않습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['inicis', 'kcp'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' START -->

  - bankCode?: string

    **단독 노출 은행**

    구매자가 은행을 선택하지 않고 입력한 은행이 자동 선택되도록 합니다.

    <details>

    <summary>지원 은행 코드</summary>

    - `BANK_INDUSTRIAL_BANK_OF_KOREA` (기업은행)
    - `BANK_KOOKMIN_BANK` (국민은행)
    - `BANK_SUHYUP_BANK` (수협은행)
    - `BANK_NH_NONGHYUP_BANK` (농협은행)
    - `BANK_WOORI_BANK` (우리은행)
    - `BANK_SC_BANK_KOREA` (SC 제일은행)
    - `BANK_CITI_BANK_KOREA` (씨티은행)
    - `BANK_DAEGU_BANK` (대구은행)
    - `BANK_BUSAN_BANK` (부산은행)
    - `BANK_GWANGJU_BANK` (광주은행)
    - `BANK_JEONBUK_BANK` (전북은행)
    - `BANK_KYONGNAM_BANK` (경남은행)
    - `BANK_HANA_BANK` (하나은행)
    - `BANK_SHINHAN_BANK` (신한은행)
    - `BANK_EPOST` (우체국)
    - `BANK_K_BANK` (케이뱅크)

    </details>

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "transfer" END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "mobile" START -->

- mobile?: object

  **휴대전화 결제 설정**

  `payMethod`가 `MOBILE`일 때 사용합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name !== 'kpn' START -->

  **통신사 코드**

  - `SKT` (SK텔레콤)
  - `KT` (KT)
  - `LGU` (LG U+)
  - `HELLO` (LG 헬로모바일)
  - `KCT` (티플러스)
  - `SK7` (SK 세븐모바일)

  <!-- CONDITIONAL CONTENT pgName=(name) => name !== 'kpn' END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis'].includes(name) START -->

  - carrier?: string

    **휴대폰 소액결제 통신사 바로 호출을 위한 통신사 구분 값**

    구매자가 통신사를 선택하지 않고 지정한 통신사가 자동 선택되도록 합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 `SKT`, `KT`, `LGU`, `SK7`을 지원합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'kcp'].includes(name) START -->

  - availableCarriers?: string\[]

    **통신사 일부 노출**

    결제창에 표시할 통신사의 코드를 배열로 입력합니다. 위 통신사 코드 목록을 참고해 주세요.

    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'inicis' START -->

    <div class="hint" data-style="warning">

    KG이니시스의 경우 모바일 환경에서만 `availableCarriers` 옵션을 사용 가능합니다.

    </div>

    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'inicis' END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'kcp'].includes(name) END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "mobile" END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "giftCertificate" START -->

- giftCertificate?: object

  **상품권 결제 설정**

  `payMethod`가 `GIFT_CERTIFICATE`일 때 사용합니다.

  - giftCertificateType?: string
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'inicis'].includes(name) START -->

    토스페이먼츠, KG이니시스에서 지원하는 상품권은 아래와 같습니다. 토스페이먼츠에서는 필수이며, KG이니시스에서는 모바일 환경에서 필수입니다.

    - `BOOKNLIFE` (도서문화상품권)
    - `SMART_MUNSANG` (스마트문상, (구)게임문화상품권)
    - `CULTURELAND` (컬쳐랜드 문화상품권)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'inicis'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    나이스페이먼츠에서는 필수이며, 컬쳐랜드 문화상품권(`CULTURELAND`)만 지원합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    NHN KCP에서 지원하는 상품권은 아래와 같습니다.

    - `CULTURELAND` (컬쳐랜드 문화상품권)
    - `BOOKNLIFE` (도서문화상품권)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) START -->

    갤럭시아머니트리에서 지원하는 상품권은 아래와 같습니다.

    - `CULTURELAND` (컬쳐랜드 문화상품권)
    - `SMART_MUNSANG` (스마트문상, (구)게임문화상품권)
    - `BOOKNLIFE` (도서문화상품권)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) START -->

    페이레터에서는 상품권 결제 시 필수이며, 지원하는 상품권은 아래와 같습니다.

    - `BOOKNLIFE` (도서문화상품권)
    - `SMART_MUNSANG` (스마트문상, (구)게임문화상품권)
    - `CULTURELAND` (컬쳐랜드 문화상품권)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "giftCertificate" END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "easyPay" START -->

- easyPay?: object

  **간편결제 설정**

  `payMethod`가 `EASY_PAY`일 때 사용합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kakao', 'naver', 'tosspay'].includes(name) START -->

  - easyPayProvider?: string

    **간편결제 UI 직접 호출**

    PG 제휴 간편결제의 UI를 직접 호출하기 위해, 간편결제 서비스를 지정합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에서 지원하는 간편결제는 아래와 같습니다.

    - `PAYCO` (페이코)
    - `SAMSUNGPAY` (삼성페이)
    - `APPLEPAY` (애플페이)
    - `SSGPAY` (SSG페이)
    - `KAKAOPAY` (카카오페이)
    - `NAVERPAY` (네이버페이)
    - `LPAY` (L페이)
    - `TOSSPAY` (토스페이)
    - `PAYPAL` (페이팔)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    나이스페이먼츠에서 지원하는 간편결제는 아래와 같습니다.

    - `PAYCO` (페이코)
    - `SKPAY` (11페이)
    - `SAMSUNGPAY` (삼성페이)
    - `SSGPAY` (SSG페이)
    - `APPLEPAY` (애플페이)
    - `KAKAOPAY` (카카오페이)
    - `NAVERPAY` (네이버페이)
    - `LPAY` (L페이)
    - `TOSSPAY` (토스페이)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서 지원하는 간편결제는 아래와 같습니다. 네이버페이는 카드 결제만 가능하며, 네이버페이 포인트 및 머니 결제는 결제수단을 `CARD`로 설정해 주세요.

    - `PAYCO` (페이코)
    - `KAKAOPAY` (카카오페이)
    - `NAVERPAY` (네이버페이)
    - `SKPAY` (11페이)
    - `LPAY` (L페이)
    - `PINPAY` (핀페이)
    - `SAMSUNGPAY` (삼성페이)
    - `TOSSPAY` (토스페이)
    - `LINEPAY` (라인페이)
    - `TMONEY` (티머니)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) START -->

    한국결제네트웍스에서 간편결제 수단을 직접 지정하려면 별도 계약이 필요합니다. 지원하는 간편결제는 아래와 같습니다.

    - `KAKAOPAY` (카카오페이)
    - `SAMSUNGPAY` (삼성페이)
    - `TOSSPAY` (토스페이)
    - `PAYCO` (페이코)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

    KG이니시스에서 간편결제 수단을 지정하려면 별도 계약이 필요합니다. 지원하는 간편결제는 아래와 같습니다.

    - `KAKAOPAY` (카카오페이)
    - `NAVERPAY` (네이버페이)
    - `SAMSUNGPAY` (삼성페이)
    - `SSGPAY` (SSG페이)
    - `APPLEPAY` (애플페이)
    - `LPAY` (L페이)
    - `TOSSPAY` (토스페이)
    - `PAYCO` (페이코)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    NHN KCP에서 지원하는 간편결제는 아래와 같습니다.

    - `NAVERPAY` (네이버페이)
    - `PAYCO` (페이코)
    - `KAKAOPAY` (카카오페이)
    - `SAMSUNGPAY` (삼성페이)
    - `APPLEPAY` (애플페이)
    - `LPAY` (L페이)
    - `SSGPAY` (SSG페이)
    - `TOSSPAY` (토스페이)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET에서 지원하는 간편결제는 아래와 같습니다. 카카오페이를 사용하려면 앱 또는 웹 하단에 대표자명, 주소, 전화번호와 같은 상점 정보를 입력해야 합니다.

    - `KAKAOPAY` (카카오페이)
    - `LPAY` (L페이)
    - `NAVERPAY` (네이버페이)
    - `PAYCO` (페이코)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) START -->

    갤럭시아머니트리에서 지원하는 간편결제는 아래와 같습니다.

    - `KAKAOPAY` (카카오페이)
    - `NAVERPAY` (네이버페이)
    - `TOSSPAY` (토스페이)
    - `SAMSUNGPAY` (삼성페이)
    - `APPLEPAY` (애플페이)
    - `PAYCO` (페이코)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC 국내 결제에서는 간편결제 시 필수이며, 지정한 간편결제사의 결제창을 엽니다. 지원하는 간편결제는 아래와 같습니다.

    - `KAKAOPAY` (카카오페이)
    - `NAVERPAY` (네이버페이)
    - `TOSSPAY` (토스페이)
    - `SAMSUNGPAY` (삼성페이)
    - `APPLEPAY` (애플페이)
    - `PAYCO` (페이코)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) START -->

    페이레터에서는 간편결제 시 필수이며, 지정한 간편결제사의 결제창을 엽니다. 지원하는 간편결제는 아래와 같습니다.

    - `KAKAOPAY` (카카오페이)
    - `NAVERPAY` (네이버페이)
    - `TOSSPAY` (토스페이)
    - `PAYCO` (페이코)
    - `SAMSUNGPAY` (삼성페이)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) START -->

    헥토파이낸셜 해외결제에서 지원하는 간편결제는 아래와 같습니다.

    - `AUPAY` (auPAY)
    - `PAYPAY` (PayPay)
    - `RAKUTENPAY` (라쿠텐페이)
    - `MERPAY` (Merpay)
    - `APPLEPAY` (애플페이)
    - `GOOGLE_PAY` (구글페이)

    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kakao', 'naver', 'tosspay'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis', 'ksnet'].includes(name) START -->

  - useFreeInterestFromMall?: boolean

    **상점분담 무이자 활성화 여부**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    나이스페이먼츠에서 카카오페이, 네이버페이, 애플페이, L페이를 사용할 때는 상점 분담 무이자를 사용할 수 없습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis', 'ksnet'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis'].includes(name) START -->

  - useCardPoint?: boolean

    **카드사 포인트 사용 여부**

    토스페이먼츠 브랜드페이에서 사용합니다.
    `true`로 설정하면 카드사 포인트 사용이 켜진 상태로 UI가 표시됩니다.
    이외의 경우 구매자가 카드사 포인트 사용 여부를 선택할 수 있습니다.
    토스페이먼츠와의 추가 게약이 필요합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis', 'naver', 'tosspay'].includes(name) START -->

  - availableCards?: string\[]

    **일부 카드사만 노출 설정**

    일부 카드사만을 선택 가능하게 하고 싶은 경우 사용하는 옵션입니다.

    입력할 수 있는 카드사 코드는 `card.cardCompany`와 같습니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 카드사 1곳만 입력할 수 있습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis', 'naver', 'tosspay'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'naverpay'].includes(name) START -->

  - installment?: object

    **할부 설정**

    신용카드 결제 시 할부 관련 설정을 제어합니다.

    **사용 예시**

    **3개월 고정 할부**

    ```typescript
    installment: {
      monthOption: {
        fixedMonth: 3
      }
    }
    ```

    **2\~6개월 할부 선택**

    ```typescript
    installment: {
      monthOption: {
        availableMonthList: [2, 3, 4, 5, 6]
      }
    }
    ```

    **무이자 할부 설정 (삼성카드 2,3개월)**

    ```typescript
    installment: {
      freeInstallmentPlans: [{
        cardCompany: 'SAMSUNG_CARD',
        months: [2, 3]
      }]
    }
    ```

    **주의사항**

    - 일반적으로 5만원 이상부터 할부가 가능합니다
    - 1개월 할부는 일시불과 동일하게 처리됩니다
    - 카드 다이렉트 호출 시 고정 할부만 가능한 PG사가 있습니다
    - 무이자 할부는 가맹점이 수수료를 부담하는 방식입니다

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'smartro'].includes(name) START -->

    토스페이먼츠, 스마트로에서 신용카드 할부를 이용하려면 별도 계약이 필요합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'smartro'].includes(name) END -->

    <!-- CONDITIONAL CONTENT pgName=(name) => !['ksnet', 'kakao'].includes(name) START -->

    - freeInstallmentPlans?: object\[]

      **무이자 할부 설정**

      상점 부담 무이자 할부를 이용하려면 PG사와 사전 협의가 필요합니다.
      요청에 상점 부담 무이자 필드를 직접 설정해야 하는지 PG사에 확인해 주세요.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

      토스페이먼츠에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

      나이스페이먼츠에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

      KG이니시스에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

      NHN KCP에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

      KSNET에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) START -->

      웰컴페이먼츠에서 무이자 할부를 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro', 'kpn', 'inicis'].includes(name) START -->

      스마트로, 한국결제네트웍스, KG이니시스에서 상점 부담 무이자 할부를 이용하려면 별도 계약이 필요합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro', 'kpn', 'inicis'].includes(name) END -->

      - cardCompany: string

        **무이자 할부를 제공하는 카드사**
      - months: number\[]

        **무이자 할부를 제공하는 개월 수**

    <!-- CONDITIONAL CONTENT pgName=(name) => !['ksnet', 'kakao'].includes(name) END -->

    - monthOption?: object

      **할부 개월 수 설정**

      `fixedMonth`와 `availableMonthList` 중 하나만 입력합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

      토스페이먼츠는 `fixedMonth`와 `availableMonthList`를 지원합니다. 일시불(`0`)과 2개월부터 12개월까지의 할부를 설정할 수 있습니다. `availableMonthList`를 사용하면 배열의 최댓값이 고객이 선택할 수 있는 최대 할부 개월 수가 됩니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

      나이스페이먼츠에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

      KG이니시스에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

      NHN KCP에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

      스마트로에서 고정 할부만 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

      KSNET에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) START -->

      웰컴페이먼츠에서 고정 할부 및 할부 선택을 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) START -->

      KPN에서 고정 할부만 지원합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss_brandpay'].includes(name) START -->

      토스 브랜드페이에서 고정 할부만 지원합니다. `availableMonthList`에 2개 이상의 값이 있으면 오류가 발생합니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['toss_brandpay'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

      KSNET 간편결제에서는 네이버페이, 카카오페이, L페이만 할부 개월 수를 설정할 수 있습니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->

      - fixedMonth: number

        **구매자가 선택할 수 없도록 고정된 할부 개월수**

        구매자가 할부 개월 수를 선택할 수 있도록 하려면 `availableMonthList`를 사용해주세요.

        일시불은 `0`으로 설정합니다.
        <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

        토스페이먼츠에서는 현대카드는 1만원, 그 외 카드는 5만원 이상 결제에만 적용됩니다.

        <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
        <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) START -->

        카카오페이에서는 결제 금액이 5만원 미만이어도 이 값이 있으면 체크카드로 결제할 수 없습니다.

        <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) END -->

      <!-- CONDITIONAL CONTENT pgName=(name) => name !== 'kakao' START -->

      - availableMonthList: number\[]

        **구매자가 선택할 수 있는 할부 개월수 리스트**

        구매자가 할부 개월 수를 선택할 수 없도록 하려면 `fixedMonth`를 사용해주세요.

        목록에 `0`을 포함하면 일시불도 선택할 수 있습니다. 예를 들어 `[0, 2, 3, 4, 5, 6]`이면 일시불과 2\~6개월 할부를 선택할 수 있습니다.

      <!-- CONDITIONAL CONTENT pgName=(name) => name !== 'kakao' END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'naverpay'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'tosspay'].includes(name) START -->

  - cashReceiptType?: string

    **현금영수증 유형**

    나이스페이먼츠, 토스페이먼츠 브랜드페이에서 사용합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    나이스페이먼츠에서는 네이버페이 포인트·머니, SSGPAY 계좌이체 UI를 직접 호출할 때 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss_brandpay'].includes(name) START -->

    토스페이먼츠 브랜드페이에서 사용됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss_brandpay'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 `customerIdentifier`와 함께 입력해야 하며, 소득공제용(`PERSONAL`)과 지출증빙용(`CORPORATE`)을 지원합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'tosspay'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis', 'tosspay'].includes(name) START -->

  - customerIdentifier?: string

    **현금영수증 구매자 번호**

    카드일련번호, 주민등록번호, 사업자등록번호, 휴대전화번호 중 하나입니다.

    `cashReceiptType`이 있고 `ANONYMOUS`가 아닐 때 필수입니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 카드번호, 사업자번호, 휴대폰번호 중 하나를 하이픈 없이 숫자만 입력합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis', 'tosspay'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis'].includes(name) START -->

  - availablePayMethods?: string\[]

    **표시할 간편결제 수단 목록**

    나이스페이먼츠, NHN KCP, KSNET에서 일부 간편결제의 UI를 직접 호출할 때 사용합니다.

    PG 제휴를 통해 간편결제를 이용할 때에는 복합결제가 불가능한 경우가 많습니다. 즉, 전액 카드 결제나 전액 포인트 결제 등만 가능합니다.
    보통 UI 안에서 결제 수단을 선택하게 되나, 일부 PG에서는 UI를 호출할 때 수단 중 하나를 지정할 수 있는 기능을 제공하기도 합니다.
    이때 `availablePayMethods`가 사용됩니다.

    단, 나이스페이먼츠를 통해 네이버페이 UI를 직접 호출할 때에는 **필수**임에 유의합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    나이스페이먼츠에서는 네이버페이, 토스페이 SSGPAY UI를 직접 호출할 때에 사용합니다.

    네이버페이 UI를 직접 호출할 때에는 필수입니다.

    - `CARD`: 네이버페이 카드 결제 UI를 엽니다.
    - `CHARGE` 또는 `MONEY`: 네이버페이 포인트·머니 결제 UI를 엽니다.

    토스페이 UI를 직접 호출할 때에는 선택입니다. 기본값은 둘 모두 지정한 것과 같습니다.

    - `CARD`: 토스페이 카드 결제 UI를 엽니다.
    - `CHARGE` 또는 `MONEY`: 토스페이 포인트 결제 UI를 엽니다.
    - 둘 모두 지정: 카드 또는 포인트 결제 중 하나를 선택하는 UI를 엽니다.

    SSGPAY UI를 직접 호출할 때에는 계좌 결제를 표시하는 `TRANSFER`만 유효하며, 카드 또는 머니 결제는 `availablePayMethods`를 생략해야 합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    NHN KCP에서는 네이버페이 UI를 직접 호출할 때에 사용합니다. 기본값은 둘 모두 지정한 것과 같습니다.

    - `CARD`: 네이버페이 카드 결제 UI를 엽니다.
    - `CHARGE` 또는 `MONEY`: 네이버페이 포인트·머니 결제 UI를 엽니다.
    - 둘 모두 지정: 카드 또는 포인트·머니 결제 중 하나를 선택하는 UI를 엽니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET에서는 카카오페이 UI를 직접 호출할 때에 사용합니다. 기본값은 둘 모두 지정한 것과 같습니다.

    - `CARD`: 카카오페이 카드 결제 UI를 엽니다.
    - `CHARGE` 또는 `MONEY`: 카카오페이 포인트 결제 UI를 엽니다.
    - 둘 모두 지정: 카드 또는 포인트 결제 중 하나를 선택하는 UI를 엽니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 네이버페이 결제 시 사용합니다.

    - `CARD`: 네이버페이 카드
    - `CHARGE`: 네이버페이 포인트·머니

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => !['kpn', 'inicis'].includes(name) END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "easyPay" END -->

- taxFreeAmount?: number

  **면세 금액**

  결제 금액 중 면세 금액에 해당하는 금액입니다. 결제 금액과 같이 통화의 최소 단위를 기준으로 입력합니다.

  미입력 시 0으로 취급됩니다.
  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

  토스페이먼츠에서 면세 및 복합과세를 이용하려면 별도 계약이 필요합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

  나이스페이먼츠와 지정금액 또는 복합과세 방식으로 계약한 경우 면세 처리를 위해 반드시 입력해야 합니다. 입력하지 않으면 결제 금액이 모두 과세 처리됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

  KSNET과 복합과세로 계약한 경우 면세 처리를 위해 반드시 입력해야 합니다. 입력하지 않으면 결제 금액이 모두 과세 처리됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

  NHN KCP에서 면세 금액을 직접 지정하려면 별도 계약이 필요합니다. 계약하지 않고 값을 지정하면 요청과 다른 금액으로 결제될 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) START -->

  한국결제네트웍스에서 면세 금액을 직접 지정하려면 별도 계약이 필요합니다. 계약하지 않고 값을 지정하면 요청과 다른 금액으로 결제될 수 있습니다. 면세 금액을 지정하면 MID에 설정된 면세 및 과세 여부보다 지정한 금액을 우선합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

  KG이니시스에서 면세 금액을 직접 지정하려면 별도 계약이 필요합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->

- vatAmount?: number

  **부가세 금액**

  결제 금액과 같이 통화의 최소 단위를 기준으로 입력합니다.

  미입력 시 과세 금액의 1/11로 자동 계산됩니다.
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

  NHN KCP에서 부가세 금액을 직접 지정하려면 별도 계약이 필요합니다. 계약하지 않고 값을 지정하면 요청과 다른 금액으로 결제될 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

  KG이니시스에서 부가세 금액을 직접 지정하려면 별도 계약이 필요합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->

- customer?: object

  **구매자 정보**

  <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) START -->

  엑심베이에서는 구매자 이름과 이메일 주소가 필수입니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => ['paymentwall'].includes(name) START -->

  페이먼트월에서는 구매자 ID와 이메일 주소가 필수입니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['paymentwall'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) START -->

  헥토파이낸셜 해외결제에서는 구매자 ID가 필수입니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => ['naver'].includes(name) START -->

  네이버페이 계약 당시 고위험 업종으로 별도 안내를 받은 경우 구매자 이름, 출생년도, 출생월, 출생일이 필수입니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['naver'].includes(name) END -->

  - customerId?: string

    **구매자 ID**

    고객사에서 구매자를 식별하기 위해 정한 고유한 ID입니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠 빌링키 발급에서 사용합니다. 값이 없으면 포트원에서 자동으로 생성합니다.

    로마자 대소문자, 숫자, 특수문자 -, \_, =, ., @를 하나 이상 포함한 2\~50자 문자열이어야 합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서는 20자 이내여야 합니다.

    스마트로 간편결제에서 필수입니다. PINPAY 결제의 경우 고객별로 고유한 값이 필요합니다.

    스마트로 빌링키 발급에서 필수입니다. 로마자, 숫자 사용 가능하며, 특수문자는 사용 불가능합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) START -->

    KG이니시스 SBPS 일본결제에서 필수입니다. 이 경우 30자 이내여야 합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) START -->

    모빌리언스 상품권 결제에서 필수입니다. 20자 이내여야 합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

    Triple-A에 전달됩니다. 값이 없으면 포트원에서 자동으로 생성합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) START -->

    갤럭시아머니트리에서는 필수입니다. 최대 50바이트(한글은 글자당 2바이트)입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) START -->

    헥토파이낸셜 해외결제에서는 필수입니다. UTF-8 기준 최대 50바이트입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) START -->

    페이레터에서는 필수입니다. 최대 50자이며, 도서문화상품권 결제에서는 최대 30자입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['paymentwall'].includes(name) START -->

    페이먼트월에서는 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['paymentwall'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['tosspay'].includes(name) START -->

    토스페이 빌링키 발급에서는 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['tosspay'].includes(name) END -->

  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에 전달됩니다. 최대 100자입니다. 값이 있으면 구매자 대상 이메일에 포함됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    NICE페이먼츠에 전달됩니다. 최대 30바이트입니다. 알리페이 결제의 경우 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) START -->

    KG이니시스, 웰컴페이먼츠에서는 `fullName` 또는 `firstName`과 `lastName`이 필수입니다. 최대 30바이트입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    NHN KCP에 전달됩니다. 최대 30자입니다. 모바일에서 카드사 UI를 직접 호출할 경우 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서는 최대 30자입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET에서는 필수입니다. 최대 50바이트입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) START -->

    한국결제네트웍스에 전달됩니다. `fullName` 또는 `firstName`과 `lastName`이 필수입니다. 최대 100자입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kpn'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['hyphen'].includes(name) START -->

    하이픈에서는 필수입니다. `fullName`이 없으면 `{lastName} {firstName}`을 사용합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['hyphen'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) START -->

    모빌리언스에서는 필수입니다. 최대 40자

    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

    Triple-A에 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) START -->

    KG이니시스 일본결제에서는 `fullName` 또는 `firstName`과 `lastName`이 필수입니다. `fullName`이 없으면 `{lastName}{firstName}`을 사용합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에는 20바이트까지만 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) START -->

    페이레터에서는 최대 20자입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['payletter'].includes(name) END -->

  - firstName?: string

    **구매자 성이 아닌 이름**

    `fullName` 없이 `firstName`을 입력하는 경우 `lastName`도 함께 입력해야 합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['paypal'].includes(name) START -->

    페이팔에서 구매자 페이팔 계정 소유자의 이름을 지정합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['paypal'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome', 'kpn', 'inicis_jp'].includes(name) START -->

    `fullName`을 입력하지 않는 경우 `firstName`과 `lastName`이 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome', 'kpn', 'inicis_jp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) START -->

    헥토파이낸셜 해외결제에서는 구매자 이메일 주소를 입력하는 경우 필수입니다. UTF-8 기준 최대 32바이트입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) END -->

  - lastName?: string

    **구매자 성**

    `fullName` 없이 `lastName`을 입력하는 경우 `firstName`도 함께 입력해야 합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['paypal'].includes(name) START -->

    페이팔에서 구매자 페이팔 계정 소유자의 성을 지정합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['paypal'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome', 'kpn', 'inicis_jp'].includes(name) START -->

    `fullName`을 입력하지 않는 경우 `firstName`과 `lastName`이 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome', 'kpn', 'inicis_jp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) START -->

    헥토파이낸셜 해외결제에서는 구매자 이메일 주소를 입력하는 경우 필수입니다. UTF-8 기준 최대 32바이트입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) END -->

  - phoneNumber?: string

    **구매자 휴대전화 번호**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에 전달됩니다. 퀵계좌이체, 가상계좌에서 기본값으로 사용되고, UI에서 변경 가능합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    NICE페이먼츠에 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) START -->

    KG이니시스, 웰컴페이먼츠에서는 PC 결제, PC 빌링키 발급, 빌링키 발급 및 결제에서 필수입니다. 모바일 결제와 모바일 빌링키 발급에서는 선택입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    NHN KCP에 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에서는 결제창 호출 시 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) START -->

    모빌리언스 계좌이체 뱅크페이 다이렉트 호출결제에서 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

    Triple-A에 전달됩니다. `+6591234567`과 같이 `+(국가코드)`로 시작하는 [E.164](https://www.itu.int/rec/T-REC-E.164/) 형식의 전화번호를 입력합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) START -->

    갤럭시아머니트리 계좌이체 결제에서는 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 하이픈(`-`) 없이 11자 이내로 입력해야 합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET 모바일 결제에서 BC카드, 수협카드, 전북카드, 광주카드, 카카오뱅크카드를 다이렉트 호출하는 경우 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) START -->

    엑심베이 일본 편의점 결제에서는 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) END -->

  - email?: string

    **구매자 이메일 주소**

    올바른 형식의 이메일 주소여야 합니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

    토스페이먼츠에서는 기본값으로 사용되고 UI에서 변경 가능합니다. 최대 100자입니다.

    이메일 주소가 있는 경우 결제 상태가 바뀌면 해당 주소로 이메일이 발송됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    NICE페이먼츠에 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) START -->

    KG이니시스, 웰컴페이먼츠에서는 PC 결제, PC 빌링키 발급, 빌링키 발급 및 결제에서 필수입니다. 모바일 결제와 모바일 빌링키 발급에서는 선택입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

    KG이니시스에서는 특수문자 `@`, `.`만 사용할 수 있습니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) START -->

    NHN KCP에 전달됩니다. PC에서 카드사 UI를 직접 호출할 경우 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) START -->

    스마트로에 전달됩니다. 최대 60자입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['smartro'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) START -->

    모빌리언스 계좌이체 뱅크페이 다이렉트 호출결제에서 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['mobilians'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

    Triple-A에 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) START -->

    엑심베이에서는 필수입니다. 결제 완료 메일이 발송됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) START -->

    헥토파이낸셜 해외결제에서는 UTF-8 기준 최대 60바이트입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 50자 이내로 입력해야 합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['paymentwall'].includes(name) START -->

    페이먼트월에서는 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['paymentwall'].includes(name) END -->

  - address?: object

    **구매자 주소**

    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

    Triple-A에 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에는 200바이트까지만 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

    - country?: string

      **국가**

      [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) 코드입니다.
    - addressLine1: string

      **주소 첫째 줄**
    - addressLine2: string

      **주소 둘째 줄**
    - city?: string

      **도시**
    - province?: string

      **주, 도, 시**

  - zipcode?: string

    **구매자 우편번호**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 에스크로 결제의 수취인 우편번호로만 전달됩니다. 숫자만 사용해 6자 이내로 입력해야 합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

  - gender?: string

    **구매자 성별**

    정보성 필드입니다.

  - birthYear?: string

    **구매자 출생년도**

    `"1990"`과 같은 형식입니다.

    KG이니시스 통합인증에서 `flgFixedUser`가 `Y`인 경우 필수입니다.

  - birthMonth?: string

    **구매자 출생월**

    `"12"`, `"07"`과 같은 형식입니다.

    KG이니시스 통합인증에서 `flgFixedUser`가 `Y`인 경우 필수입니다.

  - birthDay?: string

    **구매자 출생일**

    `"25"`, `"08"`과 같은 형식입니다.

    KG이니시스 통합인증에서 `flgFixedUser`가 `Y`인 경우 필수입니다.

- customData?: object

  **결제 정보에 포함할 고객사 커스텀 JSON 데이터**

  서버에서 결제 건을 조회할 때 확인할 수 있습니다. 예를 들어 상품 정보를 담아 두면 서버가 인식한 상품 정보와 일치하는지 확인할 수 있습니다.

- bypass?: object

  **PG사 결제창 호출 시 PG사로 그대로 bypass할 값들의 모음**

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "toss" START -->

  - tosspayments?: object

    **토스페이먼츠 bypass 파라미터**

    예시:

    ```json
    {
      "tosspayments": {
        "discountCode": "즉시 할인 코드(카드사 고유 번호)",
        "useInternationalCardOnly": true,
        "paypal": {
          "shipping": {
            "fullName": "John Smith",
            "address": {
              "country": "US",
              "line1": "706 E Alisal St",
              "area1": "CA",
              "area2": "Salinas",
              "postalCode": "93905"
            }
          },
          "setTransactionContext": {
            "sender_account_id": "10000600",
            "sender_email": "john@example.com",
            "sender_country_code": "US"
          }
        }
      }
    }
    ```

    - discountCode?: string

      **즉시 할인 코드**

      토스페이먼츠와 고객사 간의 계약에 따라 결제수단에 프로모션을 적용할 때, 토스페이먼츠로부터 제공받은 코드(카드사 고유 번호)를 입력합니다.
    - useInternationalCardOnly?: boolean

      **해외 카드 전용 결제 여부**

      `true`로 설정하면 해외 카드로만 결제할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "toss" END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "nice" START -->

  - nice_v2?: object

    (신)나이스페이먼츠 bypass 파라미터

    - LogoImage?: string

      **결제창 로고 이미지 URL**

    - NPDisableScroll?: string

      **PC환경 결제창 스크롤 미사용 여부**

      기본값은 `N`입니다.
      - `Y`: 미사용
      - `N`: 사용

    - SkinType?: string

      **결제창 스킨 색상**

      `red`, `green`, `purple`, `gray`, `dark` 중 하나를 입력해주세요.

    - UserCI?: string

      **문화상품권 결제 시 구매자 CI 정보**

      아이디/비밀번호 외 추가로 CI 인증이 필요한 경우 사용합니다. 나이스페이먼츠와 별도 계약이 필요합니다.

    - MallUserID?: string

      **구매자 식별 번호**

      문화 상품권 결제 시 필수 입력입니다.

    - DirectCouponYN?: string

      **신용카드 쿠폰 자동 적용 여부**

      기본값은 `N`입니다.
      - `Y`: 사전 등록된 선 할인 쿠폰을 자동 적용
      - `N`: 쿠폰 미적용

      할부 거래 요청 시 할인 적용 후 승인 금액이 할부 가능 금액(50,000원) 미만이면 인증에 실패합니다. 나이스페이먼츠와 별도 계약이 필요합니다.

    - DirectShowOpt?: string

      **단독 호출 결제 수단**
      - `BANK`: 계좌이체
      - `CELLPHONE`: 휴대폰 소액결제

    - CardShowOpt?: string

      **카드사별 호출 방식**

      `카드 코드:노출 유형` 값의 목록을 `|`로 구분하여 입력해주세요.
      - 카드 코드

      - `02` (국민)

      - `04` (삼성)

      - `06` (신한)

      - `07` (현대)

      - `08` (롯데)

      - `12` (NH)

      - `15` (우리)

      - 노출 유형

      - `1` (안심클릭)

      - `2` (간편결제)

      - `3` (앱카드 직접 호출)

      - `08:3|02:3`의 경우 롯데카드와 국민카드 선택시 앱카드를 직접 호출합니다.

    - PaycoClientId?: string

      **페이코에서 고객사에 발급한 Client Id**

      페이코 계정 자동 로그인 기능을 사용하는 경우 입력합니다.

      나이스페이먼츠와 별도 계약이 필요합니다.

    - PaycoAccessToken?: string

      **페이코 접속 토큰**

      페이코 계정 자동 로그인 기능을 사용하는 경우 입력합니다.

      나이스페이먼츠와 별도 계약이 필요합니다.

    - SamsungPayType?: string

      **삼성페이 고객사 유형**

      기본값은 `99`입니다.

      - `01`: 삼성페이 내 쇼핑
      - `99`: 기타

      <div class="hint" data-style="warning">

      나이스정보통신와 별도 계약이 필요합니다.

      </div>

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "nice" END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' START -->

  - smartro_v2?: object

    **스마트로 V2 bypass 파라미터**

    - GoodsCnt?: number

      **결제 상품 품목 개수**
    - SkinColor?: string

      **결제창 색상**

      `RED`, `GREEN`, `BLUE`, `PURPLE` 중 하나를 입력하며, 기본값은 `RED`입니다.
    - OpenType?: string

      **허용 카드 국가 설정**
      - `KR`: 국내 카드만 허용 (기본값)
      - `EN`: 해외 카드만 허용

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kpn' START -->

  - kpn?: object

    **KPN bypass 파라미터**

    - CardSelect?: string\[]

      **카드 결제 특수 결제방식 노출**

      카드 결제 시 특정 카드사에 해당하지 않는 특수 결제방식을 노출합니다.
      - `GLOBAL`: 해외 카드(Visa, Mastercard, JCB)
      - `11PAY`: 11Pay(SK Pay)
      - `LEGACY_AUTH`: 구 인증 결제
      - `KEY_IN`: 키인 결제

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'kpn' END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "kcp" START -->

  - kcp_v2?: object

    **NHN KCP bypass 파라미터**

    - site_logo?: string

      **결제창 로고 URL**

      결제창 좌측 상단에 표시됩니다. 이미지 크기는 가로 150px, 세로 50px 미만이어야 하며, GIF, JPG 파일만 지원합니다.
    - skin_indx?: number

      **결제창 색상**

      PC로 결제창을 호출할 때 결제창 색상을 변경합니다. `1`부터 `12`까지 설정할 수 있습니다.
      - 1: 청색 (#207bba, 기본값)
      - 2: 자주색 (#b52ecb)
      - 3: 갈색 (#9a6d3f)
      - 4: 분홍색 (#e41f7d)
      - 5: 남색 (#284c8c)
      - 6: 청록색 (#319cb9)
      - 7: 황토색 (#a77f1d)
      - 8: 주황색 (#b2b2b2)
      - 9: 초록색 (#3cc871)
      - 10: 다홍색 (#ee3b34)
      - 11: 검은색 (#000000)
      - 12: 은색 (#f4f4f4)
    - kcp_pay_title?: string

      **결제창 상단 문구**

      결제창의 상단에 `NHN KCP - 결제의 중심!` 대신 표시될 문구입니다.
    - shop_user_id?: string

      **리스크 관리를 위한 고객사 회원 ID**

      KCP에서 부정거래를 신속하게 탐지하기 위한 파라미터로, 고객사에서 관리하는 구매자의 회원 ID를 입력합니다. 상품권, 휴대폰 결제 시 필수입니다.
    - site_name?: string

      **결제창에 표기될 상호명**

      카드사 단독 노출(다이렉트 호출) 시 결제창에 표기됩니다.
      - PC에서는 신한, 현대, 삼성, 농협, 하나, 외환, 롯데, 씨티, 우리카드를 단독 노출할 때 필수입니다.
      - 모바일에서는 필수입니다.
    - disp_tax_yn?: string

      **가상계좌 및 계좌이체 현금영수증 노출 여부**

      결제창에서 현금영수증 노출 여부를 설정합니다. 실시간 계좌이체 또는 가상계좌 결제 시 사용할 수 있습니다.
      - `Y`: 노출
      - `N`: 노출하지 않음
      - `R`: 소득공제로 노출
      - `E`: 지출증빙으로 노출
    - deli_term?: string

      **에스크로 결제 예상 배송 소요일**

      에스크로 결제 시 결제 상품의 예상 배송 소요일입니다. 에스크로 결제 시 입력을 권장합니다.
      - 기본값은 `00`입니다.
      - 항상 두 자리 수로 입력합니다. 예상 배송 소요기간이 3일이면 `03`으로 입력합니다.
    - complex_pnt_yn?: string

      **복합 포인트 사용 여부**
      - `Y`: 카드 및 포인트 결제
      - `N`: 포인트로만 결제
    - pt_memcorp_cd?: string

      **베네피아 회원소속사코드**

      베네피아 복지포인트를 사용하는 경우 필수로 입력합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "kcp" END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "ksnet" START -->

  - ksnet?: object

    KSNET bypass 파라미터

    <!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "easyPay" START -->

    - easyPayDirect?: boolean

      **간편결제 직접 호출 여부**
      - `true`로 설정하면 KSNET 결제창을 표시하지 않고 간편결제 화면을 바로 표시합니다.
      - 간편결제 직접 호출 시 `productType` 파라미터는 필수입니다.
      - 카카오페이 직접 호출 시 `storeDetails.ceoFullName`, `storeDetails.address`, `storeDetails.phoneNumber` 값이 필수입니다.

    <!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "easyPay" END -->

    <!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "card" START -->

    - sndQpayType?: string

      **간편결제 표시 구분**

      카드 결제 시 결제창에 간편결제 수단을 표시할지 설정합니다.
      - `0`: 표시하지 않음
      - `1`: 표시

    <!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "card" END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "ksnet" END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "kakao" START -->

  - kakao?: object

    - custom_message?: string

      **결제 화면에 보여줄 사용자 정의 문구**

      <div class="hint" data-style="warning">

      `custom_message`를 사용하기 위해서는 카카오페이와 사전 협의가 필요합니다.

      </div>

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "kakao" END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "naver" START -->

  - naver?: object

    - useCfmYmdt?: string

      **이용 완료일**

      - `YYYYMMDD` 형식으로 입력해주세요.
      - 상품 유형에 따라 필수 값으로 계약된 경우에 입력합니다.

    - productItems?: object\[]

      **상품 정보**

      - categoryType: string

        **결제 상품 유형**

        [공식 매뉴얼](https://developers.pay.naver.com/docs/v2/api#etc-etc_product)을 참조해 주세요.

      - categoryId: string

        **결제 상품 분류**

        [공식 매뉴얼](https://developers.pay.naver.com/docs/v2/api#etc-etc_product)을 참조해 주세요.

      - uid: string

        **결제 상품 식별값**

        고객사 내부적으로 관리하는 상품 고유 ID를 활용하는 것이 일반적이지만, [공식 매뉴얼](https://developers.pay.naver.com/docs/v2/api#etc-etc_product) 참고가 필요합니다.

      - name: string

        **상품명**

      - count: number

        **결제 상품 개수**

      - payReferrer?: string

        **결제 상품 유입경로**

        네이버 플랫폼의 타 서비스와 제휴계약 후 유입분석을 진행하는 경우에만 입력합니다.

        [공식 매뉴얼](https://developers.pay.naver.com/docs/v2/api#etc-etc_product_ref)

      - startDate?: string

        **시작일(YYYYMMDD)**

      - endDate?: string

        **종료일(YYYYMMDD)**

      - sellerId?: string

        **하위 판매자 식별키**

        고객사가 하위 판매자를 식별하기 위한 고유 ID (영문 대소문자 및 숫자 허용)

        - 고객사의 업종이 통신판매중개업에 해당하여 네이버페이 계약 당시 별도의 안내를 받은 대상 고객사만 필수 입력합니다.
        - 비대상 고객사는 입력하지 않습니다.

    - deliveryFee?: number

      **배송비**

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "naver" END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "tosspay" START -->

  - tosspay?: object

    - expiredTime?: string

      **결제 만료 기한**

      - `yyyy-MM-dd HH:mm:ss` 의 형식으로 입력해야 합니다.
      - 입력하지 않을 경우, 기본값인 15분으로 설정됩니다.
      - 최대 60분까지 설정할 수 있습니다.

    - cashReceiptTradeOption?: string

      **현금영수증 발급 대상 타입**

      전달하지 않을 경우, 기본값은 `GENERAL` 입니다.

      - `GENERAL` : 일반
      - `CULTURE` : 문화비
      - `PUBLIC_TP` : 교통비

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "tosspay" END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "eximbay" START -->

  - eximbay?: object

    - payment?: object

      **결제 정보**

      - payment_method?: string

        **단독 노출 결제 수단**

        가능한 값의 목록은 [공식 매뉴얼](https://developer.eximbay.com/eximbay/api_sdk/code-organization.html)을 참조해 주세요.

      - multi_payment_method?: string\[]

        **노출할 결제 수단 목록**

        가능한 값의 목록은 [공식 매뉴얼](https://developer.eximbay.com/eximbay/api_sdk/code-organization.html)을 참조해 주세요.

    - merchant?: object

      **상점 정보**

      - shop?: string

        **상점명**

      - partner_code?: string

        **파트너 코드**

    - tax?: object

      **현금영수증 정보**

      <div class="hint" data-style="warning">

      네이버페이 결제 시 `tax` 하위 모든 파라미터를 입력해야 합니다.

      </div>

      - receipt_status?: string

        **현금영수증 발급 여부**

        - `Y`: 발급
        - `N`: 미발급

        <div class="hint" data-style="warning">

        계좌이체 사용 시 `Y`로 설정해야 합니다.

        </div>

    - surcharge?: object\[]

      **부가금 정보**

      최대 3개까지 입력할 수 있습니다.

      - name?: string

        **항목명**

      - quantity?: number

        **수량**

      - unit_price?: number

        **단가 (음수 가능)**

    - ship_to?: object

      **배송지 정보**

      - city?: string

        **배송지 도시**

      - country?: string

        **배송지 국가**

        [ISO 3166-1 alpha-2](https://www.iso.org/iso-3166-country-codes.html)에 의해 표준화된 2글자 국가 코드입니다.

      - first_name?: string

        **수신인의 성을 제외한 이름**

      - last_name?: string

        **수신인의 성**

      - phone_number?: string

        **수신인 전화번호**

      - postal_code?: string

        **배송지 우편번호**

      - state?: string

        **배송지 주 정보**

        배송지가 미국 혹은 캐나다인 경우에만 입력합니다.

      - street1?: string

        **배송지 상세 주소**

    - bill_to?: object

      **청구지 정보**

      - city?: string

        **청구지 도시**

      - country?: string

        **청구지 국가**

        [ISO 3166-1 alpha-2](https://www.iso.org/iso-3166-country-codes.html)에 의해 표준화된 2글자 국가 코드입니다.

      - first_name?: string

        **청구 카드 명의자의 성을 제외한 이름**

      - last_name?: string

        **청구 카드 명의자의 성**

      - phone_number?: string

        **청구 카드 명의자의 전화번호**

      - postal_code?: string

        **청구지 우편번호**

      - state?: string

        **청구지 주 정보**

        청구지가 미국 혹은 캐나다인 경우에만 입력합니다.

      - street1?: string

        **청구지 상세 주소**

    - settings?: object

      **결제창 설정**

      - call_from_app?: string

        **인앱 웹뷰 여부**

        - `Y`: 인앱 웹뷰
        - `N`: 브라우저

        기본값은 `N`입니다.

      - issuer_country?: string

        해외 결제 가맹점에서 국내 결제를 사용할 경우 `KR` 값을 입력해야 합니다.

      - virtualaccount_expiry_date?: string

        **가상계좌 만료일**

        - `yyyyMMddHH` 형식으로 입력해야 합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === "eximbay" END -->

- redirectUrl?: string

  **리디렉션 방식에서 결제 완료 후 이동할 URL**

  결제사 페이지로 이동하여 진행하는 리디렉션 방식의 경우 필수로 설정해야 합니다. 대부분의 모바일 환경이 리디렉션 방식에 해당됩니다.

- noticeUrls?: string\[]

  **웹훅 수신 URL**

  포트원 관리자 콘솔에 설정한 웹훅 URL 대신 사용할 웹훅 URL을 결제시마다 설정할 수 있습니다.

  설정하면 관리자 콘솔에 설정한 웹훅 URL로는 웹훅이 발송되지 않습니다.

  올바른 HTTP(S) URL이어야 합니다.

- appScheme?: string

  **모바일 결제 후 고객사 앱으로 복귀를 위한 URL scheme**
  - WebView 환경 결제시 필수설정 항목 입니다.
  - ISP/앱카드 앱에서 결제정보인증 후 기존 앱으로 복귀할 때 사용합니다.
  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

  토스페이먼츠에서는 `myappscheme://` 형식으로 입력합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) START -->

  카카오페이에서는 iOS에서만 사용할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) START -->

  갤럭시아머니트리에서는 iOS 앱 결제 시 필수입니다. 앱이 아닌 모바일 웹 결제에서는 입력하지 않습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) END -->

- productType?: string

  **상품 유형**

  휴대폰 소액결제 시 필수입니다. 상점에 설정된 상품 유형과 입력한 상품 유형이 다르면 결제가 실패합니다.
  <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

  KSNET 상점 아이디에 디지털 상품 유형으로 설정된 경우 항상 `PRODUCT_TYPE_DIGITAL`로 입력해야 합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->

- offerPeriod?: oneof object

  **서비스 제공 기간**

  range와 interval 중 하나를 입력해주세요.

  - range: 제공 기간 범위
  - interval: 제공 기간 주기

  예1) 2023년 1월 1일 00시 00분 00초(KST) \~

  ```js
  range: {
   from: '2023-01-01T00:00:00+09:00'
  }
  ```

  예2) \~ 2023년 1월 1일 00시 00분 00초(KST)

  ```js
  range: {
   to: '2023-01-01T00:00:00+09:00'
  }
  ```

  예3) 2023년 1월 1일 00시 00분 00초(KST) \~ 2023년 12월 31일 23시 59분 59초(KST)

  ```js
  range: {
   from: '2023-01-01T00:00:00+09:00',
   to: '2023-12-31T23:59:59+09:00'
  }
  ```

  예4) 30일 주기
  `interval: '30d'`

  예5) 6개월 주기
  `interval: '6m'`

  예6) 1년 주기
  `interval: '1y'`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) START -->

  KG이니시스, 웰컴페이먼츠의 모바일 빌링키 발급, 모바일 빌링키 발급 및 결제에서는 필수입니다. PC에서는 선택입니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis', 'welcome'].includes(name) END -->

  - range?: object

    **서비스 제공 기간 범위**

    - from?: string

      **시작 시점**

    - to?: string

      **종료 시점**

    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' START -->

    <div class="hint" data-style="warning">

    스마트로의 경우 `from`과 `to`를 동시에 입력해야 합니다.

    </div>

    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'smartro' END -->

  - interval?: string

    **서비스 제공 주기**

    아래 형식 중 하나로 입력합니다.
    - `{number}d`: `{number}`일
    - `{number}m`: `{number}`개월
    - `{number}y`: `{number}`년

- products?: object\[]

  **구매 상품 정보**

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'eximbay' START -->

  해외카드 결제를 제외하고 필수 입력입니다. 해외카드의 경우에도 위험 거래 관리가 필요한 경우 요구될 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'eximbay' END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

  KICC 에스크로 결제에서는 상품 정보를 1개 이상 20개 이하로 입력해야 합니다. 각 상품의 단가(`amount`)와 수량(`quantity`)을 곱한 금액의 합계가 `totalAmount`와 같아야 합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) START -->

  토스페이먼츠 페이팔 결제 시 사용합니다. 각 상품의 `amount × quantity` 합계가 `totalAmount`와 일치해야 하며, 일치하지 않으면 오류가 반환되고 결제창이 호출되지 않습니다.

  ```json
  [
    { "id": "1666779119262", "name": "Blue Widget", "code": "WIDGET_BLUE", "amount": 2999, "quantity": 1 },
    { "id": "1666779134572", "name": "Red Hat", "code": "HAT_RED", "amount": 1500, "quantity": 1 }
  ]
  ```

  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss'].includes(name) END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

  Triple-A에서는 입력하면 결제창에 상품 정보가 표시됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->

  - id: string

    **상품 ID**

    상품 정보의 각 항목을 고유하게 식별하는 값입니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에서는 40바이트 이내로 입력해야 합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->
  - name: string

    **상품명**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

    Triple-A에 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

    KICC에는 50바이트까지만 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->
  - code?: string

    **상품 코드**

    상품의 종류를 고유하게 식별하는 값입니다. 상품 정보 내의 여러 항목이 같은 코드를 공유할 수 있습니다.
    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' START -->

    토스페이먼츠의 경우 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'triple_a' START -->

    Triple-A의 경우 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'triple_a' END -->
  - amount: number

    **상품 단위 가격**

    상품의 단위당 가격을 정수로 나타냅니다.

    해외 통화의 경우 통화의 최소 단위(minor unit)를 기준으로 합니다. 예를 들어, USD의 최소 단위는 센트(0.01 USD)이므로, 6 USD의 경우 100배하여 600으로 입력합니다.

    최소 단위는 [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)에 표준화된 것을 기준으로 합니다.
    - KRW: 1배
    - USD: 100배
    - JPY: 1배
    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

    Triple-A에 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->
  - quantity: number

    **상품 수량**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

    Triple-A에 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->
  - tag?: string

    **상품 태그**
  - link?: string

    **상품 판매 URL**
    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'eximbay' START -->

    엑심베이에서 products 파라미터를 사용하는 경우 필수로 입력해야 합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => name === 'eximbay' END -->

- storeDetails?: object

  **상점 정보**

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'ksnet' START -->

  KSNET 카카오페이 UI를 직접 호출할 때 `ceoFullName`, `address`, `phoneNumber`가 필수입니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'ksnet' END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'nice' START -->

  나이스페이먼츠에서는 매출 전표에 표기할 용도로 선택 입력합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'nice' END -->

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'inicis_jp' START -->

  KG이니시스 일본결제에서는 JPPG(gmoPayment) 결제의 상점 정보로 사용되거나, 편의점 결제 시 영수증 표시 정보로 사용됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'inicis_jp' END -->

  - ceoFullName?: string

    **대표자 이름**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET에서 카카오페이 UI를 직접 열 때 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
  - phoneNumber?: string

    **전화번호**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    나이스페이먼츠에 전달됩니다. 매출전표에 판매사업자 전화번호로 기재됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET에서 카카오페이 UI를 직접 열 때 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) START -->

    KG이니시스 일본결제에서 CBT 유형이 JPPG인 경우 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis_jp'].includes(name) END -->
  - address?: string

    **주소**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET에서 카카오페이 UI를 직접 열 때 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
  - zipcode?: string

    우편번호
  - businessName?: string

    **사업자명 (상호)**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    나이스페이먼츠에 전달됩니다. 매출전표에 판매사업자 상호로 기재됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

    KG이니시스 모바일 결제에서 가맹점 이름으로 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) START -->

    웰컴페이먼츠 모바일 결제에서 가맹점 이름으로 전달됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['welcome'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['hyphen'].includes(name) START -->

    하이픈에 상점 이름으로 전달됩니다. 지정하지 않으면 기본값으로 포트원 콘솔의 상점 이름이 사용됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['hyphen'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) START -->

    헥토파이낸셜 해외결제에서 상점 이름으로 전달됩니다. UTF-8 기준 최대 100바이트까지 허용합니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['hecto_global'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET에서 국민카드, 우리카드, 하나카드, 농협카드, 삼성카드, 현대카드, 롯데카드, 신한카드, 씨티카드를 다이렉트 호출하는 경우 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->
  - businessRegistrationNumber?: string

    **사업자 등록 번호**
    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) START -->

    나이스페이먼츠에 전달됩니다. 매출전표에 판매사업자 사업자등록번호로 기재됩니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['nice'].includes(name) END -->
    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) START -->

    KSNET에서 국민카드, 우리카드, 하나카드, 농협카드, 삼성카드, 현대카드, 롯데카드, 신한카드, 씨티카드를 다이렉트 호출하는 경우 필수입니다.

    <!-- CONDITIONAL CONTENT pgName=(name) => ['ksnet'].includes(name) END -->

- isCulturalExpense?: boolean

  **문화비 지출 여부**

  도서, 공연, 박물관 등 문화비 지출 여부
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) START -->

  카카오페이는 문화비를 지원하지 않으며, `isCulturalExpense` 값은 포트원 내부에만 저장됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) END -->

- isEscrow?: boolean

  **에스크로 결제 여부**

  미입력 시 기본값: `false`
  - 에스크로 설정은 PG사와 협의 이후 진행되어야 합니다.
  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'nice', 'kpn', 'inicis'].includes(name) START -->

  토스페이먼츠, 나이스페이먼츠, 한국결제네트웍스, KG이니시스에서 에스크로를 사용하려면 별도 계약이 필요합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['toss', 'nice', 'kpn', 'inicis'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) START -->

  카카오페이는 에스크로 결제를 지원하지 않으며, `isEscrow` 값은 포트원 내부에만 저장됩니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kakao'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) START -->

  갤럭시아머니트리에서는 계좌이체와 가상계좌 결제에서만 에스크로를 사용할 수 있습니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['galaxia'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

  KICC에서는 실시간 계좌이체와 가상계좌 결제에서만 사용할 수 있습니다. `true`로 설정하면 구매자 이름(`customer.fullName` 또는 `customer.firstName`과 `customer.lastName`), 구매자 연락처(`customer.phoneNumber`), 구매자 이메일(`customer.email`), 상품 정보(`products`)를 모두 입력해야 합니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->

<!-- CONDITIONAL CONTENT pgName=(name) => ['kcp', 'kpn', 'inicis'].includes(name) START -->

- locale?: string

  **UI 언어**

  KG이니시스, NHN KCP, KICC, 스마트로, KSNET, 웰컴페이먼츠 (PC), 한국결제네트웍스, 엑심베이, Triple-A, 페이먼트월에서 설정 가능하며, PG마다 지원하는 언어 목록은 차이가 있습니다.
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp', 'kpn'].includes(name) START -->

  지원하는 언어는 아래와 같습니다.

  - 한국어: `KO_KR`
  - 영어: `EN_US`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kcp', 'kpn'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) START -->

  KG이니시스에서 지원하는 언어는 아래와 같습니다. 중국어(간체)는 PC 결제에서만 지원합니다.

  - 한국어: `KO_KR`
  - 영어: `EN_US`
  - 중국어(간체): `ZH_CN`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['inicis'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) START -->

  KICC 국내 결제에서 지원하는 언어는 아래와 같습니다. 지원하지 않는 값을 입력하면 기본 언어로 결제창이 열립니다. 카드사, 간편결제사 또는 통신사의 결제창을 바로 호출하면 적용되지 않습니다.

  - 한국어: `KO_KR`
  - 영어: `EN_US`
  - 일본어: `JA_JP`
  - 중국어(중국 본토): `ZH_CN`
  - 중국어(대만): `ZH_TW`

  KICC 해외 결제에서 지원하는 언어는 아래와 같습니다. 기본값은 `ZH_CN`입니다.

  - 중국어(중국 본토): `ZH_CN`
  - 한국어: `KO_KR`
  - 영어: `EN_US`
  - 중국어(대만): `ZH_TW`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['kicc'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) START -->

  엑심베이에서 지원하는 언어는 아래와 같습니다.

  - 한국어: `KO_KR`
  - 영어: `EN_US`
  - 일본어: `JA_JP`
  - 중국어(중국 본토): `ZH_CN`
  - 중국어(대만): `ZH_TW`
  - 태국어: `TH_TH`
  - 베트남어: `VI_VN`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['eximbay'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['paymentwall'].includes(name) START -->

  페이먼트월에서 지원하는 언어는 아래와 같습니다.

  - 한국어: `KO_KR`
  - 영어: `EN_US`
  - 일본어: `JA_JP`
  - 중국어(중국 본토): `ZH_CN`
  - 중국어(대만): `ZH_TW`
  - 태국어: `TH_TH`
  - 러시아어: `RU_RU`
  - 베트남어: `VI_VN`
  - 프랑스어: `FR_FR`
  - 네덜란드어: `NL_NL`
  - 스페인어: `ES_ES`
  - 포르투갈어: `PT_PT`
  - 독일어: `DE_DE`
  - 이탈리아어: `IT_IT`
  - 폴란드어: `PL_PL`
  - 튀르키예어: `TR_TR`
  - 스웨덴어: `SV_SE`
  - 핀란드어: `FI_FI`
  - 우크라이나어: `UK_UA`
  - 그리스어: `EL_GR`
  - 타갈로그어: `TL_PH`
  - 힌디어: `HI_IN`
  - 크로아티아어: `HR_HR`
  - 리투아니아어: `LT_LT`
  - 슬로베니아어: `SL_SI`
  - 세르비아어: `SR_RS`
  - 불가리아어: `BG_BG`
  - 포르투갈어(브라질): `PT_BR`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['paymentwall'].includes(name) END -->
  <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) START -->

  Triple-A에서 지원하는 언어는 아래와 같습니다.

  - 영어: `EN_US`
  - 중국어(중국 본토): `ZH_CN`
  - 일본어: `JA_JP`
  - 러시아어: `RU_RU`
  - 베트남어: `VI_VN`
  - 인도네시아어: `ID_ID`
  - 프랑스어: `FR_FR`
  - 네덜란드어: `NL_NL`
  - 스페인어: `ES_ES`
  - 포르투갈어: `PT_PT`
  - 독일어: `DE_DE`
  - 이탈리아어: `IT_IT`
  - 폴란드어: `PL_PL`
  - 현대 표준 아랍어: `AR_001`

  <!-- CONDITIONAL CONTENT pgName=(name) => ['triple_a'].includes(name) END -->

<!-- CONDITIONAL CONTENT pgName=(name) => ['kcp', 'kpn', 'inicis'].includes(name) END -->

- country?: string

  **국가**

  [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) 코드입니다.
  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' START -->

  토스페이먼츠 페이팔 간편결제(`easyPay.easyPayProvider`가 `PAYPAL`)에서 필수입니다.

  <!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' END -->

- promotionId?: string

  **프로모션 아이디**

  포트원의 프로모션 기능 이용시 지정합니다.

  관리자 콘솔의 \[프로모션] 메뉴에서 확인할 수 있습니다. 프로모션 ID를 지정하고 카드 다이렉트 방식으로 결제창을 호출하면, 프로모션에 설정된 할인 조건과 금액에 따라 할인이 적용됩니다.

- popup?: object

  **팝업 관련 필드**

  UI가 팝업 창으로 열릴 때 적용되는 속성입니다.

  - center?: boolean

    **팝업 정중앙 표시**
    `true`로 설정하면 팝업이 브라우저 화면의 정중앙에 표시됩니다. 결제사 및 환경에 따라 적용되지 않을 수 있습니다.

<!-- SECTION client:request-payment END -->

<!-- SECTION client:handle-payment-error START -->

### 결제 오류 처리

결제 중 오류가 발생하여 결제가 완료되지 않은 경우를 처리합니다.

`SDK`의 반환 값에 `code`가 있는 경우 오류 상태로 `message` 필드에 오류 메시지가 존재합니다.
결제대행사로부터 오류를 전달받은 경우 `code`는 `FAILURE_TYPE_PG`이고, 결제대행사의 오류 코드인 `pgCode`를 기반으로 결제 오류를 처리할 수 있습니다.

<!-- SECTION client:handle-payment-error END -->

<!-- SECTION client:request-server-side-verification START -->

### 서버 측으로 결제 완료 요청

완료된 결제의 `paymentId`를 서버로 전송하여 결제 상태를 반영합니다.

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod !== "virtualAccount"  START -->

<!-- SECTION client:handle-payment-status:paid START -->

### 결제 완료 상태 처리

서버로부터 검증 후 결제가 완료된 경우를 처리합니다.

<!-- SECTION client:handle-payment-status:paid END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod !== "virtualAccount"  END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "virtualAccount"  START -->

<!-- SECTION client:handle-payment-status:virtual-account-issued START -->

### 가상계좌 발급 상태 처리

서버로부터 검증 후 가상계좌가 발급된 경우를 처리합니다.

<!-- SECTION client:handle-payment-status:virtual-account-issued END -->

<!-- CONDITIONAL CONTENT when=({ payMethod }) => payMethod === "virtualAccount"  END -->

<!-- SECTION client:handle-payment-status:failed START -->

### 결제 실패 상태 처리

서버로부터 검증 결과를 획득하여, 결제가 최종적으로 실패한 경우를 처리합니다.

<!-- SECTION client:handle-payment-status:failed END -->

<!-- SECTION client:request-server-side-verification END -->

## 서버 측

<!-- SECTION server:import-portone-sdk START -->

### 포트원 서버 SDK 불러오기

포트원 서버 SDK를 불러옵니다.

<!-- CONDITIONAL CONTENT language=backend/Express START -->

아래 명령어로 서버 SDK를 설치합니다.

![NPM Version](https://img.shields.io/npm/v/%40portone%2Fserver-sdk)

![JSR Version](https://img.shields.io/jsr/v/%40portone/server-sdk)

<div class="tabs-container">

<div class="tabs-content" data-title="npm">

```shell
npm install --save @portone/server-sdk
```

</div>

<div class="tabs-content" data-title="yarn">

```shell
yarn add @portone/server-sdk
```

</div>

<div class="tabs-content" data-title="pnpm">

```shell
pnpm add @portone/server-sdk
```

</div>

<div class="tabs-content" data-title="bun">

```shell
bun add @portone/server-sdk
```

</div>

<div class="tabs-content" data-title="deno">

```shell
deno add jsr:@portone/server-sdk
```

</div>

<div class="tabs-content" data-title="ni">

```shell
ni @portone/server-sdk
```

</div>

</div>

<!-- CONDITIONAL CONTENT language=backend/Express END -->

<!-- CONDITIONAL CONTENT language=backend/FastAPI START -->

아래 명령어로 서버 SDK를 설치합니다.

![PyPI - Version](https://img.shields.io/pypi/v/portone-server-sdk)

<div class="tabs-container">

<div class="tabs-content" data-title="uv">

```shell
uv add portone-server-sdk
```

</div>

<div class="tabs-content" data-title="poetry">

```shell
poetry add portone-server-sdk
```

</div>

<div class="tabs-content" data-title="rye">

```shell
rye add portone-server-sdk
```

</div>

<div class="tabs-content" data-title="pipenv">

```shell
pipenv install portone-server-sdk
```

</div>

<div class="tabs-content" data-title="Conda">

```shell
conda install portone-server-sdk
```

</div>

<div class="tabs-content" data-title="Hatch">

```toml title="pyproject.toml"
[project]
dependencies = [
  "portone-server-sdk~=x.x.x"
]
```

</div>

<div class="tabs-content" data-title="PDM">

```shell
pdm add portone-server-sdk
```

</div>

<div class="tabs-content" data-title="pip requirements">

```shell title="requirements.txt"
portone-server-sdk ~= x.x.x
```

</div>

</div>

<!-- CONDITIONAL CONTENT language=backend/FastAPI END -->

<!-- CONDITIONAL CONTENT language=backend/Flask START -->

아래 명령어로 서버 SDK를 설치합니다.

![PyPI - Version](https://img.shields.io/pypi/v/portone-server-sdk)

<div class="tabs-container">

<div class="tabs-content" data-title="uv">

```shell
uv add portone-server-sdk
```

</div>

<div class="tabs-content" data-title="poetry">

```shell
poetry add portone-server-sdk
```

</div>

<div class="tabs-content" data-title="rye">

```shell
rye add portone-server-sdk
```

</div>

<div class="tabs-content" data-title="pipenv">

```shell
pipenv install portone-server-sdk
```

</div>

<div class="tabs-content" data-title="Conda">

```shell
conda install portone-server-sdk
```

</div>

<div class="tabs-content" data-title="Hatch">

```toml title="pyproject.toml"
[project]
dependencies = [
  "portone-server-sdk~=x.x.x"
]
```

</div>

<div class="tabs-content" data-title="PDM">

```shell
pdm add portone-server-sdk
```

</div>

<div class="tabs-content" data-title="pip requirements">

```shell title="requirements.txt"
portone-server-sdk ~= x.x.x
```

</div>

</div>

<!-- CONDITIONAL CONTENT language=backend/Flask END -->

<!-- CONDITIONAL CONTENT language=backend/Spring_Kotlin START -->

Maven Central을 통해 서버 SDK를 설치합니다.

[![Maven Central Version](https://img.shields.io/maven-central/v/io.portone/server-sdk)](https://central.sonatype.com/artifact/io.portone/server-sdk)

[![javadoc](https://javadoc.io/badge2/io.portone/server-sdk/javadoc.svg)](https://javadoc.io/doc/io.portone/server-sdk)

<div class="tabs-container">

<div class="tabs-content" data-title="Apache Maven">

```xml
<dependency>
  <groupId>io.portone</groupId>
  <artifactId>server-sdk</artifactId>
  <version>x.x.x</version>
</dependency>
```

</div>

<div class="tabs-content" data-title="Gradle (Kotlin)">

```kotlin
implementation("io.portone:server-sdk:x.x.x")
```

</div>

<div class="tabs-content" data-title="Gradle (Groovy)">

```groovy
implementation 'io.portone:server-sdk:x.x.x'
```

</div>

</div>

<!-- CONDITIONAL CONTENT language=backend/Spring_Kotlin END -->

<!-- SECTION server:import-portone-sdk END -->

<!-- SECTION server:portone-api-secret START -->

### 포트원 API Secret 설정

서버 SDK를 사용하기 위해 포트원 V2 API Secret을 설정합니다.
API Secret은 포트원 관리자콘솔의 [결제 연동 > 연동 정보 > 식별코드 ・ API Keys > V2 API](https://admin.portone.io/integration-v2/manage/api-keys?version=v2)에서 발급받으실 수 있습니다.

<!-- SECTION server:portone-api-secret END -->

<!-- SECTION server:complete-payment START -->

### 결제 완료 요청

완료된 결제의 실제 상태를 조회해 시스템에 반영합니다. 브라우저 SDK를 통해 결제하는 경우 모든 결제 과정이 브라우저에서 진행되므로 결제가 조작되는 것을 막기 위해 서버에서 검증이 필요합니다.

<!-- SECTION server:complete-payment END -->

<!-- SECTION server:complete-payment:get-payment START -->

### 결제 정보 조회

브라우저에서 전송한 `paymentId`를 통해 실제 결제 상태를 조회합니다.

<!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' START -->

<div class="hint" data-style="warning">

ISP/페이북을 통한 결제 시 토스페이먼츠가 실제 카드 번호와 다른 카드 번호를 전달하고 있어 결제 내역 단건 조회시 응답되는 `payment_method_detail.card.detail.bin` 정보가 정확하지 않을 수 있습니다.

</div>

<!-- CONDITIONAL CONTENT pgName=(name) => name === 'toss' END -->

<!-- SECTION server:complete-payment:get-payment END -->

<!-- SECTION server:complete-payment:verify-payment START -->

### 결제 정보 일치 검증

포트원에 전달한 `customData`로 조회한 상품 정보와 결제 정보가 일치하는지 검증합니다.

<!-- SECTION server:complete-payment:verify-payment END -->

<!-- SECTION server:webhook START -->

### 웹훅 수신

결제 상태의 변화를 실시간으로 확인해야 한다면 웹훅을 사용할 수 있습니다.

<!-- SECTION server:webhook:raw-body START -->

### HTTP Body 수신 설정

웹훅 내용을 검증하기 위해서는 HTTP Body를 문자열 형태로 수신해야 합니다.

<!-- SECTION server:webhook:raw-body END -->

<!-- SECTION server:webhook:verify START -->

### 웹훅 검증

수신한 웹훅이 위조되지 않았는지 포트원 서버 SDK를 사용하여 검증합니다.

<!-- SECTION server:webhook:verify END -->

<!-- SECTION server:webhook:complete-payment START -->

### 결제 상태 업데이트

검증된 웹훅 결과를 바탕으로 결제 상태를 업데이트합니다.

<!-- SECTION server:webhook:complete-payment END -->

<!-- SECTION server:webhook END -->
