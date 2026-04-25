import { NextRequest, NextResponse } from "next/server";
import { routes } from "@/lib/constants/routes";
import { withCallbackUrl } from "@/lib/utils/callback-url";
import { sessionRefreshTokenKey } from "@/modules/auth/session";

type MiddlewareHandler = (request: NextRequest) => Promise<Response>;

export function withAuthGuardProxy(
  handler: MiddlewareHandler,
): MiddlewareHandler {
  return async (request) => {
    const pathname = new URL(request.url).pathname;

    const refreshToken = request.cookies.get(sessionRefreshTokenKey)?.value;

    if (!refreshToken && !pathname.startsWith(routes.auth.index + "/"))
      return NextResponse.redirect(
        new URL(
          withCallbackUrl(routes.auth.signIn.index, pathname),
          request.url,
        ),
      );
    if (refreshToken && pathname.startsWith(routes.auth.index)) {
      return NextResponse.redirect(new URL(routes.dashboard, request.url));
    }

    return handler(request);
  };
}
