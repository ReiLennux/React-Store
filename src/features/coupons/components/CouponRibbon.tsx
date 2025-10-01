import { useEffect, useState } from "react";
import { useGet } from "../hooks/useCoupons";
import { CouponsResponseDto } from "../types/coupons.types";
import { CopyIcon, CheckIcon, InfoIcon, XIcon } from "lucide-react";

const COLORS = [
  "bg-blue-400",
  "bg-green-400",
  "bg-indigo-400",
  "bg-purple-400",
  "bg-pink-400",
  "bg-yellow-400",
  "bg-rose-400",
];

export default function CouponRibbon() {
  const { getCoupons } = useGet();
  const [coupon, setCoupon] = useState<CouponsResponseDto | null>(null);
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(true);
  const [bgColor, setBgColor] = useState("bg-blue-400");

  useEffect(() => {
    const fetchCoupons = async () => {
      const res = await getCoupons();
      if (res?.isSuccess && res.result?.length) {
        const randomCoupon =
          res.result[Math.floor(Math.random() * res.result.length)];
        setCoupon(randomCoupon);
      }
    };

    // Elegir color aleatorio
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    setBgColor(randomColor);

    fetchCoupons();
  }, []);

  const handleCopy = () => {
    if (!coupon) return;
    navigator.clipboard.writeText(coupon.couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (!visible || !coupon) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 ${bgColor} text-white px-4 py-2 flex items-center justify-between shadow-md text-sm`}
    >
      <div className="flex items-center gap-2">
        <span className="font-semibold">Coupon of the day:</span>
        <button
          onClick={handleCopy}
          className="bg-white text-gray-800 font-mono font-bold px-3 py-1 rounded hover:bg-gray-400 transition"
        >
          {coupon.couponCode}
        </button>
        {copied ? (
          <CheckIcon className="w-4 h-4 text-green-400" />
        ) : (
          <CopyIcon className="w-4 h-4 text-white opacity-70" />
        )}
      </div>

      <div className="flex items-center gap-3 text-white/90">
        <div className="flex items-center gap-1">
          <InfoIcon className="w-4 h-4" />
          <span>
            {coupon.discount}
            {coupon.AmountType === "PERCENT" ? "%" : "$"} off
            up to ${coupon.minAmount} amount
          </span>
        </div>

        <button
          onClick={() => setVisible(false)}
          aria-label="Cerrar banner"
          className="text-white hover:text-red-200 transition p-1"
        >
          <XIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
