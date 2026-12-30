import type { ToolCallback } from "@modelcontextprotocol/sdk/server/mcp.js";
import z from "zod";
import { listPgApplications } from "./request/listPgApplications.ts";
import { filterFields } from "./utils/filterFields.ts";
import { getToken, type TokenProvider } from "./utils/key.ts";
import { toolErrorResult } from "./utils/result.ts";

export const name = "listPgApplications";

const Application = z
  .object({
    storeId: z
      .string()
      .describe("신청한 상점아이디. 상점이 지정되지 않은 신청이면 없습니다."),
    pg: z.string().describe("PG사"),
    methods: z
      .array(z.string())
      .describe(
        "신청한 결제수단. 접미사는 GENERAL 일반결제, SUBSCRIBE 정기결제, KEYIN 수기결제를 뜻합니다.",
      ),
    status: z.string().describe("신청 상태"),
    statusDetail: z
      .string()
      .describe(
        "상세 상태. 'PG사 신청서 작성 대기중'이면 신청 후 발송된 메일 또는 SMS의 링크에서 PG사 신청서를 작성해야 합니다.",
      ),
    isCancelable: z
      .boolean()
      .describe("고객사가 콘솔에서 직접 신청을 취소할 수 있는지 여부"),
    createdAt: z.string().describe("신청 시각"),
    modifiedAt: z.string().describe("마지막 수정 시각"),
  })
  .partial();
type Application = z.infer<typeof Application>;

const InputSchema = z.object({
  fields: Application.keyof()
    .array()
    .describe("결과로 받을 전자결제 신청 정보 목록"),
});
const OutputSchema = z.object({
  items: Application.array().describe("조회된 전자결제 신청 목록"),
});

export const config = {
  title: "전자결제 신청 내역 조회",
  description:
    "고객사가 포트원 콘솔에서 신청한 전자결제(PG) 계약 건과 진행 상태를 가져옵니다. 신청 상태, 심사 진행, 계약 완료 여부를 물을 때 사용합니다.",
  inputSchema: InputSchema.shape,
  outputSchema: OutputSchema.shape,
};

const statusLabels: Record<string, string> = {
  PROGRESSING: "진행 중",
  COMPLETED: "계약 완료",
  CANCELED: "계약 취소",
  PENDING: "계약 보류",
  REJECTED: "계약 반려",
};
const detailLabels: Record<string, string> = {
  TO_BE_ACCEPTED: "MID 발급 진행중",
  MID_ISSUANCE_IN_PROGRESS: "MID 발급 진행중",
  WAITING_MERCHANT_PG_APPLICATION_FORM: "PG사 신청서 작성 대기중",
  WAITING_MERCHANT_PG_APPLICATION_FORM_AFTER_RECEPTION:
    "PG사 신청서 작성 대기중",
  MID_ISSUANCE_COMPLETED: "MID 발급 완료",
  PG_RECEPTION_COMPLETED: "PG사 접수 완료",
  LACK_INFORMATION: "정보 부족",
  REQUEST_CONTRACT_PENDING: "계약 보류 요청",
  TEST: "테스트용",
  MERCHANT_WRONG_APPLICATION: "가맹점 오신청",
  MERCHANT_REQUEST: "가맹점 요청",
  MERCHANT_REVIEWING: "가맹점 검토중",
  PG_RECEPTION_NOT_COMPLETED: "PG 미접수",
  LAUNCHING_EXAMINING: "입점 심사중",
  LAUNCHING_EXAMINATION_COMPLETED: "입점 심사 완료",
  REQUEST_MODIFIED_AND_SUPPLEMENTATION_LACK_CONTRACT_DOCUMENTS:
    "미비사항 수정/보완 요청",
  CARD_COMPANY_EXAMINATION_REQUEST: "카드사 심사 요청",
  CARD_COMPANY_EXAMINATION_REQUEST_OR_PROGRESSING: "카드사 심사 요청/진행중",
  PG_CONTRACT_COMPLETED: "PG 계약완료",
  CONTRACT_DELAY_AUTO_CANCELED: "계약 지연 자동 취소",
  PG_USING_WITHDRAW: "PG사 이용 취소(철회)",
  CARD_COMPANY_EXAMINATION_DELAY_AUTO_CANCELED: "카드사 심사 지연 자동취소",
  WRONG_APPLICATION: "잘못된 신청",
  DUPLICATED_APPLICATION: "중복 신청",
  PG_CONTRACT_PENDING_REQUEST: "PG사 계약보류 요청",
  PG_LAUNCHING_IMPOSSIBLE: "PG사 입점불가",
  CARD_COMPANY_EXAMINATION_RETURN: "카드사 심사 반송",
  CARD_COMPANY_WITHDRAW: "카드사 해지",
  SERVICE_OPEN: "서비스 오픈",
  SERVICE_WITHDRAWAL: "서비스 탈퇴",
  ETC: "기타 사유",
  CANCELLED_BY_MERCHANT: "고객사 취소",
  SOME_CARD_COMPANIES_WITHDRAW: "일부 카드사 해지",
  SOME_CARD_COMPANIES_EXAMINATION_RETURN: "일부 카드사 심사 반송",
  CARD_COMPANY_EXAMINATION_COMPLETED: "카드사 심사 완료",
  SOME_CARD_COMPANIES_EXAMINATION_COMPLETED: "일부 카드사 심사완료",
  CARD_COMPANY_REEXAMINATION: "카드사 재심사중",
  CARD_COMPANY_EXAMINATION_PROGRESSING: "카드사 심사 진행중",
  CONTRACT_RECEPTION: "계약서 접수",
  LACK_CONTRACT_DOCUMENTS: "계약 관련 서류 미비",
  GUARANTEE_INSURANCE_REGISTER_REQUEST: "보증 보험 가입 요청",
  GUARANTEE_INSURANCE_REGISTER_COMPLETED: "보증 보험 가입 완료",
  REGISTER_FEE_REQUEST: "가입비 납부 요청",
  REGISTER_FEE_COMPLETED: "가입비 납부 완료",
  HOMEPAGE_MODIFIED: "홈페이지 수정",
  PG_CHANGED: "PG사 변경",
  MERCHANT_DIRECT_CANCEL: "가맹점 직접취소",
  API_CONTRACT_STATUS: "PG사 API 계약 진행중",
  DUPLICATED_RECEPTION: "중복 접수",
  INTEGRATION_INFO_ISSEUED: "연동 정보 발급",
};

export function init(
  tokenProvider: TokenProvider,
): ToolCallback<typeof config.inputSchema> {
  return async ({ fields }) => {
    const token = await getToken(tokenProvider);
    if (token.type === "error") return toolErrorResult(token);
    const list = await listPgApplications({ authorization: token.data });
    if (list.type === "error") return toolErrorResult(list);
    const items: Application[] = list.data.applications.map((application) => {
      const statusDetail = Object.hasOwn(
        detailLabels,
        application.status_detail,
      )
        ? detailLabels[application.status_detail]
        : undefined;
      return filterFields(fields, {
        ...(application.store_id != null && { storeId: application.store_id }),
        pg: application.pg_company,
        methods: application.methods,
        status: Object.hasOwn(statusLabels, application.status_category)
          ? statusLabels[application.status_category]
          : "기타",
        ...(statusDetail !== undefined && { statusDetail }),
        isCancelable: application.is_cancelable,
        createdAt: application.created,
        modifiedAt: application.modified,
      });
    });
    const structuredContent: z.infer<typeof OutputSchema> = { items };
    return {
      content: [
        { type: "text", text: JSON.stringify(structuredContent, null, 2) },
      ],
      structuredContent,
    };
  };
}
