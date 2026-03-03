import { NextResponse } from "next/server";
import type { BookingRequestPayload } from "@/types/domain";

function validatePayload(payload: BookingRequestPayload) {
  if (!payload.name || !payload.phone || !payload.city) {
    return "姓名、手机号和上门城市为必填项。";
  }
  if (!/^1[3-9]\d{9}$/.test(payload.phone)) {
    return "手机号格式看起来不太正确，请确认后重新填写。";
  }
  return null;
}

export async function POST(request: Request) {
  const payload = (await request.json()) as BookingRequestPayload;

  const error = validatePayload(payload);
  if (error) {
    return NextResponse.json({ ok: false, message: error }, { status: 400 });
  }

  // 占位：在真实环境中，可以在这里调用邮件服务或写入数据库/CRM。
  console.log("New booking request:", payload);

  return NextResponse.json({ ok: true }, { status: 200 });
}

