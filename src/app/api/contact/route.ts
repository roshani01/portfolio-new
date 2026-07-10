import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Required fields (name, email, message) are missing." },
        { status: 400 }
      );
    }

    // Prepare message payload
    const newMessage = {
      id: Date.now().toString(),
      name,
      email,
      subject: subject || "No Subject",
      message,
      timestamp: new Date().toISOString(),
    };

    // Save to a local flat JSON file inside project's src/data dir to act as backup persistence
    try {
      const dirPath = path.join(process.cwd(), "src", "data");
      const filePath = path.join(dirPath, "messages.json");

      // Ensure directory exists
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }

      let messages = [];
      if (fs.existsSync(filePath)) {
        try {
          const fileContent = fs.readFileSync(filePath, "utf-8");
          messages = JSON.parse(fileContent || "[]");
        } catch (e) {
          console.error("Error reading messages.json backup:", e);
        }
      }

      messages.push(newMessage);
      fs.writeFileSync(filePath, JSON.stringify(messages, null, 2), "utf-8");
    } catch (fsError) {
      console.warn("Could not save to local JSON backup (likely running on a read-only serverless environment):", fsError);
    }

    // Retrieve SMTP variables from environment
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const receiverEmail = process.env.CONTACT_RECEIVER || "roshanim075@gmail.com";

    let emailSent = false;
    let emailError = "";

    // Send email only if SMTP credentials are fully configured
    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: parseInt(smtpPort || "587"),
          secure: smtpPort === "465",
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const mailOptions = {
          from: `"${name} (Portfolio)" <${smtpUser}>`,
          to: receiverEmail,
          replyTo: email,
          subject: `Portfolio Contact: ${subject || "No Subject"}`,
          text: `You received a new message from your portfolio contact form:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || "No Subject"}\n\nMessage:\n${message}`,
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #ddd; border-radius: 8px;">
              <h2 style="color: #06b6d4; border-bottom: 2px solid #06b6d4; padding-bottom: 8px;">New Portfolio Submission</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Subject:</strong> ${subject || "No Subject"}</p>
              <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; margin-top: 15px; border-left: 4px solid #3b82f6;">
                <p style="margin: 0; white-space: pre-wrap;">${message}</p>
              </div>
              <p style="font-size: 10px; color: #888; margin-top: 20px; border-top: 1px solid #eee; padding-top: 10px;">
                Submitted via Roshani Mahajan's Portfolio.
              </p>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
      } catch (err: any) {
        console.error("Nodemailer email dispatch failed:", err);
        emailError = err.message || "Email dispatch failed.";
      }
    } else {
      console.warn("SMTP credentials not set. Submission stored to local messages.json.");
      emailError = "SMTP credentials missing. Stored locally only.";
    }

    if (emailSent) {
      return NextResponse.json(
        { message: "Your message has been sent successfully!" },
        { status: 200 }
      );
    } else {
      // Fallback response when email failed but stored locally
      return NextResponse.json(
        { 
          message: "Message logged locally, but email dispatch failed.", 
          warning: emailError 
        },
        { status: 201 }
      );
    }
  } catch (error) {
    console.error("Contact API route error:", error);
    return NextResponse.json(
      { message: "An internal server error occurred while processing your request." },
      { status: 500 }
    );
  }
}
