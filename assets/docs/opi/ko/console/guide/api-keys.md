---
title: 내 식별코드, API Keys
description: 포트원 V1 고객사 식별코드와 REST API 인증 정보를 확인하는 방법을 안내합니다.
targetVersions:
  - v1
---

## 위치

관리자 콘솔에서 **결제 연동** → **연동 정보** → [식별코드 ・ API Keys](https://admin.portone.io/integration-v2/manage/api-keys)로 이동한 다음 **V1 API**를 선택하세요. 고객사 식별코드와 REST API 인증 정보를 확인할 수 있습니다.

## 고객사 식별 코드

포트원에서 제공하는 모듈을 사용할 때 고객사를 구분하기 위해, 관리자 페이지 가입과 동시에 자동 발급되는 고유한 문자입니다.

[V1 결제 연동 준비하기](https://developers.portone.io/opi/ko/integration/ready/readme?v=v1)

## Rest API Key , API Secret Key

[V1 REST API 레퍼런스](https://developers.portone.io/api/rest-v1/auth?v=v1)

`재발급` 버튼을 통해 api secret key 를 다시 발급받으실 수 있습니다. 해당 기능을 사용하시면 기존 secret 이 무효처리 되므로 확인 후 실행해 주세요.

## 티어코드

하위 상점에 티어코드를 설정한 경우 V1 SDK에서 `IMP.init` 대신 `IMP.agency('고객사 식별코드', '티어코드')`를 호출합니다.

하위 상점을 추가하는 방법은 [상점 계정 관리](https://developers.portone.io/opi/ko/console/guide/account?v=v1)를 참고하세요.
