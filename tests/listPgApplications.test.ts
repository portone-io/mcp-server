import { afterEach, describe, expect, it, vi } from "vitest";
import * as listPgApplications from "../src/tools/listPgApplications.ts";
import { TokenProvider } from "../src/tools/utils/key.ts";
import { ONBOARDING_SERVICE_URL } from "../src/url.ts";

const application = {
  store_id: "store-1",
  pg_company: "PG",
  methods: ["CARD_GENERAL"],
  status_category: "PROGRESSING",
  status_detail: "WAITING_MERCHANT_PG_APPLICATION_FORM",
  is_cancelable: true,
  created: "2026-01-01T00:00:00Z",
  modified: "2026-01-02T00:00:00Z",
};

const run = listPgApplications.init(
  new TokenProvider({ staticAccessToken: "test-token" }),
);

afterEach(() => vi.unstubAllGlobals());

describe("listPgApplications", () => {
  it("요청한 필드와 한국어 상태만 반환하고 인증 헤더를 전달한다", async () => {
    const fetch = vi
      .fn()
      .mockResolvedValue(Response.json({ applications: [application] }));
    vi.stubGlobal("fetch", fetch);

    const result = await run(
      { fields: ["pg", "status", "statusDetail"] },
      {} as never,
    );

    expect(result.structuredContent).toEqual({
      items: [
        {
          pg: "PG",
          status: "진행 중",
          statusDetail: "PG사 신청서 작성 대기중",
        },
      ],
    });
    const [url, options] = fetch.mock.calls[0];
    expect(String(url)).toBe(
      new URL("/console/applications", ONBOARDING_SERVICE_URL).toString(),
    );
    expect(new Headers(options.headers).get("Authorization")).toBe(
      "Bearer test-token",
    );
  });

  it("알 수 없는 상태와 상속된 키를 노출하지 않고 null 상점을 생략한다", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        Response.json({
          applications: [
            {
              ...application,
              store_id: null,
              status_category: "UNKNOWN_CATEGORY",
              status_detail: "UNKNOWN_DETAIL",
            },
            { ...application, status_detail: "__proto__" },
          ],
        }),
      ),
    );

    const result = await run(
      { fields: ["storeId", "status", "statusDetail"] },
      {} as never,
    );
    const output = JSON.stringify(result.structuredContent);
    expect(JSON.parse(output)).toEqual({
      items: [{ status: "기타" }, { storeId: "store-1", status: "진행 중" }],
    });
    expect(output).not.toContain("UNKNOWN_CATEGORY");
    expect(output).not.toContain("UNKNOWN_DETAIL");
    expect(output).not.toContain("__proto__");
  });

  it("조회가 거부되면 도구 오류를 반환한다", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(null, { status: 403 })),
    );
    const result = await run({ fields: ["status"] }, {} as never);
    expect(result.isError).toBe(true);
    expect(JSON.stringify(result.content)).toContain("403");
  });

  it("요청 헤더 오류가 나도 토큰을 노출하지 않는다", async () => {
    const result = await listPgApplications.init(
      new TokenProvider({ staticAccessToken: "secret\ntoken" }),
    )({ fields: ["status"] }, {} as never);
    expect(result.isError).toBe(true);
    expect(JSON.stringify(result)).not.toContain("secret");
  });
});
