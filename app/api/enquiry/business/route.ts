import { handleEnquiry } from "@/lib/enquiry-handler";
import { businessEnquirySchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handleEnquiry(req, "business", businessEnquirySchema);
}
