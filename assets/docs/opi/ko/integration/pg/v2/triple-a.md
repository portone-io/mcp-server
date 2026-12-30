---
title: Triple-A
description: Triple-A 결제 연동 방법을 안내합니다.
targetVersions:
  - v2
targetPg: triple_a
---

## 채널 설정하기

- [결제대행사 채널 설정하기](https://developers.portone.io/opi/ko/integration/ready/readme#3-결제대행사-채널-설정하기) 페이지의 내용을 참고하여 채널 설정을 진행합니다.

## SDK 결제 요청하기

결제 요청 시에는 `requestPayment` 함수를 호출해야 합니다. `channelKey` 파라미터에 결제 채널 연동 후 생성된 채널 키를 지정하여 Triple-A 채널 사용을 명시해주세요.

<div class="tabs-container">

<div class="tabs-content" data-title="SDK 결제 요청">

```javascript
import * as PortOne from "@portone/browser-sdk/v2";
PortOne.requestPayment({
  storeId: "store-4ff4af41-85e3-4559-8eb8-0d08a2c6ceec", // 고객사 storeId로 변경해주세요.
  channelKey: "channel-key-9987cb87-6458-4888-b94e-68d9a2da896d", // 콘솔 결제 연동 화면에서 채널 연동 시 생성된 채널 키를 입력해주세요.
  paymentId: `payment${crypto.randomUUID()}`,
  orderName: "PortOne Purchase",
  totalAmount: 100, // 1 USD
  currency: "USD",
  customer: {
    fullName: "PortOne",
    email: "test@example.com",
  },
});
```

</div>

</div>

### 사용 가능 파라미터

- storeId: string

  **상점 아이디**

  포트원 계정에 생성된 상점을 식별하는 고유한 값으로 [관리자 콘솔 > 연동 정보](https://admin.portone.io/integration-v2/manage/channel) 우측 상단에서 확인할 수 있습니다.

- paymentId: string

  **결제 ID**

  고객사에서 결제마다 고유한 ID를 정합니다.

  이미 결제 완료된 `paymentId`로 결제를 요청하는 경우 실패합니다.

- orderName: string

  **주문명**

  Triple-A로 전달되지 않으며 포트원 결제 내역 확인 시에만 사용됩니다.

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

  Triple-A에서 사용 가능한 통화 목록은 [Triple-A 공식 문서](https://developers.triple-a.io/docs/triplea-api-doc/8974dfffa9418-presentment-currencies-for-crypto-payments)에서 확인할 수 있습니다.

- locale?: Locale

  **UI 언어**

  KG이니시스, NHN KCP, KICC, 스마트로, KSNET, 웰컴페이먼츠 (PC), 한국결제네트웍스, 엑심베이, Triple-A, 페이먼트월에서 설정 가능하며, PG마다 지원하는 언어 목록은 차이가 있습니다.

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

- customer?: object

  **구매자 정보**

  - customerId?: string

    **구매자 ID**

    고객사에서 구매자를 식별하기 위해 정한 고유한 ID입니다.

    Triple-A에 전달됩니다. 값이 없으면 포트원에서 자동으로 생성합니다.
  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.

    Triple-A에 전달됩니다.
  - firstName?: string

    **구매자 성이 아닌 이름**

    `fullName` 없이 `firstName`을 입력하는 경우 `lastName`도 함께 입력해야 합니다.
  - lastName?: string

    **구매자 성**

    `fullName` 없이 `lastName`을 입력하는 경우 `firstName`도 함께 입력해야 합니다.
  - phoneNumber?: string

    **구매자 휴대전화 번호**

    Triple-A에 전달됩니다. `+6591234567`과 같이 `+(국가코드)`로 시작하는 [E.164](https://www.itu.int/rec/T-REC-E.164/) 형식의 전화번호를 입력합니다.
  - email?: string

    **구매자 이메일 주소**

    올바른 형식의 이메일 주소여야 합니다.

    Triple-A에 전달됩니다.

- products?: object\[]

  **구매 상품 정보**

  Triple-A에서는 입력하면 결제창에 상품 정보가 표시됩니다.

  - id: string

    **상품 ID**

    상품 정보의 각 항목을 고유하게 식별하는 값입니다.
  - name: string

    **상품명**

    Triple-A에 전달됩니다.
  - code: string

    **상품 코드**

    상품의 종류를 고유하게 식별하는 값입니다. 상품 정보 내의 여러 항목이 같은 코드를 공유할 수 있습니다.

    Triple-A의 경우 필수입니다.
  - amount: number

    **상품 단위 가격**

    상품의 단위당 가격을 정수로 나타냅니다.

    해외 통화의 경우 통화의 최소 단위(minor unit)를 기준으로 합니다. 예를 들어, USD의 최소 단위는 센트(0.01 USD)이므로, 6 USD의 경우 100배하여 600으로 입력합니다.

    최소 단위는 [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)에 표준화된 것을 기준으로 합니다.
    - KRW: 1배
    - USD: 100배
    - JPY: 1배

    Triple-A에 전달됩니다.
  - quantity: number

    **상품 수량**

    Triple-A에 전달됩니다.

- bypass?: oneof object

  **PG사 결제창 호출 시 PG사로 그대로 bypass할 값들의 모음**

  - triple_a?: object

    **Triple-A bypass 파라미터**

    - payer_poi?: string

      **결제자 신원 증명 정보**

      신분증, 여권 등 결제자의 신원을 증명할 수 있는 자료의 URL을 입력합니다.

      SGD 1500 이상의 결제 등 결제자 신원 조회가 필요한 경우에, `payer_poi`를 입력하면 별도의 신원 요청 과정을 거치지 않고 결제가 진행됩니다.
    - shipping_cost?: number

      **배송비**

      결제창에 표시할 배송비를 정수로 나타냅니다.
      `products`가 지정된 경우에만 사용할 수 있습니다.

      해외 통화의 경우 통화의 최소 단위(minor unit)를 기준으로 합니다. 예를 들어, USD의 최소 단위는 센트(0.01 USD)이므로, 6 USD의 경우 100배하여 600으로 입력합니다.

      최소 단위는 [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html)에 표준화된 것을 기준으로 합니다.
      - KRW: 1배
      - USD: 100배
      - JPY: 1배
    - shipping_discount?: number

      **배송비 할인 금액**

      결제창에 표시할 배송비 할인 금액을 정수로 나타냅니다.
      `products`가 지정된 경우에만 사용할 수 있습니다.
    - tax_cost?: number

      **세금**

      결제창에 표시할 세금을 정수로 나타냅니다.
      `products`가 지정된 경우에만 사용할 수 있습니다.

## API 결제 취소 요청하기

암호화폐 결제의 경우 결제 취소를 위해서는 환불받을 지갑 주소를 입력받아야 합니다.

API로 취소 요청 시, 구매자의 이메일 주소를 전달하면 해당 메일을 통해 지갑 주소 입력 및 환불 절차가 진행됩니다.

결제 취소 요청을 구매자가 확인하고 지갑 주소를 입력하는 시점에 환불 금액이 확정됩니다.
환불 금액은 결제 요청 금액을 환불 시점에 암호화폐로 환산한 금액입니다.
환불 금액이 확정된 이후 입력한 지갑 주소로 환불이 진행됩니다.

<div class="tabs-container">

<div class="tabs-content" data-title="API 결제 취소">

```ts
const response = await fetch(
  `https://api.portone.io/payments/${encodeURIComponent(paymentId)}/cancel`,
  {
    method: "POST",
    headers: {
      Authorization: `PortOne ${PORTONE_API_SECRET}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      reason: "단순 변심 전체 취소",
      refundEmail: "buyer@example.com",
    }),
  },
);

const {
  cancellation: { id },
} = await response.json(); // id: 취소 요청 아이디
```

</div>

</div>

### 사용 가능 파라미터

- paymentId: string

  **고객사 주문 고유 번호**

  - 결제 요청 시에 사용한 `paymentId`를 입력합니다.

- storeId?: string

  **상점 아이디**

  하위 상점의 결제를 취소할 경우 필수로 입력합니다.

- amount?: number

  취소 총 금액

  값을 입력하지 않으면 전액 취소됩니다.

- currentCancellableAmount?: number

  **결제 건의 취소 가능 잔액**

  본 취소 요청 이전의 취소 가능 잔액으로써, 값을 입력하면 잔액이 일치하는 경우에만 취소가 진행됩니다.
  값을 입력하지 않으면 별도의 검증 처리를 수행하지 않습니다.

- refundEmail: string

  **환불 이메일**

  Triple-A 결제 환불에 필요합니다. 해당 이메일로 환불 안내가 발송됩니다.

- reason: string

  **취소 사유**

- skipWebhook?: boolean

  **웹훅 생략 여부**

  취소가 성공했을 때 웹훅을 전송하지 않으려면 `true`로 설정합니다.

## API 결제 취소 요청 취소

결제 취소를 요청했을 때, 구매자가 아직 지갑 주소를 입력하지 않았다면 취소 요청을 취소할 수 있습니다.

결제 취소 요청 결과로 획득한 `cancellation.id` 값을 사용하여 요청합니다.

<div class="tabs-container">

<div class="tabs-content" data-title="API 결제 취소 요청 취소">

```ts
const response = await fetch(
  `https://api.portone.io/payments/${encodeURIComponent(paymentId)}/cancellations/${encodeURIComponent(cancellationId)}/stop`,
  {
    method: "POST",
    headers: { Authorization: `PortOne ${PORTONE_API_SECRET}` },
  },
);
```

</div>

</div>

### 사용 가능 파라미터

- paymentId: string

  **고객사 주문 고유 번호**

  - 결제 요청 시에 사용한 `paymentId`를 입력합니다.

- cancellationId: string

  **취소 요청 아이디**

- storeId?: string

  **상점 아이디**

  하위 상점의 취소 요청인 경우 필수로 입력합니다.

## 유의사항

### 1. 가스비(Gas Fee)는 구매자가 별도로 계산하여 포함해야 합니다

암호화폐 결제는 구매자가 청구 금액 외에 네트워크 수수료(가스비)를 직접 계산하여 함께 전송해야 합니다. 구매자가 가스비를 누락하지 않도록 명확히 고지하는 것을 권장합니다.

가스비는 네트워크에 따라 변동될 수 있습니다.

가스비를 계산하지 않고 입금하실 경우, 실제 청구 금액보다 적은 금액이 입금되어 결제 미완료(Short) 상태로 처리될 수 있습니다.

Short 상태가 되면 정상적으로 결제가 확인되지 않으므로, 지갑/거래소에서 제공하는 가스비 예상치를 확인한 후 여유를 두고 전송해 주시기 바랍니다.

### 2. 청구 금액보다 많이 송금한 경우(Overpaid) 처리 안내

청구된 금액보다 더 많은 금액이 송금된 경우 결제 자체는 정상 처리되며, 초과된 금액은 Triple-A를 통해 별도 환불이 필요합니다.

초과 금액 환불 시에도 온체인 트랜잭션이 발생하므로, 환불 과정에서 발생하는 네트워크 수수료가 환불 금액에서 차감된 후 구매자에게 지급됩니다.

환불 요청 금액이 네트워크 수수료보다 적은 경우, 환불이 진행되지 않을 수 있습니다.

따라서 결제 시 청구 금액과 가스비를 정확히 확인하여 송금해 주시기 바랍니다.

### 3. 잘못된 네트워크 선택 또는 주소 오입력 시 자금 복구가 불가능합니다

블록체인 특성상 잘못 전송된 자금은 추적 및 복구가 불가능합니다. 구매자가 아래와 같은 실수를 하지 않도록 명확히 고지하는 것을 권장합니다.

- 네트워크 선택 오류: 동일한 코인이라도 지원 네트워크(예: TRC20, ERC20 등)가 다르면 송금이 실패하거나 자금이 유실될 수 있습니다.
- 수신 주소 오입력: 주소를 한 글자라도 잘못 입력하면 자금 복구가 불가능합니다.
