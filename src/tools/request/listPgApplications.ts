import z from "zod";
import { ONBOARDING_SERVICE_URL } from "../../url.ts";
import type { Result } from "../utils/result.ts";
import { USER_AGENT } from "../utils/userAgent.ts";

const ListPgApplicationsResponse = z.object({
  applications: z.array(
    z.object({
      store_id: z.string().nullable().optional(),
      pg_company: z.string(),
      methods: z.array(z.string()),
      status_category: z.string(),
      status_detail: z.string(),
      is_cancelable: z.boolean(),
      created: z.string(),
      modified: z.string(),
    }),
  ),
});

type ListPgApplicationsResponse = z.infer<typeof ListPgApplicationsResponse>;

export async function listPgApplications({
  authorization,
}: {
  authorization: string;
}): Promise<Result<ListPgApplicationsResponse>> {
  try {
    const response = await fetch(
      new URL("/console/applications", ONBOARDING_SERVICE_URL),
      {
        method: "GET",
        headers: { Authorization: authorization, "User-Agent": USER_AGENT },
      },
    );
    if (!response.ok) {
      return {
        type: "error",
        data: {
          message: "전자결제 신청 내역을 가져오지 못했습니다.",
          status: response.status,
        },
      };
    }
    return {
      type: "success",
      data: await ListPgApplicationsResponse.parseAsync(await response.json()),
    };
  } catch {
    return {
      type: "error",
      data: { message: "알 수 없는 오류가 발생했습니다." },
    };
  }
}
