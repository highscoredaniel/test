import { NextRequest, NextResponse } from "next/server";

const TOSS_SECRET_KEY =
  process.env.TOSS_SECRET_KEY ?? "test_sk_zXLkKEypNArWmo50nX3lmeaxYG5R";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { paymentKey, orderId, amount } = body;

    if (!paymentKey || !orderId || !amount) {
      return NextResponse.json(
        { message: "필수 파라미터가 누락되었습니다." },
        { status: 400 }
      );
    }

    const encryptedSecretKey =
      "Basic " + Buffer.from(TOSS_SECRET_KEY + ":").toString("base64");

    const response = await fetch(
      "https://api.tosspayments.com/v1/payments/confirm",
      {
        method: "POST",
        headers: {
          Authorization: encryptedSecretKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ paymentKey, orderId, amount }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: data.message ?? "결제 승인에 실패했습니다." },
        { status: response.status }
      );
    }

    // 실제 서비스에서는 여기서 DB에 주문 저장
    // await saveOrder({ orderId, paymentKey, amount, status: "DONE", ...data });

    return NextResponse.json({ success: true, data });
  } catch {
    return NextResponse.json(
      { message: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
