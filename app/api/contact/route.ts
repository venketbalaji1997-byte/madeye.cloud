import { submitContact } from "@/lib/contact-delivery";

export function POST(request: Request) {
  const url = new URL(request.url);
  const host = request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto") === "https" ? "https:" : url.protocol;
  const origin = host ? `${protocol}//${host}` : url.origin;
  return submitContact(request, process.env.CONTACT_EMAIL, origin);
}
