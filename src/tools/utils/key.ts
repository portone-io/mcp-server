import { getQuery, H3, serve } from "h3";
import open from "open";
import { match } from "ts-pattern";
import { z } from "zod";
import { CONSOLE_URL, MERCHANT_SERVICE_URL } from "../../url.ts";
import type { Result } from "./result.ts";

const OAUTH_CLIENT_ID = "MCP";
const OAUTH_TIMEOUT_MILLIS = 5 * 60 * 1000; // 5분

/** 정적 토큰의 기본 토큰 타입. */
const DEFAULT_TOKEN_TYPE = "Bearer";

export interface TokenProviderOptions {
  /**
   * 외부에서 발급한 정적(비대화형) 액세스 토큰.
   * 설정되면 브라우저를 통한 OAuth 로그인 플로우를 건너뛰고,
   * 이 토큰을 그대로 Authorization 헤더로 사용합니다.
   * 서버 환경 등 브라우저 로그인이 불가능한 곳에서 사용합니다.
   * 토큰의 발급/갱신/수명 관리는 외부 시스템의 책임입니다.
   */
  staticAccessToken?: string | null;
  /** 정적 토큰의 토큰 타입. 기본값은 "Bearer". */
  staticTokenType?: string | null;
}

type Token = {
  access: string;
  refresh: string;
  refreshAt: number;
  expiresAt: number;
  tokenType: string;
};

type TokenStateAuthorized = {
  state: "authorized";
  authorization: string;
};

type TokenStateLoginRequired = {
  state: "loginRequired";
  url: URL;
};

type TokenState = TokenStateAuthorized | TokenStateLoginRequired;

const OAuthTokenResponse = z.object({
  access_token: z.string(),
  token_type: z.string(),
  expires_in: z.number(),
  scope: z.array(z.string()),
  refresh_token: z.string(),
});

export class OAuthError extends Error {}

export class TokenProvider {
  private readonly app = new H3().get("/oauth/mcp", async (event) => {
    const query = getQuery(event);
    const { code, error, error_description: errorDescription } = query;
    if (typeof code !== "string") {
      const message = errorDescription == null ? error : errorDescription;
      return `OAuth Error: ${message}`;
    }
    try {
      this.token = await this.exchangeAuthorizationCode(code);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Internal Server Error";
      return new Response(message, {
        status: 500,
      });
    }
    return `<!DOCTYPE html>
<html lang="en">
  <head><meta charset='utf-8'><script>window.close()</script></head>
  <body>Authorization complete. You may close this window.</body>
</html>
`;
  });
  serverController: AbortController | null = null;
  token: Token | null = null;
  codeVerifier: string | null = null;
  private readonly staticAuthorization: string | null;

  constructor(options: TokenProviderOptions = {}) {
    const rawToken = options.staticAccessToken?.trim();
    if (rawToken) {
      const tokenType = options.staticTokenType?.trim() || DEFAULT_TOKEN_TYPE;
      this.staticAuthorization = `${tokenType} ${rawToken}`;
    } else {
      this.staticAuthorization = null;
    }
  }

  /** 정적 토큰 모드 여부. true 이면 대화형 OAuth 로그인을 사용하지 않습니다. */
  get usesStaticToken(): boolean {
    return this.staticAuthorization !== null;
  }

  launchRefresher() {
    // 정적 토큰 모드에서는 외부 시스템이 토큰 수명을 관리하므로 리프레시하지 않습니다.
    if (this.staticAuthorization !== null) {
      return;
    }
    setInterval(async () => {
      if (this.token !== null && Date.now() >= this.token.refreshAt) {
        try {
          this.token = await this.refresh(this.token.refresh);
        } catch (e) {
          console.error(e);
          this.token = null;
        }
      }
    }, 10 * 1000).unref();
  }

