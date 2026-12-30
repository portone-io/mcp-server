---
title: 갤럭시아머니트리
description: 갤럭시아머니트리 결제 연동 방법을 안내합니다.
targetVersions:
  - v2
targetPg: galaxia
versionVariants:
  v1: /opi/ko/integration/pg/v1/galaxia
---

## 채널 설정하기

- [결제대행사 채널 설정하기](https://developers.portone.io/opi/ko/integration/ready/readme#3-결제대행사-채널-설정하기)의 내용을 참고하여 PG 설정을 진행합니다.

## 가능한 결제 수단

- **결제창 일반 결제**

  `payMethod` 파라미터를 결제 수단에 따라 아래와 같이 설정해야 합니다.

  - 카드 : `CARD`
  - 계좌이체 : `TRANSFER`
  - 가상계좌 : `VIRTUAL_ACCOUNT`
  - 휴대폰 소액 결제 : `MOBILE`
  - 상품권 : `GIFT_CERTIFICATE`
  - 간편결제 : `EASY_PAY`

- **결제창 빌링키 발급**

  `billingKeyMethod` 파라미터를 결제 수단에 따라 아래와 같이 설정해야 합니다.

  - 카드: `CARD`

- **결제창 빌링키 발급과 동시에 결제**

  `billingKeyAndPayMethod` 파라미터를 결제 수단에 따라 아래와 같이 설정해야 합니다.

  - 휴대폰: `MOBILE`

- **API 빌링키 발급**

  `method` 파라미터를 결제 수단에 따라 아래와 같이 설정해야 합니다.

  - 카드: `card`로 설정하여 카드 관련 파라미터 입력

  자세한 파라미터 구성은 [REST API Docs](https://developers.portone.io/api/rest-v2/billingKey#post%20%2Fbilling-keys)를 참고해주시기 바랍니다.

## SDK 결제 요청하기

결제 요청 시에는 `requestPayment` 함수를 호출해야 합니다.
`channelKey` 파라미터에 결제 채널 연동 후 생성된 채널 키값을 지정하여 갤럭시아머니트리 채널 사용을 명시해주세요.

갤럭시아머니트리 기준으로 작성한 예시 코드는 아래와 같습니다.

<div class="tabs-container">

<div class="tabs-content" data-title="SDK 결제 요청">

```javascript
import * as PortOne from "@portone/browser-sdk/v2";
function requestPayment() {
  PortOne.requestPayment({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec", // 고객사 storeId로 변경해주세요.
    channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d", // 콘솔 결제 연동 화면에서 채널 연동 시 생성된 채널 키를 입력해주세요.
    paymentId: `payment${crypto.randomUUID()}`,
    orderName: "나이키 와플 트레이너 2 SD",
    totalAmount: 1000,
    currency: "KRW",
    payMethod: "CARD",
    customer: {
      customerId: "customer-1234", // 고객사가 구매자에게 부여한 고유 ID (필수)
      fullName: "포트원",
      phoneNumber: "010-0000-1234",
      email: "test@portone.io",
    },
  });
}
```

</div>

</div>

### 주요 파라미터

- storeId: string

  **상점 아이디**

  포트원 계정에 생성된 상점을 식별하는 고유한 값으로 [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel) 우측 상단에서 확인할 수 있습니다.

- paymentId: string

  **결제 ID**

  고객사에서 결제마다 고유한 ID를 정합니다.

  이미 결제 완료된 `paymentId`로 결제를 요청하는 경우 실패합니다.

  갤럭시아머니트리에서는 최대 64자까지 입력할 수 있습니다.

- orderName: string

  **주문명**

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

  갤럭시아머니트리는 `KRW`만 지원합니다.

- payMethod: string

  **결제수단 구분코드**

  PG사별 지원되는 결제수단이 모두 상이합니다.

  [각 PG사별 결제 연동 가이드](https://developers.portone.io/opi/ko/integration/pg/v2/readme?v=v2)를 참고하세요

  지원하는 결제수단은 아래와 같습니다.
  - 카드: `CARD`
  - 실시간 계좌이체: `TRANSFER`
  - 가상계좌: `VIRTUAL_ACCOUNT`
  - 휴대폰 소액결제: `MOBILE`
  - 상품권: `GIFT_CERTIFICATE`
  - 간편결제: `EASY_PAY`

- taxFreeAmount?: number

  **면세 금액**

  결제 금액 중 면세 금액에 해당하는 금액입니다. 결제 금액과 같이 통화의 최소 단위를 기준으로 입력합니다.

  미입력 시 0으로 취급됩니다.

- vatAmount?: number

  **부가세 금액**

  결제 금액과 같이 통화의 최소 단위를 기준으로 입력합니다.

  미입력 시 과세 금액의 1/11로 자동 계산됩니다.

- customer: object

  **구매자 정보**

  - customerId: string

    **구매자 ID**

    고객사에서 구매자를 식별하기 위해 정한 고유한 ID입니다.

    갤럭시아머니트리에서는 필수입니다. 최대 50바이트(한글은 글자당 2바이트)입니다.
  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.
  - firstName?: string

    **구매자 성이 아닌 이름**

    `fullName` 없이 `firstName`을 입력하는 경우 `lastName`도 함께 입력해야 합니다.
  - lastName?: string

    **구매자 성**

    `fullName` 없이 `lastName`을 입력하는 경우 `firstName`도 함께 입력해야 합니다.
  - phoneNumber?: string

    **구매자 휴대전화 번호**

    갤럭시아머니트리 계좌이체 결제에서는 필수입니다.
  - email?: string

    **구매자 이메일 주소**

    올바른 형식의 이메일 주소여야 합니다.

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

  갤럭시아머니트리에서는 iOS 앱 결제 시 필수입니다. 앱이 아닌 모바일 웹 결제에서는 입력하지 않습니다.

- isEscrow?: boolean

  **에스크로 결제 여부**

  미입력 시 기본값: `false`
  - 에스크로 설정은 PG사와 협의 이후 진행되어야 합니다.

  갤럭시아머니트리에서는 계좌이체와 가상계좌 결제에서만 에스크로를 사용할 수 있습니다.

- virtualAccount?: object

  **가상계좌 결제 설정**

  `payMethod`가 `VIRTUAL_ACCOUNT`일 때 사용합니다.

  - accountExpiry?: object

    **가상계좌 입금 만료 기한**

    토스페이먼츠, KG이니시스, NHN KCP에서 지원합니다.

    `validHours`와 `dueDate` 중 하나만 지정합니다.

    나이스페이먼츠, 갤럭시아머니트리, KICC 가상계좌 결제에서 필수입니다.

    - validHours?: integer

      **유효 시간**

      입금 기한을 시간 단위로 지정합니다. 예를 들어 `3`을 전달하면 지금으로부터 3시간 후가 입금 기한으로 지정됩니다.
    - dueDate?: string

      **만료 시각**

      RFC 3339 date-time 형식(예: `2025-01-01T23:59:59+09:00`)으로 입력하며, 시간대를 반드시 포함해야 합니다. 미래 시각만 허용됩니다.

- card?: object

  **카드 결제 설정**

  - cardCompany?: string

    **카드사 다이렉트 호출 시 필요한 카드사 식별 값**

    구매자가 카드사를 선택하지 않고 지정한 카드사의 결제창으로 바로 이동합니다.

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

    * monthOption?: object

      **할부 개월 수 설정**

      `fixedMonth`와 `availableMonthList` 중 하나만 입력합니다.

      - fixedMonth?: number

        **구매자가 선택할 수 없도록 고정된 할부 개월수**

        구매자가 할부 개월 수를 선택할 수 있도록 하려면 `availableMonthList`를 사용해주세요.

        일시불은 `0`으로 설정합니다.
      - availableMonthList?: number\[]

        **구매자가 선택할 수 있는 할부 개월수 리스트**

        구매자가 할부 개월 수를 선택할 수 없도록 하려면 `fixedMonth`를 사용해주세요.

        목록에 `0`을 포함하면 일시불도 선택할 수 있습니다. 예를 들어 `[0, 2, 3, 4, 5, 6]`이면 일시불과 2\~6개월 할부를 선택할 수 있습니다.

- mobile?: object

  **휴대전화 결제 설정**

  `payMethod`가 `MOBILE`일 때 사용합니다.

  - carrier?: string

    **휴대폰 소액결제 통신사 바로 호출을 위한 통신사 구분 값**

    구매자가 통신사를 선택하지 않고 지정한 통신사가 자동 선택되도록 합니다.

- giftCertificate?: object

  **상품권 결제 설정**

  `payMethod`가 `GIFT_CERTIFICATE`일 때 사용합니다.

  - giftCertificateType?: string

    갤럭시아머니트리에서 지원하는 상품권은 아래와 같습니다.
    - `CULTURELAND` (컬쳐랜드 문화상품권)
    - `SMART_MUNSANG` (스마트문상, (구)게임문화상품권)
    - `BOOKNLIFE` (도서문화상품권)

- easyPay?: object

  **간편결제 설정**

  `payMethod`가 `EASY_PAY`일 때 사용합니다.

  - easyPayProvider?: string

    **간편결제 UI 직접 호출**

    PG 제휴 간편결제의 UI를 직접 호출하기 위해, 간편결제 서비스를 지정합니다.

    갤럭시아머니트리에서 지원하는 간편결제는 아래와 같습니다.
    - `KAKAOPAY` (카카오페이)
    - `NAVERPAY` (네이버페이)
    - `TOSSPAY` (토스페이)
    - `SAMSUNGPAY` (삼성페이)
    - `APPLEPAY` (애플페이)
    - `PAYCO` (페이코)

### 유의사항

<details>

<summary>갤럭시아머니트리 지원 결제 수단</summary>

- CARD (신용카드)

- TRANSFER (실시간 계좌이체) + 에스크로

- VIRTUAL_ACCOUNT (가상계좌) + 에스크로

- MOBILE (휴대폰소액결제)

- GIFT_CERTIFICATE (상품권)
  - CULTURELAND (컬쳐랜드)
  - SMART_MUNSANG (스마트문상)
  - BOOKNLIFE (도서문화상품권)

- EASY_PAY (간편결제)
  - KAKAOPAY (카카오페이)
  - NAVERPAY (네이버페이)
  - TOSSPAY (토스페이)
  - SAMSUNGPAY (삼성페이)
  - APPLEPAY (애플페이)
  - PAYCO (페이코)

</details>

<details>

<summary>가능한 트랜잭션 환경</summary>

- PC (iframe)
- 모바일 (리디렉션)

</details>

## SDK 빌링키 발급 요청하기

빌링키 발급 요청 시에는 `requestIssueBillingKey` 함수를 호출해야 합니다.
`channelKey` 파라미터에 결제 채널 연동 후 생성된 채널 키값을 지정하여 갤럭시아머니트리 채널 사용을 명시해주세요.

갤럭시아머니트리 기준으로 작성한 예시 코드는 아래와 같습니다.

<div class="tabs-container">

<div class="tabs-content" data-title="SDK 빌링키 발급 요청">

```javascript
import * as PortOne from "@portone/browser-sdk/v2";
function requestIssueBillingKey() {
  PortOne.requestIssueBillingKey({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec", // 고객사 storeId로 변경해주세요.
    channelKey: "channel-key-3b37819a-1c72-4deb-a245-8c810af5403d", // 콘솔 결제 연동 화면에서 채널 연동 시 생성된 채널 키를 입력해주세요.
    billingKeyMethod: "CARD", // 갤럭시아머니트리의 경우 'CARD'만 지원됩니다.
    issueId: "test-issueId",
    issueName: "빌링키 발급",
    displayAmount: 1000,
    currency: "KRW",
    customer: {
      customerId: "customer-1234", // 고객사가 구매자에게 부여한 고유 ID (필수)
      fullName: "포트원",
      phoneNumber: "010-0000-1234",
      email: "test@portone.io",
    },
  });
}
```

</div>

</div>

### 주요 파라미터

- storeId: string

  **상점 아이디**

  포트원 계정에 생성된 상점을 식별하는 고유한 값으로 [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel) 우측 상단에서 확인할 수 있습니다.

- channelKey: string

  **채널 키**

  포트원에 등록된 결제 채널 중 하나를 지정합니다.

  [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel)에서 채널 연동 후 채널 키를 확인할 수 있습니다.

  채널 키와 채널 그룹 ID 중 하나를 지정해야 합니다.

- billingKeyMethod: string

  **빌링키 발급 수단**

  갤럭시아머니트리, NHN KCP, 한국결제네트웍스, 페이레터, 스마트로, 웰컴페이먼츠는 카드(`CARD`)만 지원합니다.

- issueId: string

  **빌링키 발급 건 고유 ID**

  고객사에서 채번하는 고유 번호입니다.

- issueName: string

  **빌링키 발급 시 결제창에 표시되는 제목**

  갤럭시아머니트리, KG이니시스, 나이스페이먼츠, 웰컴페이먼츠에서는 필수입니다.

- displayAmount?: number

  **결제창에 표시할 금액**

  빌링키 발급 창에 표시하는 금액입니다. 빌링키 발급 시 실제 결제는 일어나지 않습니다.

  갤럭시아머니트리에서는 값이 0이거나 없으면 1,000원으로 표시됩니다.

- currency?: string

  **`displayAmount`의 통화**

  갤럭시아머니트리는 `KRW`만 지원합니다.

- customer: object

  **구매자 정보**

  - customerId: string

    **구매자 ID**

    고객사에서 구매자를 식별하기 위해 정한 고유한 ID입니다.

    갤럭시아머니트리에서는 필수입니다. 최대 50바이트(한글은 글자당 2바이트)입니다.
  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.
  - firstName?: string

    **구매자 성이 아닌 이름**

    `fullName` 없이 `firstName`을 입력하는 경우 `lastName`도 함께 입력해야 합니다.
  - lastName?: string

    **구매자 성**

    `fullName` 없이 `lastName`을 입력하는 경우 `firstName`도 함께 입력해야 합니다.
  - phoneNumber?: string

    **구매자 휴대전화 번호**

    갤럭시아머니트리 계좌이체 결제에서는 필수입니다.
  - email?: string

    **구매자 이메일 주소**

    올바른 형식의 이메일 주소여야 합니다.

- redirectUrl?: string

  **리디렉션 방식에서 결제 완료 후 이동할 URL**

  결제사 페이지로 이동하여 진행하는 리디렉션 방식의 경우 필수로 설정해야 합니다. 대부분의 모바일 환경이 리디렉션 방식에 해당됩니다.

<details>

<summary>갤럭시아머니트리 지원 빌링키 발급 수단</summary>

- CARD (카드)

</details>

## SDK 구독 등록 요청하기

[구독 결제](https://developers.portone.io/opi/ko/extra/subscription/intro)를 사용하는 경우 `requestSubscriptionRegistration` 함수로 결제수단 등록과 첫 회차 결제를 한 번에 처리할 수 있습니다.
갤럭시아머니트리 채널은 결제창에서 빌링키를 발급한 뒤 포트원이 그 빌링키로 첫 회차를 결제합니다.
금액, 주문명, 구매자 정보는 사전 등록한 구독에서 가져오므로 전달하지 않습니다.

<div class="tabs-container">

<div class="tabs-content" data-title="SDK 구독 등록 요청">

```ts
import * as PortOne from "@portone/browser-sdk/v2";
function requestSubscriptionRegistration() {
  PortOne.requestSubscriptionRegistration({
    storeId: "store-00000000-0000-0000-0000-000000000000", // 고객사 storeId로 변경해주세요.
    channelKey: "channel-key-00000000-0000-0000-0000-000000000000", // 콘솔 결제 연동 화면에서 채널 연동 시 생성된 채널 키를 입력해주세요.
    subscriptionId: "subscription-0193c1a2", // 구독 사전 등록 API로 만든 구독 아이디를 입력해주세요.
    registrationSecret: "rsec_...", // 구독 사전 등록 API 응답의 registrationSecret을 입력해주세요.
    billingKeyMethod: "CARD",
  });
}
```

</div>

</div>

구독 사전 등록, 결과 확인, 파라미터 설명은 [구독 결제 연동하기](https://developers.portone.io/opi/ko/extra/subscription/integration)를 참고해주세요.

## SDK 빌링키 발급 및 결제 요청하기

빌링키 발급과 동시에 결제 요청 시에는 `requestIssueBillingKeyAndPay` 함수를 호출해야 합니다.
`channelKey` 파라미터에 결제 채널 연동 후 생성된 채널 키값을 지정하여 갤럭시아머니트리 채널 사용을 명시해주세요.

갤럭시아머니트리 기준으로 작성한 예시 코드는 아래와 같습니다.

<div class="tabs-container">

<div class="tabs-content" data-title="SDK 빌링키 발급 및 결제 요청">

```javascript
import * as PortOne from "@portone/browser-sdk/v2";
function requestIssueBillingKeyAndPay() {
  PortOne.requestIssueBillingKeyAndPay({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec", // 고객사 storeId로 변경해주세요.
    channelKey: "channel-key-3b37819a-1c72-4deb-a245-8c810af5403d", // 콘솔 결제 연동 화면에서 채널 연동 시 생성된 채널 키를 입력해주세요.
    billingKeyAndPayMethod: "MOBILE", // 갤럭시아머니트리의 경우 'MOBILE'만 지원됩니다.
    paymentId: `payment${crypto.randomUUID()}`,
    orderName: "월간 이용권 정기결제",
    totalAmount: 1000, // 전달한 금액 만큼 실제로 승인이 됩니다.
    currency: "KRW",
    customer: {
      customerId: "customer-1234", // 고객사가 구매자에게 부여한 고유 ID (필수)
      fullName: "포트원",
      phoneNumber: "010-0000-1234",
      email: "test@portone.io",
    },
  });
}
```

</div>

</div>

### 주요 파라미터

- storeId: string

  **상점 아이디**

  포트원 계정에 생성된 상점을 식별하는 고유한 값으로 [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel) 우측 상단에서 확인할 수 있습니다.

- channelKey: string

  **채널 키**

  포트원에 등록된 결제 채널 중 하나를 지정합니다.

  [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel)에서 채널 연동 후 채널 키를 확인할 수 있습니다.

  채널 키와 채널 그룹 ID 중 하나를 지정해야 합니다.

- billingKeyAndPayMethod: string

  **빌링키 발급 및 결제 수단**

  휴대폰 소액결제(`MOBILE`)만 지원합니다.

- paymentId: string

  **결제 ID**

  고객사에서 결제마다 고유한 ID를 정합니다.

  이미 결제 완료된 `paymentId`로 결제를 요청하는 경우 실패합니다.

  갤럭시아머니트리에서는 최대 64자까지 입력할 수 있습니다.

- orderName: string

  **주문명**

- totalAmount: number

  **결제 금액**

  결제 금액을 정수로 나타냅니다.

  해외 통화의 경우 통화의 최소 단위(minor unit)를 기준으로 합니다. 예를 들어, USD의 최소 단위는 센트(0.01 USD)이므로, 6 USD의 경우 100배하여 600으로 입력합니다.

  최소 단위는 [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)에 표준화된 것을 기준으로 합니다.
  - KRW: 1배
  - USD: 100배
  - JPY: 1배

- currency?: string

  **결제 통화**

  원화 결제 시 `KRW`입니다.

  갤럭시아머니트리는 `KRW`만 지원합니다.

- customer: object

  **구매자 정보**

  - customerId: string

    **구매자 ID**

    고객사에서 구매자를 식별하기 위해 정한 고유한 ID입니다.

    갤럭시아머니트리에서는 필수입니다. 최대 50바이트(한글은 글자당 2바이트)입니다.
  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.
  - firstName?: string

    **구매자 성이 아닌 이름**

    `fullName` 없이 `firstName`을 입력하는 경우 `lastName`도 함께 입력해야 합니다.
  - lastName?: string

    **구매자 성**

    `fullName` 없이 `lastName`을 입력하는 경우 `firstName`도 함께 입력해야 합니다.
  - phoneNumber?: string

    **구매자 휴대전화 번호**

    갤럭시아머니트리 계좌이체 결제에서는 필수입니다.
  - email?: string

    **구매자 이메일 주소**

    올바른 형식의 이메일 주소여야 합니다.

- redirectUrl?: string

  **리디렉션 방식에서 결제 완료 후 이동할 URL**

  결제사 페이지로 이동하여 진행하는 리디렉션 방식의 경우 필수로 설정해야 합니다. 대부분의 모바일 환경이 리디렉션 방식에 해당됩니다.

- mobile?: object

  **휴대전화 결제 설정**

  `billingKeyAndPayMethod`가 `MOBILE`일 때 사용합니다.

  - carrier?: string

    **통신사**

    구매자가 통신사를 선택하지 않고 지정한 통신사가 자동 선택되도록 합니다.

<details>

<summary>갤럭시아머니트리 지원 빌링키 발급과 동시에 결제 수단</summary>

- MOBILE (휴대폰소액결제)

</details>

## API 빌링키 발급 요청하기

카드정보로 빌링키를 발급하려면 `POST /billing-keys`를 호출합니다.
월자동결제를 계약한 채널에서만 사용할 수 있습니다.

갤럭시아머니트리 기준으로 작성한 예시 코드는 아래와 같습니다.

<div class="tabs-container">

<div class="tabs-content" data-title="API 빌링키 발급 요청">

```javascript
const issueResponse = await axios({
  url: "https://api.portone.io/billing-keys",
  method: "post",
  headers: { Authorization: `PortOne ${PORTONE_API_SECRET}` },
  data: {
    channelKey: "channel-key-9987cb87-****-****-****-********896d", // 콘솔 결제 연동 화면에서 채널 연동 시 생성된 채널 키를 입력해주세요.
    customer: {
      id: "customer-1234", // 고객사에서 관리하는 고객 고유번호
    },
    method: {
      card: {
        credential: {
          number: "1111111111111111",
          expiryMonth: "01",
          expiryYear: "30",
          birthOrBusinessRegistrationNumber: "900101",
          passwordTwoDigits: "00",
        },
      },
    },
  },
});
```

</div>

</div>

### 주요 파라미터

- channelKey: string

  **채널 키**

  포트원 콘솔 내 \[연동 관리] > \[연동 정보] > \[채널 관리] 화면에서 채널 추가 시 생성되는 값입니다. 결제 호출 시 채널을 지정할 때 사용됩니다.

- method: object

  **결제수단 정보**

  - card: object

    - credential: object

      **인증 관련 정보**

      - number: string

        **카드 번호**

        숫자 15\~16자리입니다.

      - expiryYear: string

        **유효기간 만료 연도 (YY 형식 ex. 30)**

      - expiryMonth: string

        **유효기간 만료 월 (MM 형식 ex. 05)**

      - birthOrBusinessRegistrationNumber?: string

        **생년월일 또는 사업자 등록 번호**

        생년월일 6자리(YYMMDD) 또는 사업자등록번호 10자리입니다.

      - passwordTwoDigits?: string

        **비밀번호 앞 두자리**

        입력하려면 `birthOrBusinessRegistrationNumber`도 함께 입력해야 합니다.

- customer?: object

  **고객 정보**

  - id?: string

    **고객 고유번호**

    갤럭시아머니트리의 경우 최대 50바이트(한글은 글자당 2바이트)까지 허용됩니다.

  - name?: object

    **고객 이름**

    갤럭시아머니트리의 경우 최대 50바이트까지 허용됩니다.

### 카드 인증 방식

인증 방식은 입력한 카드정보 조합으로 정해집니다. 채널이 계약하지 않은 방식으로 요청하면 발급이 거절됩니다.

- 카드 번호, 유효기간
- 카드 번호, 유효기간, 생년월일 또는 사업자등록번호
- 카드 번호, 유효기간, 생년월일 또는 사업자등록번호, 비밀번호 앞 두자리

## 연동 유의사항

### 갤럭시아머니트리 필수 파라미터

갤럭시아머니트리 연동 시 아래 파라미터는 필수로 입력해야 합니다.

- `customer.customerId`: 고객사가 구매자에게 부여한 고유 ID (최대 50바이트)
- `orderName`: 주문명

### 모바일 결제 시 필수 파라미터

모바일 환경에서 결제 시 `redirectUrl` 파라미터를 필수로 입력해야 합니다.

### 가상계좌 결제 시 필수 파라미터

가상계좌 결제 시 `virtualAccount.accountExpiry` 파라미터를 필수로 입력해야 합니다.

### 빌링키 발급 제약사항

- **결제창 빌링키 발급**: 카드(`CARD`)만 지원
- **결제창 빌링키 발급과 동시에 결제**: 휴대폰(`MOBILE`)만 지원
- **API 빌링키 발급**: 카드(`card`)만 지원 (월자동결제 계약 필요)

### 지원 통화

갤럭시아머니트리는 `KRW`만 지원합니다.
