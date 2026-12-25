const relay = "https://formsubmit.co/ajax/";
const bodyLimit = 12_000;
const minute = 60_000;
const requestCounts = new Map<string, { expires: number; count: number }>();

function result(status: number, message: string, code?: string) {
  return Response.json({ message, ...(code && { code }) }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function withinRateLimit(key: string) {
  const now = Date.now();
  if (requestCounts.size >= 1_000) {
    for (const [address, window] of requestCounts) {
      if (window.expires <= now) requestCounts.delete(address);
    }
  }
  const window = requestCounts.get(key);
  if (window && window.expires > now) return ++window.count <= 5;
  if (!window && requestCounts.size >= 1_000) return false;
  requestCounts.set(key, { expires: now + minute, count: 1 });
  return true;
}

async function readFields(request: Request): Promise<Record<string, unknown> | null> {
  const body = request.body?.getReader();
  if (!body) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let raw = "";
  try {
    while (true) {
      const { value, done } = await body.read();
      if (done) break;
      size += value.byteLength;
      if (size > bodyLimit) {
        await body.cancel();
        return null;
      }
      raw += decoder.decode(value, { stream: true });
    }
    const parsed: unknown = JSON.parse(raw + decoder.decode());
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : null;
  } catch {
    return null;
  } finally {
    body.releaseLock();
  }
}

export async function submitContact(
  request: Request,
  recipient: string | undefined,
  origin = new URL(request.url).origin,
) {
  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { Allow: "POST", "Cache-Control": "no-store" } });
  }
  if (request.headers.get("origin") !== origin) return result(403, "Submit your enquiry from the contact page.");
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return result(415, "Refresh the page and try again.");
  }

  const fields = await readFields(request);
  if (!fields) return result(400, "Check your enquiry and try again.");
  if (fields.companySite) return result(400, "Check your enquiry and try again.");

  const field = (name: string) => typeof fields[name] === "string" ? fields[name].trim() : "";
  const name = field("name");
  const business = field("business");
  const email = field("email");
  const phone = field("phone");
  const type = field("type");
  const description = field("description");

  if (name.length < 2 || name.length > 100 || business.length < 2 || business.length > 120 ||
      !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email) || email.length > 254 ||
      phone.length > 30 || !type || type.length > 100 ||
      description.length < 10 || description.length > 2000) {
    return result(400, "Check the required fields and enter a project description of at least 10 characters.");
  }

  if (!recipient) return result(503, "Enquiries are temporarily unavailable. Please try again later.");
  const senderAddress = request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!withinRateLimit(senderAddress)) return result(429, "Too many submissions. Please wait a minute and try again.");

  let relayStatus: number | undefined;
  try {
    const response = await fetch(relay + encodeURIComponent(recipient).replace("%40", "@"), {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json", Origin: origin, Referer: origin + "/contact/" },
      redirect: "manual",
      signal: AbortSignal.timeout(12_000),
      body: JSON.stringify({
        name, business, email, phone, "website type": type, message: description,
        _subject: "Website enquiry for Madeye.cloud",
        _replyto: email,
        _captcha: "false",
      }),
    });
    relayStatus = response.status;
    if (!response.ok) {
      console.warn("Contact relay returned HTTP", relayStatus);
      return result(502, "Your enquiry could not be sent. Please try again.");
    }
    const data = await response.json() as { success?: boolean | string; message?: string };
    if (typeof data.message === "string" && /needs activation|activate form|will be actived/i.test(data.message)) {
      return result(503, "Enquiries are temporarily unavailable. Please try again later.", "setup_pending");
    }
    if (data.success === true || data.success === "true") {
      return result(200, "Your enquiry has been sent. Thanks for getting in touch.");
    }
  } catch (error) {
    console.warn("Contact relay request failed", { status: relayStatus, kind: error instanceof Error ? error.name : "unknown" });
    return result(502, "Your enquiry could not be sent. Please try again.");
  }
  console.warn("Contact relay refused a submission", { status: relayStatus });
  return result(502, "Your enquiry could not be sent. Please try again.");
}
