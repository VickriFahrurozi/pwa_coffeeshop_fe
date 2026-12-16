import { QRCodeSVG } from "qrcode.react";

interface QRCodeProps {
  value: string;
}

export default function QRCode({ value }: QRCodeProps) {
  return (
    <QRCodeSVG
      value={value}
      size={200}
      level="H"
      className="mt-2"
    />
  );
}