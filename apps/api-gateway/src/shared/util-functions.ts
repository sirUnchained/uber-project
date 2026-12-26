import { HttpException } from "@nestjs/common";

export const rcpToHttpException = (error: unknown): HttpException | undefined => {
    if (!error || typeof error !== "object") return undefined;

    // Some transports nest the payload under `response`
    const payload = (error as any).response
        && typeof (error as any).response === "object"
        ? (error as any).response
        : error;

    const e = payload as Record<string, unknown>;
    const status =
        typeof e.statusCode === "number" ? e.statusCode
            : typeof e.status === "number" ? e.status
                : undefined;

    if (status !== undefined && typeof e.message === "string") {
        return new HttpException(e.message, status);
    }
    return undefined;
}