import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const dynamic = "force-dynamic";

/** Guest enquiry → inbox (CRM path). Complements WhatsApp redirect on the form. */
export async function POST(request: Request) {
  try {
    const data = await request.json();
    const {
      name = "",
      phone = "",
      email = "",
      preference = "",
      enquiryType = "",
      date = "",
      checkout = "",
      description = "",
      referralSource = "",
      pagePath = "",
      leadTag = "",
      projectType = "",
      plotLocation = "",
      plotSize = "",
      budget = "",
      startTimeline = "",
    } = data;

    const isAuditTest =
      typeof description === "string" &&
      /TEST\s*[–—-]\s*audit/i.test(description);

    const isConstructionLead =
      leadTag === "Construction Lead" ||
      enquiryType === "Construction Lead" ||
      preference === "Construction Lead";

    const emailSubject = isAuditTest
      ? `[AUDIT TEST] Enquiry from ${name || "unknown"}`
      : isConstructionLead
        ? `[Construction Lead] ${name || "Guest"} — ${projectType || "Construction"}`
        : `Website Enquiry from ${name || "Guest"} — ${preference || enquiryType || "General"}`;

    const constructionFields = isConstructionLead
      ? `
        <p><strong>Lead tag:</strong> Construction Lead</p>
        <p><strong>Project type:</strong> ${projectType || "Not specified"}</p>
        <p><strong>Plot location:</strong> ${plotLocation || "Not specified"}</p>
        <p><strong>Plot size (sq.ft):</strong> ${plotSize || "Not specified"}</p>
        <p><strong>Approx. budget:</strong> ${budget || "Not specified"}</p>
        <p><strong>Start timeline:</strong> ${startTimeline || "Not specified"}</p>
      `
      : `
        <p><strong>Enquiry type:</strong> ${enquiryType || "Not specified"}</p>
        <p><strong>Preference / property:</strong> ${preference || "Not specified"}</p>
        <p><strong>Check-in / date:</strong> ${date || "Not specified"}</p>
        <p><strong>Check-out:</strong> ${checkout || "Not specified"}</p>
      `;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #C9A84C;">
        <h2 style="color: #C9A84C; border-bottom: 1px solid #eee; padding-bottom: 10px;">
          ${isAuditTest ? "AUDIT TEST — please ignore" : isConstructionLead ? "Construction Lead — REUNION" : "Website Enquiry — REUNION"}
        </h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${constructionFields}
        <p><strong>Referral:</strong> ${referralSource || "Not specified"}</p>
        <p><strong>Page:</strong> ${pagePath || "Not specified"}</p>
        <p><strong>Message:</strong></p>
        <blockquote style="background: #f9f9f9; border-left: 3px solid #C9A84C; margin: 10px 0; padding: 10px;">
          ${description || "None"}
        </blockquote>
      </div>
    `;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER || process.env.EMAIL_USER || "support@reunionglobal.in",
        pass: process.env.SMTP_PASS || process.env.EMAIL_PASS || "",
      },
    });

    const to = process.env.ENQUIRY_EMAIL || process.env.PARTNER_EMAIL || "support@reunionglobal.in";

    if (process.env.SMTP_PASS || process.env.EMAIL_PASS) {
      await transporter.sendMail({
        from: `"Reunion Enquiry" <${process.env.SMTP_USER || "support@reunionglobal.in"}>`,
        to,
        subject: emailSubject,
        html: htmlContent,
        replyTo: email || undefined,
      });
    } else {
      console.log("Enquiry received (set SMTP_PASS to enable live delivery):", data);
    }

    return NextResponse.json({ success: true, auditTest: isAuditTest });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Error sending enquiry email:", errMessage);
    return NextResponse.json({ success: false, error: errMessage }, { status: 500 });
  }
}
