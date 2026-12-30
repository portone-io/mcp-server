---
title: 이지페이(KICC) 해외결제
description: 이지페이(KICC) 해외결제 연동 방법을 안내합니다.
targetVersions:
  - v2
targetPg: kicc
versionVariants:
  v1: /opi/ko/integration/pg/v1/kicc-v2
---

## 채널 설정하기

- [결제대행사 채널 설정하기](https://developers.portone.io/opi/ko/integration/ready/readme#3-결제대행사-채널-설정하기)의 내용을 참고하여 PG 설정을 진행합니다.

## 가능한 결제수단

- **결제창 일반결제**

  KICC 해외결제를 통해 위챗페이, 알리페이 플러스, 라인페이를 이용할 수 있습니다.
  이용하고자 하는 결제사 별 파라미터는 아래를 참고해주세요.

## SDK 결제 요청하기

결제 요청 시에는 `requestPayment` 함수를 호출해야 합니다.
`channelKey` 파라미터에 결제 채널 연동 후 생성된 채널 키값을 지정하여 KICC 채널 사용을 명시해주세요.

KICC 기준으로 작성한 예시 코드는 아래와 같습니다.

<div class="tabs-container">

<div class="tabs-content" data-title="위챗페이">

```javascript
import * as PortOne from "@portone/browser-sdk/v2";
function requestPayment() {
  PortOne.requestPayment({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec", // 고객사 storeId로 변경해주세요.
    channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d", // 콘솔 결제 연동 화면에서 채널 연동 시 생성된 채널 키를 입력해주세요.
    paymentId: `payment${crypto.randomUUID()}`,
    orderName: "PortOne Purchase",
    totalAmount: 100, // 1 USD
    currency: "USD",
    payMethod: "EASY_PAY",
    easyPay: {
      easyPayProvider: "WECHAT",
    },
    locale: "KO_KR",
    customer: {
      fullName: "PortOne",
      email: "test@example.com",
    },
  });
}
```

**주요 파라미터 설명**

- storeId: string

  **상점 아이디**

  포트원 계정에 생성된 상점을 식별하는 고유한 값으로 [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel) 우측 상단에서 확인할 수 있습니다.

- paymentId: string

  **결제 ID**

  고객사에서 결제마다 고유한 ID를 정합니다.

  이미 결제 완료된 `paymentId`로 결제를 요청하는 경우 실패합니다.

  KICC에서는 40자 이하의 영문 대소문자, 숫자, 특수문자 `-`, `_`를 사용할 수 있습니다.

- orderName: string

  **주문명**

  KICC에는 50바이트까지만 전달됩니다. 해외 결제의 위챗페이, 알리페이 플러스에서는 영문만 사용하는 것을 권장합니다.

- channelKey: string

  **채널 키**

  포트원에 등록된 결제 채널 중 하나를 지정합니다.

  [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel)에서 채널 연동 후 채널 키를 확인할 수 있습니다.

  채널 키와 채널 그룹 ID 중 하나를 지정해야 합니다.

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

  KICC 국내 결제는 `KRW`만 지원합니다. 해외 결제는 `KRW`와 `USD`를 지원합니다.

- locale?: Locale

  **UI 언어**

  KG이니시스, NHN KCP, KICC, 스마트로, KSNET, 웰컴페이먼츠 (PC), 한국결제네트웍스, 엑심베이, Triple-A, 페이먼트월에서 설정 가능하며, PG마다 지원하는 언어 목록은 차이가 있습니다.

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

- customer?: object

  **구매자 정보**

  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.

    KICC에는 20바이트까지만 전달됩니다.
  - firstName?: string

    **구매자 성이 아닌 이름**

    `fullName` 없이 `firstName`을 입력하는 경우 `lastName`도 함께 입력해야 합니다.
  - lastName?: string

    **구매자 성**

    `fullName` 없이 `lastName`을 입력하는 경우 `firstName`도 함께 입력해야 합니다.
  - phoneNumber?: string

    **구매자 휴대전화 번호**

    KICC에서는 하이픈(`-`) 없이 11자 이내로 입력해야 합니다.
  - email?: string

    **구매자 이메일 주소**

    올바른 형식의 이메일 주소여야 합니다.

    KICC에서는 50자 이내로 입력해야 합니다.

</div>

<div class="tabs-content" data-title="알리페이 플러스">

```javascript
import * as PortOne from "@portone/browser-sdk/v2";
function requestPayment() {
  PortOne.requestPayment({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec", // 고객사 storeId로 변경해주세요.
    channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d", // 콘솔 결제 연동 화면에서 채널 연동 시 생성된 채널 키를 입력해주세요.
    paymentId: `payment${crypto.randomUUID()}`,
    orderName: "PortOne Purchase",
    orderDescription: "Description for Order",
    totalAmount: 100, // 1 USD
    currency: "USD",
    payMethod: "ALIPAY_PLUS",
    alipayPlus: {
      easyPayProvider: "ALIPAY",
    },
    customer: {
      fullName: "PortOne",
      email: "test@example.com",
    },
  });
}
```

**주요 파라미터 설명**

- storeId: string

  **상점 아이디**

  포트원 계정에 생성된 상점을 식별하는 고유한 값으로 [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel) 우측 상단에서 확인할 수 있습니다.

- paymentId: string

  **결제 ID**

  고객사에서 결제마다 고유한 ID를 정합니다.

  이미 결제 완료된 `paymentId`로 결제를 요청하는 경우 실패합니다.

  KICC에서는 40자 이하의 영문 대소문자, 숫자, 특수문자 `-`, `_`를 사용할 수 있습니다.

- orderName: string

  **주문명**

  KICC에는 50바이트까지만 전달됩니다. 해외 결제의 위챗페이, 알리페이 플러스에서는 영문만 사용하는 것을 권장합니다.

- orderDescription: string

  **주문 상세 정보**

  주문 상세 정보로 고객사에서 자유롭게 입력합니다.

  KICC와 알리페이 플러스에서는 영문만 사용하는 것을 권장합니다.

- channelKey: string

  **채널 키**

  포트원에 등록된 결제 채널 중 하나를 지정합니다.

  [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel)에서 채널 연동 후 채널 키를 확인할 수 있습니다.

  채널 키와 채널 그룹 ID 중 하나를 지정해야 합니다.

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

  KICC 국내 결제는 `KRW`만 지원합니다. 해외 결제는 `KRW`와 `USD`를 지원합니다.

- alipayPlus: object

  **알리페이 플러스 결제 설정**

  `payMethod`가 `ALIPAY_PLUS`일 때 사용합니다.

  - easyPayProvider?: string

    **간편결제 UI 직접 호출**

    알리페이 플러스에서 제공하는 간편결제의 UI를 직접 호출하기 위해, 간편결제 서비스를 지정합니다.

    지정하지 않을 경우 이용 가능한 모든 간편결제 수단이 노출되는 통합 결제 페이지로 연결됩니다.

    지원하는 간편결제는 아래와 같습니다.
    - `ALIPAY` (Alipay)
    - `TRUE_MONEY` (TrueMoney)
    - `ALIPAY_HK` (AlipayHK)
    - `TOUCH_N_GO` (Touch 'n Go)
    - `GCASH` (GCash)
    - `DANA` (DANA)
    - `RABBIT_LINE_PAY` (Rabbit LINE Pay)
    - `BPI` (BPI)
    - `BOOST` (Boost)
    - `BILL_EASE` (BillEase)
    - `TINABA` (Tinaba)
    - `MPAY` (MPay)
    - `KREDIVO` (Kredivo)

- customer?: object

  **구매자 정보**

  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.

    KICC에는 20바이트까지만 전달됩니다.

  - firstName?: string

    **구매자 성이 아닌 이름**

    `fullName` 없이 `firstName`을 입력하는 경우 `lastName`도 함께 입력해야 합니다.

  - lastName?: string

    **구매자 성**

    `fullName` 없이 `lastName`을 입력하는 경우 `firstName`도 함께 입력해야 합니다.

  - phoneNumber?: string

    **구매자 휴대전화 번호**

    KICC에서는 하이픈(`-`) 없이 11자 이내로 입력해야 합니다.

  - email?: string

    **구매자 이메일 주소**

    결제 완료 메일이 발송됩니다.

</div>

<div class="tabs-content" data-title="라인페이">

```javascript
import * as PortOne from "@portone/browser-sdk/v2";
function requestPayment() {
  PortOne.requestPayment({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec", // 고객사 storeId로 변경해주세요.
    channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d", // 콘솔 결제 연동 화면에서 채널 연동 시 생성된 채널 키를 입력해주세요.
    paymentId: `payment${crypto.randomUUID()}`,
    orderName: "PortOne Purchase",
    totalAmount: 100, // 1 USD
    currency: "USD",
    payMethod: "EASY_PAY",
    easyPay: {
      easyPayProvider: "LINEPAY",
    },
    customer: {
      fullName: "PortOne",
      email: "test@example.com",
    },
  });
}
```

**주요 파라미터 설명**

- storeId: string

  **상점 아이디**

  포트원 계정에 생성된 상점을 식별하는 고유한 값으로 [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel) 우측 상단에서 확인할 수 있습니다.

- paymentId: string

  **결제 ID**

  고객사에서 결제마다 고유한 ID를 정합니다.

  이미 결제 완료된 `paymentId`로 결제를 요청하는 경우 실패합니다.

  KICC에서는 40자 이하의 영문 대소문자, 숫자, 특수문자 `-`, `_`를 사용할 수 있습니다.

- orderName: string

  **주문명**

  KICC에는 50바이트까지만 전달됩니다. 해외 결제의 위챗페이, 알리페이 플러스에서는 영문만 사용하는 것을 권장합니다.

- channelKey: string

  **채널 키**

  포트원에 등록된 결제 채널 중 하나를 지정합니다.

  [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel)에서 채널 연동 후 채널 키를 확인할 수 있습니다.

  채널 키와 채널 그룹 ID 중 하나를 지정해야 합니다.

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

  KICC 국내 결제는 `KRW`만 지원합니다. 해외 결제는 `KRW`와 `USD`를 지원합니다.

- payMethod: string

  **결제수단**

  간편결제를 의미하는 `EASY_PAY`로 입력해야 합니다.

- easyPay: object

  **간편결제 설정**

  `payMethod`가 `EASY_PAY`일 때 사용합니다.

  - easyPayProvider: string

    **간편결제 수단**

    라인페이를 의미하는 `LINEPAY`로 입력해야 합니다.

- customer?: object

  **구매자 정보**

  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.

    KICC에는 20바이트까지만 전달됩니다.
  - firstName?: string

    **구매자 성이 아닌 이름**

    `fullName` 없이 `firstName`을 입력하는 경우 `lastName`도 함께 입력해야 합니다.
  - lastName?: string

    **구매자 성**

    `fullName` 없이 `lastName`을 입력하는 경우 `firstName`도 함께 입력해야 합니다.
  - phoneNumber?: string

    **구매자 휴대전화 번호**

    KICC에서는 하이픈(`-`) 없이 11자 이내로 입력해야 합니다.
  - email?: string

    **구매자 이메일 주소**

    올바른 형식의 이메일 주소여야 합니다.

    KICC에서는 50자 이내로 입력해야 합니다.

</div>

</div>

## 유의 사항

<div class="tabs-container">

<div class="tabs-content" data-title="위챗페이">

### 결제 승인

위챗페이의 경우 위챗 앱을 이용해 QR코드를 스캔하여 결제를 진행하는 방식으로 결제창이 닫힌 이후에도 구매자가 QR코드를 이미
스캔해둔 상태라면 언제든지 결제 승인이 발생할 수 있습니다.

따라서 PC에서 callback / Mobile에서 redirect 된 이후 결제내역 조회를 통해 확인된 상태값을 100% 신뢰하지 않도록
해야하며 웹훅 연동은 필수로 진행해야합니다.

### 결제 취소

위챗페이의 경우 결제 취소가 비동기로 처리됩니다. 결제 취소 요청에 대한 응답으로 주문 상태를 변경하지 않고
웹훅을 통해 결제 취소 결과를 반영하도록 처리가 필요합니다.

### 도메인 등록

위챗페이는 KICC를 통해 결제창이 오픈될 고객사 결제 페이지 도메인에 대한 등록 요청이 필요합니다.

등록되어있지 않은 도메인에 대해서는 모바일 결제 시도 시 오류 페이지로 연결되므로 유의 바랍니다.

### 테스트 환경 제약

위챗페이 테스트 환경 MID는 PC 결제 테스트만 지원하며 모바일 결제 테스트는 지원하지 않습니다.
모바일 결제 테스트가 필요한 경우 운영 환경 MID로 진행해야 합니다.

</div>

<div class="tabs-content" data-title="알리페이 플러스">

### 결제 승인

알리페이 플러스의 경우 일부 결제수단은 앱으로 QR코드를 스캔하여 결제를 진행하는 방식으로 결제창이 닫힌 이후에도 구매자가 QR코드를 이미
스캔해둔 상태라면 언제든지 결제 승인이 발생할 수 있습니다.

따라서 PC에서 callback / Mobile에서 redirect 된 이후 결제내역 조회를 통해 확인된 상태값을 100% 신뢰하지 않도록
해야하며 웹훅 연동은 필수로 진행해야합니다.

</div>

<div class="tabs-content" data-title="라인페이">

### 결제 승인

라인페이의 경우 라인 앱을 이용해 QR코드를 스캔하여 결제를 진행하는 방식으로 결제창이 닫힌 이후에도 구매자가 QR코드를 이미
스캔해둔 상태라면 언제든지 결제 승인이 발생할 수 있습니다.

따라서 PC에서 callback / Mobile에서 redirect 된 이후 결제내역 조회를 통해 확인된 상태값을 100% 신뢰하지 않도록
해야하며 웹훅 연동은 필수로 진행해야합니다.

</div>

</div>
