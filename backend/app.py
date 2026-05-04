from flask import Flask, request, jsonify
from flask_cors import CORS
from allocation import allocate_students
import smtplib
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

GMAIL_USER = os.getenv("GMAIL_USER")
GMAIL_APP_PASSWORD = os.getenv("GMAIL_APP_PASSWORD")

@app.route("/allocate", methods=["POST"])
def allocate():
    data = request.json
    students = data["students"]
    internships = data["internships"]

    results = allocate_students(students, internships)

    return jsonify({"allocations": results})

@app.route("/send-email", methods=["POST"])
def send_email():
    try:
        data = request.json
        to_addr = data.get("to")
        subject = data.get("subject", "AllocateAI Notification")
        body = data.get("body", "")

        if not to_addr:
            return jsonify({"error": "Missing 'to' address"}), 400

        msg = MIMEMultipart("alternative")
        msg["Subject"] = subject
        msg["From"] = GMAIL_USER
        msg["To"] = to_addr

        # Plain text fallback
        text_part = MIMEText(body, "plain")

        # HTML version
        html_body = f"""
        <html>
        <body style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: auto; padding: 24px;">
            <div style="background: linear-gradient(135deg, #1d4ed8, #4f46e5); padding: 32px; border-radius: 12px 12px 0 0; text-align: center;">
                <h1 style="color: white; margin: 0; font-size: 24px;">AllocateAI</h1>
                <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0;">Internship Placement Platform</p>
            </div>
            <div style="background: #f9fafb; padding: 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb;">
                {body.replace(chr(10), '<br/>')}
                <br/><br/>
                <p style="color: #6b7280; font-size: 13px;">This is an automated message from AllocateAI. Please do not reply to this email.</p>
            </div>
        </body>
        </html>
        """
        html_part = MIMEText(html_body, "html")

        msg.attach(text_part)
        msg.attach(html_part)

        # Send via Gmail SMTP
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(GMAIL_USER, GMAIL_APP_PASSWORD)
            server.sendmail(GMAIL_USER, to_addr, msg.as_string())

        return jsonify({"success": True, "message": f"Email sent to {to_addr}"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)