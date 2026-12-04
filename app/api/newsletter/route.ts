import { submit } from "@/lib/forms";
export function POST(req: Request) {
  return submit("newsletter", req);
}
