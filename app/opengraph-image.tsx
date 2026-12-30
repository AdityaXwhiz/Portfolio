import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Aditya Singh — Full-Stack Developer | AWS Certified Solutions Architect – Associate";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101418",
          color: "#ECEEF0",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #262C33",
            paddingBottom: "24px",
            fontSize: "20px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#9AA3AD",
          }}
        >
          <span>ADITYA SINGH — FULL-STACK DEVELOPER</span>
          <span style={{ color: "#8CA2FF" }}>AWS SAA · CCP</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: "#ECEEF0",
            }}
          >
            I build software that works beyond the interface.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#9AA3AD",
              maxWidth: "880px",
            }}
          >
            Full-Stack Developer · AWS Certified Solutions Architect – Associate · Distributed Systems &amp; k6 Load-Tested Backends
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262C33",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9AA3AD",
          }}
        >
          <span>Bennett University (CGPA 9.04/10) · Greater Noida</span>
          <span style={{ color: "#ECEEF0" }}>Node.js · PostgreSQL · Redis · SQS · AWS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
