import crypto from "crypto";

const DUITKU_MERCHANT_CODE = process.env.DUITKU_MERCHANT_CODE || "";
const DUITKU_API_KEY = process.env.DUITKU_API_KEY || "";
const IS_SANDBOX = process.env.DUITKU_IS_SANDBOX === "true";

const BASE_URL = IS_SANDBOX
  ? "https://sandbox.duitku.com/webapi/api/merchant/v2/inquiry"
  : "https://passport.duitku.com/webapi/api/merchant/v2/inquiry";

export type DuitkuItem = {
  name: string;
  price: number;
  quantity: number;
};

export type DuitkuCustomerDetail = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
};

export function createSignature(orderId: string, amount: number) {
  const data = DUITKU_MERCHANT_CODE + orderId + amount + DUITKU_API_KEY;
  return crypto.createHash("md5").update(data).digest("hex");
}

export function createCallbackSignature(amount: number, orderId: string) {
  const data = DUITKU_MERCHANT_CODE + amount + orderId + DUITKU_API_KEY;
  return crypto.createHash("md5").update(data).digest("hex");
}

export async function requestDuitkuTransaction(params: {
  orderId: string;
  amount: number;
  productDetails: string;
  email: string;
  customerDetail: DuitkuCustomerDetail;
  itemDetails: DuitkuItem[];
  callbackUrl: string;
  returnUrl: string;
  paymentMethod?: string;
}) {
  const signature = createSignature(params.orderId, params.amount);

  const body = {
    merchantCode: DUITKU_MERCHANT_CODE,
    paymentAmount: params.amount,
    merchantOrderId: params.orderId,
    productDetails: params.productDetails,
    email: params.email,
    customerDetail: params.customerDetail,
    itemDetails: params.itemDetails,
    callbackUrl: params.callbackUrl,
    returnUrl: params.returnUrl,
    signature: signature,
    paymentMethod: params.paymentMethod,
    expiryPeriod: 1440, // 24 hours
  };

  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok || data.statusCode !== "00") {
    throw new Error(data.statusMessage || "Gagal membuat transaksi Duitku");
  }

  return data; // { paymentUrl, reference, statusCode, statusMessage }
}