  async exchangeAuthorizationCode(code: string): Promise<Token> {
    const res = await fetch(new URL("/oauth/token", MERCHANT_SERVICE_URL), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: OAUTH_CLIENT_ID,
        grant_type: "authorization_code",
        code,
        code_verifier: this.codeVerifier,
      }),
    });
    if (!res.ok) {
      throw new OAuthError(
        `server returned status: ${res.status} ${await res.text()}`,
      );
    }
    try {
      const text = await res.text();
      const response = await OAuthTokenResponse.parseAsync(JSON.parse(text));
      const now = Date.now();
      this.serverController?.abort();
      this.serverController = null;
      return {
        access: response.access_token,
        refresh: response.refresh_token,
        refreshAt: now + 60_000,
        expiresAt: now + response.expires_in * 1000,
        tokenType: response.token_type,
      };
    } catch (error) {
      throw new OAuthError("Invalid server response", { cause: error });
    }
  }

  async refresh(refreshToken: string): Promise<Token> {
    const res = await fetch(new URL("/oauth/token", MERCHANT_SERVICE_URL), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: OAUTH_CLIENT_ID,
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
    });
    if (!res.ok) {
      throw new OAuthError(`server returned status: ${res.status}`);
    }
    try {
      const text = await res.text();
      const response = await OAuthTokenResponse.parseAsync(JSON.parse(text));
      const now = Date.now();
      return {
        access: response.access_token,
        refresh: response.refresh_token,
        refreshAt: now + 60_000,
        expiresAt: now + response.expires_in * 1000,
        tokenType: response.token_type,
      };
    } catch (error) {
      throw new OAuthError("Invalid server response", { cause: error });
    }
  }

  async getToken(): Promise<TokenState> {
    if (this.staticAuthorization !== null) {
      return {
        state: "authorized",
        authorization: this.staticAuthorization,
      };
    }
    if (this.token === null || Date.now() >= this.token.expiresAt) {
      this.serverController?.abort();
      this.serverController = new AbortController();
      const serverTimeout = setTimeout(() => {
        this.serverController?.abort();
        this.serverController = null;
      }, OAUTH_TIMEOUT_MILLIS);
      this.serverController.signal.addEventListener("abort", () => {
        clearTimeout(serverTimeout);
      });
      serve(this.app, {
        port: 1270,
        silent: true,
        node: {
          signal: this.serverController.signal,
        },
      });
      this.codeVerifier = crypto
        .getRandomValues(Buffer.alloc(32))
        .toString("base64url");
      const codeChallenge = Buffer.from(
        await crypto.subtle.digest(
          "SHA-256",
          Buffer.from(this.codeVerifier, "ascii"),
        ),
      ).toString("base64url");

      const url = new URL("/oauth/authorize", CONSOLE_URL);
      url.searchParams.set("client_id", OAUTH_CLIENT_ID);
      url.searchParams.set("redirect_uri", "http://127.0.0.1:1270/oauth/mcp");
      url.searchParams.set("response_type", "code");
      url.searchParams.set(
        "scope",
        [
          "HOME_AND_REPORT",
          "CHANNEL_READ",
          "CHANNEL_UPDATE",
          "STORE_READ",
          "MERCHANT_READ",
          // 거래대사(getReconciliationsByFilter / getSettlementSummaries /
          // getSettlementStatistics) 조회는 위 기존 스코프로 게이트웨이 접근이
          // 가능함을 실환경에서 확인했습니다. 별도 스코프는 필요하지 않습니다.
        ].join(" "),
      );
      url.searchParams.set("code_challenge", codeChallenge);
      url.searchParams.set("code_challenge_method", "S256");

      await open(url.toString());
      return {
        state: "loginRequired",
        url,
      };
    } else {
      return {
        state: "authorized",
        authorization: `${this.token.tokenType} ${this.token.access}`,
      };
    }
  }
}

export async function getToken(
  tokenProvider: TokenProvider,
): Promise<Result<string>> {
  const state = await tokenProvider.getToken();
  return match(state)
    .returnType<Result<string>>()
    .with(
      {
        state: "loginRequired",
      },
      ({ url }) => ({
        type: "error",
        data: {
          message: `로그인이 필요합니다. 브라우저에서 로그인을 진행해주세요. 브라우저가 열리지 않으면 ${url} 에 직접 접속해서 로그인을 진행해주세요.`,
        },
      }),
    )
    .with(
      {
        state: "authorized",
      },
      ({ authorization }) => ({
        type: "success",
        data: authorization,
      }),
    )
    .exhaustive();
}
