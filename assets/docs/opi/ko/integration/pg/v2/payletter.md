---
title: 페이레터
description: 페이레터 국내결제 연동 방법을 안내합니다.
targetVersions:
  - v2
targetPg: payletter
---

## 채널 설정하기

- [결제대행사 채널 설정하기](https://developers.portone.io/opi/ko/integration/ready/readme#3-결제대행사-채널-설정하기) 페이지의 안내에 따라 페이레터 채널을 설정합니다.

## 가능한 결제수단

- 결제창 일반결제: 카드, 실시간 계좌이체, 가상계좌, 휴대폰 소액결제, 상품권(도서문화상품권, 스마트문상, 컬쳐랜드), 간편결제(카카오페이, 네이버페이, 토스페이, 페이코, 삼성페이)
- 결제창 빌링키 발급: 카드
- API 빌링키 결제: 결제창에서 발급한 빌링키를 사용한 일반 결제, 예약 결제, 반복 결제
- 해외카드, 위챗페이, 알리페이 등 해외 결제수단은 [페이레터 해외결제](https://developers.portone.io/opi/ko/integration/pg/v2/payletter-global)를 참고해 주세요.

## 결제 승인 방식

페이레터는 별도의 승인 API가 없습니다. 결제창에서 인증과 승인이 함께 끝나고, 승인 결과는 페이레터가 포트원에 보내는 통보로 확정됩니다.
그래서 결제창이 닫힌 이후에 결제가 성공 처리될 수 있습니다.

- SDK 응답만으로 결제 성공을 판단하지 마세요. 반드시 [웹훅](https://developers.portone.io/opi/ko/integration/webhook/readme-v2)을 연동하여 결제 상태가 바뀌는 시점을 처리해야 합니다.
- 결제 상태는 [결제 조회 API](https://developers.portone.io/api/rest-v2/payment#get%20%2Fpayments%2F%7BpaymentId%7D)로도 확인할 수 있습니다.

## SDK 결제 요청하기

결제하려면 `requestPayment` 함수를 호출합니다.
`channelKey`에는 콘솔에서 채널을 연동할 때 생성된 페이레터 채널 키를 입력해 주세요.

페이레터는 결제창을 열 때 결제수단을 하나 지정해야 하므로 `payMethod`를 반드시 입력해야 합니다.
결제수단을 고르는 화면은 따로 제공되지 않습니다.

<div class="tabs-container">

<div class="tabs-content" data-title="카드">

```ts
import * as PortOne from "@portone/browser-sdk/v2";

function requestPayment() {
  PortOne.requestPayment({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec", // 고객사 storeId로 변경해 주세요.
    channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d", // 콘솔의 결제 연동 화면에서 채널을 연동할 때 생성된 채널 키를 입력해 주세요.
    paymentId: `payment${crypto.randomUUID().replaceAll("-", "")}`, // 영문과 숫자만 사용할 수 있습니다.
    orderName: "나이키 와플 트레이너 2 SD",
    totalAmount: 1000,
    currency: "KRW",
    payMethod: "CARD",
    customer: {
      customerId: "customer1234", // 필수 입력입니다.
      fullName: "홍길동",
    },
  });
}
```

</div>

<div class="tabs-content" data-title="가상계좌">

```ts
import * as PortOne from "@portone/browser-sdk/v2";

function requestPayment() {
  PortOne.requestPayment({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec",
    channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d",
    paymentId: `payment${crypto.randomUUID().replaceAll("-", "")}`,
    orderName: "나이키 와플 트레이너 2 SD",
    totalAmount: 1000,
    currency: "KRW",
    payMethod: "VIRTUAL_ACCOUNT",
    customer: {
      customerId: "customer1234",
      fullName: "홍길동",
    },
    virtualAccount: {
      accountExpiry: {
        validHours: 24,
      },
      cashReceiptType: "PERSONAL", // 입력하면 결제창에 현금영수증 발급 창이 노출됩니다.
    },
  });
}
```

</div>

<div class="tabs-content" data-title="간편결제">

```ts
import * as PortOne from "@portone/browser-sdk/v2";

function requestPayment() {
  PortOne.requestPayment({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec",
    channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d",
    paymentId: `payment${crypto.randomUUID().replaceAll("-", "")}`,
    orderName: "나이키 와플 트레이너 2 SD",
    totalAmount: 1000,
    currency: "KRW",
    payMethod: "EASY_PAY",
    customer: {
      customerId: "customer1234",
      fullName: "홍길동",
    },
    easyPay: {
      easyPayProvider: "SAMSUNGPAY",
    },
    storeDetails: {
      storeName: "포트원 스토어", // 삼성페이, 토스페이는 필수 입력입니다.
    },
  });
}
```

</div>

<div class="tabs-content" data-title="상품권">

```ts
import * as PortOne from "@portone/browser-sdk/v2";

function requestPayment() {
  PortOne.requestPayment({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec",
    channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d",
    paymentId: `payment${crypto.randomUUID().replaceAll("-", "")}`,
    orderName: "나이키 와플 트레이너 2 SD",
    totalAmount: 10000,
    currency: "KRW",
    payMethod: "GIFT_CERTIFICATE",
    customer: {
      customerId: "customer1234",
      fullName: "홍길동",
    },
    giftCertificate: {
      giftCertificateType: "BOOKNLIFE",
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

- paymentId: string

  **결제 ID**

  고객사에서 결제마다 고유한 ID를 정합니다.

  이미 결제 완료된 `paymentId`로 결제를 요청하는 경우 실패합니다.

  페이레터에서는 50자 이하의 영문 대소문자, 숫자를 사용할 수 있습니다.

- orderName: string

  **주문명**

  페이레터에서는 최대 100자까지 입력할 수 있습니다. `<`, `>`와 제어 문자는 사용할 수 없습니다.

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

  페이레터 국내 결제는 `KRW`만 지원합니다.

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

- customer: object

  **구매자 정보**

  - customerId: string

    **구매자 ID**

    고객사에서 구매자를 식별하기 위해 정한 고유한 ID입니다.

    페이레터에서는 필수입니다. 최대 50자이며, 도서문화상품권 결제에서는 최대 30자입니다.
  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.

    페이레터에서는 최대 20자입니다.

- taxFreeAmount?: number

  **면세 금액**

  결제 금액 중 면세 금액에 해당하는 금액입니다. 결제 금액과 같이 통화의 최소 단위를 기준으로 입력합니다.

  미입력 시 0으로 취급됩니다.

- vatAmount?: number

  **부가세 금액**

  결제 금액과 같이 통화의 최소 단위를 기준으로 입력합니다.

  미입력 시 과세 금액의 1/11로 자동 계산됩니다.

- storeDetails?: object

  **상점 정보**

  - storeName?: string

    **상점명**

    페이레터에 결제 서비스명으로 전달됩니다. EUC-KR 기준 20바이트(한글 10자, 영문 20자) 이내로 입력해야 하며, 삼성페이와 토스페이 결제 시 필수입니다.

- card?: object

  **카드 결제 설정**

  - useFreeInterestFromMall?: boolean

    **상점분담 무이자 활성화 여부**

    페이레터에서는 `true`로 입력하면 페이레터에 설정된 상점 분담 무이자 할부 개월이 결제창에 표시됩니다. 페이레터와 상점 분담 무이자 계약이 필요합니다.

- easyPay?: object

  **간편결제 설정**

  `payMethod`가 `EASY_PAY`일 때 사용합니다.

  - easyPayProvider: string

    **간편결제 UI 직접 호출**

    PG 제휴 간편결제의 UI를 직접 호출하기 위해, 간편결제 서비스를 지정합니다.

    페이레터에서는 간편결제 시 필수이며, 지정한 간편결제사의 결제창을 엽니다. 지원하는 간편결제는 아래와 같습니다.
    - `KAKAOPAY` (카카오페이)
    - `NAVERPAY` (네이버페이)
    - `TOSSPAY` (토스페이)
    - `PAYCO` (페이코)
    - `SAMSUNGPAY` (삼성페이)

- giftCertificate?: object

  **상품권 결제 설정**

  `payMethod`가 `GIFT_CERTIFICATE`일 때 사용합니다.

  - giftCertificateType: string

    페이레터에서는 상품권 결제 시 필수이며, 지원하는 상품권은 아래와 같습니다.
    - `BOOKNLIFE` (도서문화상품권)
    - `SMART_MUNSANG` (스마트문상, (구)게임문화상품권)
    - `CULTURELAND` (컬쳐랜드 문화상품권)

- virtualAccount?: object

  **가상계좌 결제 설정**

  `payMethod`가 `VIRTUAL_ACCOUNT`일 때 사용합니다.

  - accountExpiry?: object

    **가상계좌 입금 만료 기한**

    토스페이먼츠, KG이니시스, NHN KCP에서 지원합니다.

    `validHours`와 `dueDate` 중 하나만 지정합니다.

    KICC, 페이레터에서는 입력한 값을 KST 기준 날짜와 시각으로 변환해 전달합니다.

    - validHours?: number

      **유효 시간**

      입금 기한을 시간 단위로 지정합니다. 예를 들어 `3`을 전달하면 지금으로부터 3시간 후가 입금 기한으로 지정됩니다.
    - dueDate?: string

      **만료 시각**

      RFC 3339 date-time 형식(예: `2025-01-01T23:59:59+09:00`)으로 입력하며, 시간대를 반드시 포함해야 합니다. 미래 시각만 허용됩니다.

  - cashReceiptType?: string

    **현금영수증 유형**

    토스페이먼츠, KG이니시스, 스마트로, 웰컴페이먼츠, 한국결제네트웍스에서 지원합니다. 동작은 PG에 따라 다릅니다.

    페이레터에서는 입력하면 결제창에 현금영수증 발급 창이 표시됩니다. 발급 유형과 식별 번호는 구매자가 결제창에서 직접 입력하므로, 이 값과 `customerIdentifier`는 페이레터로 전달되지 않습니다.

- transfer?: object

  **계좌이체 결제 설정**

  `payMethod`가 `TRANSFER`일 때 사용합니다.

  - cashReceiptType?: string

    **현금영수증 유형**

    토스페이먼츠, NICE페이먼츠, KG이니시스, 스마트로, KSNET, 웰컴페이먼츠, 한국결제네트웍스에서 지원합니다. 동작은 PG에 따라 다릅니다.

    페이레터에서는 가상계좌의 `cashReceiptType`과 같이 결제창에 현금영수증 발급 창을 표시할지만 결정합니다.

- appScheme?: string

  **모바일 결제 후 고객사 앱으로 복귀를 위한 URL scheme**
  - WebView 환경 결제시 필수설정 항목 입니다.
  - ISP/앱카드 앱에서 결제정보인증 후 기존 앱으로 복귀할 때 사용합니다.

- bypass?: object

  **PG사 결제창 호출 시 PG사로 그대로 bypass할 값들의 모음**

  - payletter?: object

    페이레터 국내결제 bypass 파라미터

    - keyin_flag?: string

      **결제창 키인 결제 여부**

      `Y`로 설정하면 카드사 선택 없이 결제창에서 카드번호를 직접 입력받는 키인 결제창을 엽니다.
      카드 결제(`payMethod: CARD`)에서만 사용할 수 있으며, 페이레터와 키인 결제 계약이 되어 있어야 합니다.
      - 키인 결제창 사용 : `Y`
      - 일반 결제창 : `N`

### 결제수단별 유의사항

#### 카드

카드사 지정(`card.cardCompany`), 할부(`card.installment`), 카드 포인트(`card.useCardPoint`) 등 카드 옵션은 페이레터로 전달되지 않습니다.
카드사와 할부 개월 수는 구매자가 결제창에서 선택합니다.
키인 결제는 `bypass.payletter.keyin_flag`를 `Y`로 보내면 결제창에서 카드번호를 직접 입력받습니다. 별도 계약과 수기 결제용 MID가 필요합니다.
ISP 계열 카드 결제는 카드사 정책에 따라 실물 카드번호와 다른 카드번호가 전달될 수 있어 카드 정보가 정확하지 않을 수 있습니다.
페이레터는 무이자 할부 적용 여부를 전달하지 않아 결제 건의 `installment.isInterestFree`는 무이자 할부로 결제되어도 항상 `false`입니다.

#### 가상계좌

- 채번된 계좌 정보는 결제창이 닫힌 뒤 전달되며, 입금이 완료되면 웹훅으로 다시 알려드립니다.
- **입금이 완료된 가상계좌 결제는 취소할 수 없습니다.** 부분 취소도 불가합니다. 입금 전에는 가상계좌 비활성화 API로 채번을 취소할 수 있습니다.
- 현금영수증 발급 창을 사용하려면 페이레터와 현금영수증 계약이 되어 있어야 합니다.
- 결제를 취소할 수 없어 결제창에서 발급한 현금영수증도 자동으로 취소되지 않습니다. 현금영수증은 직접 취소해야 합니다.

#### 휴대폰 소액결제

통신사 지정(`mobile.carrier`)은 페이레터로 전달되지 않습니다. 구매자가 결제창에서 통신사를 선택합니다.

#### 상품권

- 도서문화상품권은 `customer.customerId`를 30자 이내로 입력해야 합니다.

#### 간편결제

- **삼성페이와 토스페이는 `storeDetails.storeName`을 반드시 입력해야 합니다.**
- 간편결제의 결제수단(카드·포인트 등) 선택은 구매자가 각 간편결제 결제창에서 합니다. `easyPay.availablePayMethods`는 어떤 간편결제에도 전달되지 않습니다.

## 결제창 빌링키 발급

빌링키를 발급하려면 `requestIssueBillingKey` 함수를 호출합니다.
페이레터는 **카드** 빌링키 발급만 지원합니다.

페이레터는 빌링키 발급 전용 API가 없어 결제 금액이 0원인 결제창으로 빌링키를 발급합니다. 발급 과정에서 실제 결제는 발생하지 않습니다.
결제와 동시에 빌링키를 발급하는 `requestIssueBillingKeyAndPay`는 지원하지 않습니다.

<div class="hint" data-style="info">

빌링키 발급은 페이레터와 자동결제 계약이 되어 있어야 사용할 수 있습니다.

</div>

<div class="tabs-container">

<div class="tabs-content" data-title="카드">

```ts
import * as PortOne from "@portone/browser-sdk/v2";

function requestIssueBillingKey() {
  PortOne.requestIssueBillingKey({
    storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec", // 고객사 storeId로 변경해 주세요.
    channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d", // 콘솔의 결제 연동 화면에서 채널을 연동할 때 생성된 채널 키를 입력해 주세요.
    billingKeyMethod: "CARD",
    issueId: `issue-${crypto.randomUUID()}`,
    issueName: "정기결제 카드 등록",
    customer: {
      customerId: "customer1234", // 필수 입력입니다.
      fullName: "홍길동",
    },
  });
}
```

</div>

</div>

### 주요 파라미터

- billingKeyMethod: string

  **빌링키 발급 수단**

  갤럭시아머니트리, NHN KCP, 한국결제네트웍스, 페이레터, 스마트로, 웰컴페이먼츠는 카드(`CARD`)만 지원합니다.

- issueId: string

  **빌링키 발급 건 고유 ID**

  고객사에서 채번하는 고유 번호입니다.

  KG이니시스, 웰컴페이먼츠, 페이레터에서는 필수입니다.

- issueName?: string

  **빌링키 발급 시 결제창에 표시되는 제목**

  페이레터에서는 100자 이내로 입력합니다. 입력하지 않으면 `빌링키 발급`으로 표시됩니다.

- customer: object

  **구매자 정보**

  - customerId: string

    **구매자 ID**

    고객사에서 구매자를 식별하기 위해 정한 고유한 ID입니다.

    페이레터에서는 필수입니다. 최대 50자이며, 도서문화상품권 결제에서는 최대 30자입니다.
  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.

    페이레터에서는 최대 20자입니다.

## API 빌링키 결제 요청하기

발급된 빌링키로 결제하려면 `POST /payments/{paymentId}/billing-key`를 호출합니다.
예약 결제와 반복 결제는 `POST /payments/{paymentId}/schedule`을 이용합니다.

빌링키 결제는 결제창 없이 즉시 승인되며, 응답으로 결제 결과가 확정됩니다.

<div class="tabs-container">

<div class="tabs-content" data-title="API 빌링키 결제 요청">

```ts
const response = await axios({
  url: `https://api.portone.io/payments/${encodeURIComponent(PAYMENT_ID_HERE)}/billing-key`,
  method: "post",
  headers: { Authorization: `PortOne ${PORTONE_API_SECRET}` },
  data: {
    billingKey: "billing-key-1", // 결제창으로 발급받은 빌링키
    orderName: "월간 이용권 정기결제",
    amount: {
      total: 10000,
    },
    currency: "KRW",
  },
});
```

</div>

</div>

### 주요 파라미터

- paymentId: string

  **고객사 주문 고유 번호**

  URL 경로에 포함되며, **영문 대소문자와 숫자만** 사용하여 50자 이내로 입력해야 합니다.

- billingKey: string

  **결제에 사용할 빌링키**

  결제창에서 발급한 카드 빌링키를 입력합니다.

- orderName: string

  **주문명**

  100자 이내로 입력해야 합니다. `<`, `>` 와 제어 문자는 사용할 수 없습니다.

- currency: string

  **결제 통화**

  `KRW`만 지원합니다.

- amount: object

  **결제 금액**

  - total: number

    **총 결제 금액**

  - taxFree?: number

    **면세 금액**

  - vat?: number

    **부가세 금액**

    미입력 시 면세 금액을 제외한 금액의 1/11로 자동 계산됩니다.

- customer?: object

  **고객 정보**

  - name?: object

    **고객 이름**

    20자 이내로 입력해야 합니다.

## API 지원 기능

페이레터는 포트원 V2 API에서 다음 기능을 지원합니다.

- 카드 빌링키 결제
- 예약 결제
- 빌링키 삭제
- 결제 취소

### 결제 취소 API 유의사항

- 전액 취소와 부분 취소를 모두 지원합니다.
- **입금이 완료된 가상계좌 결제는 취소할 수 없습니다.** 입금 전 채번 취소는 가상계좌 비활성화 API를 이용해 주세요.

### 지원하지 않는 기능

다음 기능은 페이레터 국내결제에서 사용할 수 없습니다.

- 에스크로
- 현금영수증 발급, 취소 API

<div class="hint" data-style="info">

페이레터 해외결제를 연동하시려면 [페이레터 해외결제](https://developers.portone.io/opi/ko/integration/pg/v2/payletter-global) 문서를 참고해 주세요.

</div>
