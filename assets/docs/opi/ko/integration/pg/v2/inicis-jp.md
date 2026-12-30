---
title: KG이니시스 일본결제
description: KG이니시스 일본결제 연동 방법을 안내합니다.
targetVersions:
  - v2
targetPg: inicis_jp
---

## 가능한 결제 수단

- **결제창 일반 결제**

  `payMethod` 파라미터를 결제 수단에 따라 아래와 같이 설정해야 합니다.

  - 카드 : `CARD`
  - 편의점결제 : `CONVENIENCE_STORE`
  - 간편결제 : `EASY_PAY`

## SDK 결제 요청하기

결제 요청 시에는 `requestPayment` 함수를 호출해야 합니다.
`channelKey`파라미터에 결제 채널 연동 후 생성된 채널 키값을 지정하여 KG이니시스 채널 사용을 명시해주세요.

KG이니시스 일본결제 기준으로 작성한 예시 코드는 아래와 같습니다.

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
    totalAmount: 10,
    currency: "CURRENCY_JPY",
    payMethod: "CARD",
    customer: {
      fullName: "matt",
      firstNameKana: "マット",
      lastNameKana: "デイモン",
      phoneNumber: "01012341234",
      email: "test@portone.io",
    },
    storeDetails: {
      storeName: "韓国ストア",
      storeNameShort: "ストア",
      storeNameEn: "Kankoku Store",
      storeNameKana: "カンコクストア",
      contactName: "contact",
      email: "store@portone.io",
      phoneNumber: "3712345678",
      openingHours: {
        open: "00:00",
        close: "23:00",
      },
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

  KG이니시스 일본결제는 `JPY`만 지원합니다.

- payMethod: string

  **결제수단 구분코드**

  PG사별 지원되는 결제수단이 모두 상이합니다.

  [각 PG사별 결제 연동 가이드](https://developers.portone.io/opi/ko/integration/pg/v2/readme?v=v2)를 참고하세요

  KG이니시스 일본결제에서 지원하는 결제수단은 아래와 같습니다.
  - 카드: `CARD`
  - 편의점 결제: `CONVENIENCE_STORE`
  - 간편결제: `EASY_PAY`

- card?: object

  **카드 결제 설정**

  - installment?: object

    **할부 설정**

    KG이니시스 일본결제는 3, 5, 6, 10, 12개월 할부만 지원합니다.
    예를 들어 구매자가 3개월과 6개월 중 선택하도록 하려면 `monthOption`에 `{ availableMonthList: [3, 6] }`을 지정합니다.

    - monthOption?: object

      **할부 개월 수 설정**

      `fixedMonth`와 `availableMonthList` 중 하나만 입력합니다.

      - fixedMonth?: integer

        **구매자가 선택할 수 없도록 고정된 할부 개월수**

        구매자가 할부 개월 수를 선택할 수 있도록 하려면 `availableMonthList`를 사용해주세요.

        일시불은 `0`으로 설정합니다.
      - availableMonthList?: integer\[]

        **구매자가 선택할 수 있는 할부 개월수 리스트**

        구매자가 할부 개월 수를 선택할 수 없도록 하려면 `fixedMonth`를 사용해주세요.

        목록에 `0`을 포함하면 일시불도 선택할 수 있습니다. 예를 들어 `[0, 2, 3, 4, 5, 6]`이면 일시불과 2\~6개월 할부를 선택할 수 있습니다.

- convenienceStore?: object

  **편의점 결제 설정**

  `payMethod`가 `CONVENIENCE_STORE`일 때 사용합니다.

  - paymentDeadline: object

    **편의점결제 지불기한**

    - validHours?: integer

      **유효 시간 (단위: 시간)**
    - dueDate?: string

      **만료 시각**

      RFC 3339 date-time 형식(예: `2025-01-01T23:59:59+09:00`)으로 입력하며, 시간대를 반드시 포함해야 합니다. 미래 시각만 허용됩니다.

- easyPay?: object

  **간편결제 설정**

  `payMethod`가 `EASY_PAY`일 때 사용합니다.

  - easyPayProvider: string

    **간편결제 UI 직접 호출**

    PG 제휴 간편결제의 UI를 직접 호출하기 위해, 간편결제 서비스를 지정합니다.

- customer?: object

  **구매자 정보**

  - customerId?: string

    **구매자 ID**

    고객사에서 구매자를 식별하기 위해 정한 고유한 ID입니다.

    KG이니시스 SBPS 일본결제에서 필수입니다. 이 경우 30자 이내여야 합니다.
  - fullName?: string

    **구매자 전체 이름**

    `fullName`이 사용되는 PG에서 `fullName`이 없고 `firstName`과 `lastName`이 있는 경우 `{firstName} {lastName}`이 대신 사용됩니다.
    `fullName`과 `firstName`, `lastName`을 모두 입력하면 `fullName`을 사용합니다.

    KG이니시스 일본결제에서는 `fullName` 또는 `firstName`과 `lastName`이 필수입니다. `fullName`이 없으면 `{lastName}{firstName}`을 사용합니다.
  - firstName?: string

    **구매자 성이 아닌 이름**

    `fullName` 없이 `firstName`을 입력하는 경우 `lastName`도 함께 입력해야 합니다.

    `fullName`을 입력하지 않는 경우 `firstName`과 `lastName`이 필수입니다.
  - lastName?: string

    **구매자 성**

    `fullName` 없이 `lastName`을 입력하는 경우 `firstName`도 함께 입력해야 합니다.

    `fullName`을 입력하지 않는 경우 `firstName`과 `lastName`이 필수입니다.
  - firstNameKana?: string

    **구매자 일본어 성이 아닌 이름 후리가나(읽는 법)**

    KG이니시스 JPPG 일본 편의점 결제에서 필수입니다. 최대 20바이트입니다.
  - lastNameKana?: string

    **구매자 일본어 성 후리가나(읽는 법)**

    KG이니시스 JPPG 일본 편의점 결제에서 필수입니다. 최대 20바이트입니다.
  - phoneNumber?: string

    **구매자 휴대전화 번호**
  - email?: string

    **구매자 이메일 주소**

    올바른 형식의 이메일 주소여야 합니다.

- storeDetails?: object

  **상점 정보**

  KG이니시스 일본결제에서는 JPPG(gmoPayment) 결제의 상점 정보로 사용되거나, 편의점 결제 시 영수증 표시 정보로 사용됩니다.

  - storeName?: string

    **상점명**

    KG이니시스 일본결제에서 CBT 유형이 JPPG인 경우 필수입니다.

  - storeNameKana?: string

    **상점명 (후리가나)**

    가타카나만 허용합니다.

    KG이니시스 일본결제에서 CBT 유형이 JPPG인 경우 필수입니다.

  - storeNameEn?: string

    **상점명 (영문)**

    알파벳만 허용합니다.

    KG이니시스 일본결제에서 CBT 유형이 JPPG인 경우 필수입니다.

  - storeNameShort?: string

    **상점명 (약어)**

    KG이니시스 일본결제에서 CBT 유형이 JPPG인 경우 필수입니다.

  - contactName?: string

    **상점 연락처 정보 이름**

    ex: 문의창구, 연락처, 지원창구

    KG이니시스 일본결제에서 CBT 유형이 JPPG인 경우 필수입니다.

  - email?: string

    **이메일**

    KG이니시스 일본결제에서 CBT 유형이 JPPG인 경우 필수입니다.

  - phoneNumber?: string

    **전화번호**

    KG이니시스 일본결제에서 CBT 유형이 JPPG인 경우 필수입니다.

  - openingHours?: object

    **상점 영업시간**

    KG이니시스 일본결제에서 CBT 유형이 JPPG인 경우 필수입니다.

    - open?: string

      **영업 시작 시간**

      `HH:mm` 형식으로 `00:00`부터 `23:59`까지의 값만 허용합니다.
    - close?: string

      **영업 종료 시간**

      `HH:mm` 형식으로 `00:00`부터 `23:59`까지의 값만 허용합니다.

- bypass?: oneof object

  **PG사 결제창 호출 시 PG사로 그대로 bypass할 값들의 모음**

  - inicis_jp?: InicisJp

    [definition link](https://developers.portone.io/schema/browser-sdk.yml#/resources/entity/bypass/payment/InicisJp)

### 유의사항

#### 공통

<details>

<summary>`paymentId` 에는 알파벳 대소문자, 숫자 및 일부 특수문자만 허용됩니다.</summary>

지원되지 않는 언어(ex. 한글) 및 특수문자(ex. `()`) 사용 시 결제가 실패할 수 있습니다.

</details>

<details>

<summary>지원되는 결제창 언어</summary>

이니시스 일본결제 결제창의 언어는 일본어로 고정입니다.

</details>

<details>

<summary>지원되는 결제 통화</summary>

KG이니시스 일본결제의 경우 `JPY`만 지원합니다.

</details>

#### 카드 결제

<details>

<summary>할부 개월 수 옵션은 일부 할부 개월 수만 지원합니다.</summary>

KG이니시스 일본결제 카드 결제 경우 할부개월 수는 3, 5, 6, 10, 12개월만 지원합니다.

</details>

<details>

<summary>이니시스 일본결제에서 지원하지 않는 카드 관련 파라미터</summary>

KG이니시스 일본결제의 경우 아래 파라미터들을 지원하지 않으며, 해당 파라미터들을 설정하더라도 결제 동작에 아무런 영향을 주지 않습니다.

- `cardCompany`: 카드 결제시 사용되는 카드사 코드
- `availableCards`: 노출할 카드사 제어
- `useAppCardOnly`: 앱카드만 허용할지 여부
- `useInstallment`: 할부 사용 여부. (이니시스 일본결제의 경우 `installment` 파라미터로 직접 설정 가능합니다.)
- `useFreeInterestFromMall`: 상점부담무이자 사용 여부. (이니시스 일본결제의 경우 `installment.freeInstallmentPlans` 파라미터로 직접 설정 가능합니다.)

</details>

#### 간편 결제

<details>

<summary>이니시스 일본결제에서 지원하는 간편결제사 종류</summary>

KG이니시스 일본결제의 경우 아래 간편결제사를 지원합니다. `easyPay.easyPayProvider` 파라미터에 아래 리스트 중 원하는 값을 입력하세요.

- 아마존페이: `AMAZONPAY`
- 라쿠텐페이: `RAKUTENPAY`
- Paypay: `PAYPAY`
- dBarai: `DBARAI`
- AuPay: `AUPAY`
- Merpay: `MERPAY`

</details>

<details>

<summary>이니시스 일본결제에서 지원하지 않는 간편결제 관련 파라미터</summary>

이니시스 일본결제의 경우 아래 파라미터들을 지원하지 않으며, 해당 파라미터들을 설정하더라도 결제 동작에 아무런 영향을 주지 않습니다.

- `installment`: 할부 설정
- `useCardPoint`: 카드사 포인트 사용 여부
- `customerIdentifier`: 현금영수증 발행 대상 식별 정보
- `availablePayMethod`: 간편결제 세부 결제수단 지정 렌더링 옵션
- `availableCards`: 결제 수단으로써 사용 허가할 카드사 리스트
- `useInstallment`: 할부 사용 여부. (이니시스 일본결제의 경우 `installment` 파라미터로 직접 설정 가능합니다.)
- `useFreeInterestFromMall`: 상점부담무이자 사용 여부. (이니시스 일본결제의 경우 `installment.freeInstallmentPlans` 파라미터로 직접 설정 가능합니다.)

</details>

#### 편의점결제

<details>

<summary>`convenienceStore.paymentDeadline` 파라미터는 필수로 입력해야 합니다.</summary>

- KG이니시스 일본결제 편의점 결제의 경우 **지불기한인 `convenienceStore.paymentDeadline` 파라미터가 필수**로 입력해야 합니다.
- 지불기한은 최소 1일, 최대 30일까지만 설정 가능합니다.

</details>

<details>

<summary>편의점 결제는 입금 이전에만 취소할 수 있습니다.</summary>

</details>
