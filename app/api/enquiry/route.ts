import { NextResponse } from "next/server";
import { coimbatoreContact, defaultContact, isReady } from "@/lib/siteConfig";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let name = "";
    let phone = "";
    let service = "";
    let area = "";
    let message = "";
    let utmSource = "";
    let utmCampaign = "";

    if (contentType.includes("application/json")) {
      const body = await request.json();
      name = body.name || "";
      phone = body.phone || "";
      service = body.service || "";
      area = body.area || "";
      message = body.message || "";
      utmSource = body.utm_source || "";
      utmCampaign = body.utm_campaign || "";
    } else {
      const formData = await request.formData();
      name = (formData.get("name") as string) || "";
      phone = (formData.get("phone") as string) || "";
      service = (formData.get("service") as string) || "";
      area = (formData.get("area") as string) || "";
      message = (formData.get("message") as string) || "";
      utmSource = (formData.get("utm_source") as string) || "";
      utmCampaign = (formData.get("utm_campaign") as string) || "";
    }

    // Determine WhatsApp number
    const activeWhatsapp = isReady(coimbatoreContact.whatsapp)
      ? coimbatoreContact.whatsapp
      : defaultContact.whatsapp;

    // Log the lead server-side for audit trail
    console.log("[NEW ENQUIRY RECEIVED]", {
      timestamp: new Date().toISOString(),
      name,
      phone,
      service,
      area,
      message,
      utmSource,
      utmCampaign,
    });

    const text =
      `*New Safety Net Enquiry*\n\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      `*Service:* ${service}\n` +
      (area ? `*Area/Locality:* ${area}\n` : "") +
      (message ? `*Message:* ${message}\n` : "") +
      (utmSource ? `*Source:* ${utmSource} (${utmCampaign})\n` : "");

    const whatsappUrl = `https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(text)}`;

    // If submitted via standard form action (non-AJAX)
    if (!contentType.includes("application/json") && !request.headers.get("accept")?.includes("application/json")) {
      return NextResponse.redirect(whatsappUrl, { status: 303 });
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry received successfully. Our team will contact you shortly.",
      whatsappUrl,
    });
  } catch (error) {
    console.error("[ENQUIRY ERROR]", error);
    return NextResponse.json(
      { success: false, error: "Failed to process enquiry." },
      { status: 500 }
    );
  }
}
