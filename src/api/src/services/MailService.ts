export class MailService {
    public async sendVerificationEmail(toEmail: string, code: string, toName: string): Promise<void> {
        const apiKey: string | undefined = process.env.Hbo_ict_cloud_api_key;
        if (!apiKey) {
            throw new Error("hbo_ict_cloud_api_key is not set in environment variables");
        }

        // Base64-gecodeerde versie van het logo (vervang met jouw logo)
        const logoBase64: string = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";

        const htmlContent: string = `
            <!DOCTYPE html>
            <html lang="nl">    
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>LucaStars - Verificatiecode</title>
                <style>
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        margin: 0;
                        padding: 0;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: #333;
                        line-height: 1.6;
                    }
                    .email-container {
                        max-width: 600px;
                        margin: 40px auto;
                        background: #ffffff;
                        border-radius: 16px;
                        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
                        overflow: hidden;
                    }
                    .email-header {
                        background: linear-gradient(135deg, #3D68F4 0%, #2A44D3 100%);
                        color: #ffffff;
                        text-align: center;
                        padding: 40px 20px;
                        position: relative;
                    }
                    .email-header::before {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="stars" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23stars)"/></svg>');
                        opacity: 0.3;
                    }
                    .email-header img {
                        max-width: 120px;
                        margin-bottom: 15px;
                        border-radius: 8px;
                        position: relative;
                        z-index: 1;
                    }
                    .email-header h1 {
                        margin: 0;
                        font-size: 28px;
                        font-weight: 700;
                        position: relative;
                        z-index: 1;
                        text-shadow: 0 2px 4px rgba(0,0,0,0.2);
                    }
                    .email-body {
                        padding: 40px 30px;
                        text-align: center;
                        background: #ffffff;
                    }
                    .email-body h2 {
                        font-size: 24px;
                        color: #2A44D3;
                        margin-bottom: 10px;
                        font-weight: 600;
                    }
                    .welcome-text {
                        font-size: 16px;
                        color: #666;
                        margin-bottom: 30px;
                        line-height: 1.8;
                    }
                    .verification-section {
                        background: linear-gradient(135deg, #f7f9ff 0%, #e8f0ff 100%);
                        border-radius: 12px;
                        padding: 30px;
                        margin: 30px 0;
                        border: 2px solid #e0ebff;
                    }
                    .verification-code {
                        font-size: 42px;
                        font-weight: 800;
                        color: #2A44D3;
                        margin: 20px 0;
                        display: inline-block;
                        padding: 15px 30px;
                        border: 3px dashed #3D68F4;
                        border-radius: 12px;
                        background: #ffffff;
                        letter-spacing: 8px;
                        box-shadow: 0 4px 12px rgba(61, 104, 244, 0.2);
                        transition: all 0.3s ease;
                    }
                    .code-instruction {
                        font-size: 14px;
                        color: #888;
                        margin-top: 15px;
                        font-style: italic;
                    }
                    .security-notice {
                        background: #fff3cd;
                        border: 1px solid #ffeaa7;
                        border-radius: 8px;
                        padding: 15px;
                        margin: 25px 0;
                        font-size: 14px;
                        color: #856404;
                    }
                    .email-footer {
                        background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
                        text-align: center;
                        padding: 30px 20px;
                        font-size: 13px;
                        color: #666;
                        border-top: 1px solid #e0ebff;
                    }
                    .email-footer a {
                        color: #3D68F4;
                        text-decoration: none;
                        font-weight: 600;
                        transition: color 0.3s ease;
                    }
                    .email-footer a:hover {
                        color: #2A44D3;
                        text-decoration: underline;
                    }
                    .social-links {
                        margin-top: 20px;
                    }
                    .social-links a {
                        display: inline-block;
                        margin: 0 10px;
                        padding: 8px;
                        background: #3D68F4;
                        color: white;
                        border-radius: 50%;
                        text-decoration: none;
                        width: 35px;
                        height: 35px;
                        line-height: 20px;
                    }
                    @media (max-width: 600px) {
                        .email-container {
                            margin: 10px;
                            border-radius: 12px;
                        }
                        .email-body {
                            padding: 30px 20px;
                        }
                        .verification-code {
                            font-size: 36px;
                            padding: 12px 20px;
                            letter-spacing: 4px;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="email-container">
                    <div class="email-header">
                        <img src="${logoBase64}" alt="LucaStars Logo">
                        <h1>🌟 Welkom bij LucaStars! 🌟</h1>
                    </div>
                    <div class="email-body">
                        <h2>Hallo ${toName}! 👋</h2>
                        <p class="welcome-text">
                            Bedankt voor je registratie bij LucaStars! We zijn super blij dat je onderdeel wordt van onze gaming community. 
                            Om je account te activeren, hebben we een speciale verificatiecode voor je gegenereerd.
                        </p>
                        
                        <div class="verification-section">
                            <p><strong>Jouw verificatiecode is:</strong></p>
                            <div class="verification-code">${code}</div>
                            <p class="code-instruction">Voer deze code in op de registratiepagina om door te gaan</p>
                        </div>
                        
                        <div class="security-notice">
                            <strong>🔒 Belangrijk:</strong> Deze code is 10 minuten geldig. Deel deze code nooit met anderen voor je veiligheid.
                        </div>
                        
                        <p>Als je deze registratie niet hebt aangevraagd, kun je deze e-mail gewoon negeren.</p>
                    </div>
                    <div class="email-footer">
                        <p>&copy; ${new Date().getFullYear()} LucaStars Gaming Platform. Alle rechten voorbehouden.</p>
                        <p>
                            <a href="https://hoogaavuulee73-pb4sed2425.hbo-ict.cloud/">🎮 Bezoek onze website</a> | 
                            <a href="mailto:support@lucastars.com">📧 Contact</a>
                        </p>
                        <div class="social-links">
                            <a href="#" title="Facebook">📘</a>
                            <a href="#" title="Twitter">🐦</a>
                            <a href="#" title="Instagram">📷</a>
                            <a href="#" title="Discord">🎮</a>
                        </div>
                        <p style="margin-top: 20px; font-size: 11px; color: #999;">
                            Dit is een automatisch gegenereerde e-mail. Reageer niet op dit bericht.
                        </p>
                    </div>
                </div>
            </body>
            </html>
        `;

        try {
            const response: Response = await fetch("https://api.hbo-ict.cloud/mail", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    from: {
                        name: "LucaStars Gaming",
                        address: "noreply@hbo-ict.cloud",
                    },
                    to: [
                        {
                            name: toName,
                            address: toEmail,
                        },
                    ],
                    subject: "🌟 LucaStars - Jouw verificatiecode is aangekomen!",
                    html: htmlContent,
                }),
            });

            if (!response.ok) {
                const errorText: string = await response.text();
                console.error("Mail API error:", response.status, errorText);
                throw new Error(`Failed to send email: ${response.status} - ${errorText}`);
            }

            type EmailResponse = { success: boolean };
            const responseData: EmailResponse = await response.json() as EmailResponse;
            console.log("Email sent successfully:", responseData);
        }
        catch (error) {
            console.error("Error in sendVerificationEmail:", error);
            throw new Error(`Email service error: ${error instanceof Error ? error.message : "Unknown error"}`);
        }
    }
}
