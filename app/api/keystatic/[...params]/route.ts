import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "@/keystatic.config";

// Created on first request, so the site still builds before the GitHub app secrets exist.
let handler: ReturnType<typeof makeRouteHandler> | undefined;
const get = () => (handler ??= makeRouteHandler({ config }));

export const GET = (req: Request) => get().GET(req);
export const POST = (req: Request) => get().POST(req);
