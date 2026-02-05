import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { name, email, message } = await request.json();
        const apiKey = process.env.RESEND_API_KEY;

        if (!apiKey) {
            console.error('RESEND_API_KEY is missing');
            return NextResponse.json(
                { error: 'Server configuration error: Missing API Key' },
                { status: 500 }
            );
        }

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Using standard fetch to avoid library bundling issues in Turbopack
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from: 'Portfolio <onboarding@resend.dev>',
                to: ['FizaNaazz321@gmail.com'],
                subject: `New Message from ${name}`,
                replyTo: email,
                html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #000;">New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #000; margin-top: 10px;">
              ${String(message).replace(/\n/g, '<br/>')}
            </div>
          </div>
        `,
            }),
        });

        const result = await response.json().catch(() => ({ message: 'Failed to parse response' }));

        if (!response.ok) {
            console.error('Resend API Error:', {
                status: response.status,
                statusText: response.statusText,
                result
            });

            // If it's a 403, it's likely a Resend restriction
            if (response.status === 403) {
                return NextResponse.json({
                    error: 'Resend API returned 403. This usually means the sender email is unverified or the API key lacks permissions.',
                    details: result
                }, { status: 403 });
            }

            return NextResponse.json({
                error: result.message || 'Failed to send email',
                status: response.status
            }, { status: response.status });
        }

        return NextResponse.json({ success: true, id: result.id });
    } catch (error: any) {
        console.error('Contact API Internal Error:', error);
        return NextResponse.json(
            { error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
