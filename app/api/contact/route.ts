import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        // Parse request body
        const requestBody = await request.text();
        let data;

        try {
            data = JSON.parse(requestBody);
        } catch (parseError) {
            console.error('Invalid JSON in request body:', parseError);
            return NextResponse.json(
                { error: 'Invalid JSON in request body' },
                { status: 400 }
            );
        }

        const { name, email, message } = data;
        const apiKey = process.env.RESEND_API_KEY;

        // Validate API key
        if (!apiKey || apiKey.trim() === '') {
            console.error('RESEND_API_KEY is missing or empty');
            return NextResponse.json(
                { error: 'Server configuration error: Missing or invalid API Key' },
                { status: 500 }
            );
        }

        // Validate required fields
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Missing required fields: name, email, and message are all required' },
                { status: 400 }
            );
        }

        // Basic validation for email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            );
        }

        // Basic validation for name length
        if (typeof name !== 'string' || name.trim().length < 2) {
            return NextResponse.json(
                { error: 'Name must be at least 2 characters long' },
                { status: 400 }
            );
        }

        // Basic validation for message length
        if (typeof message !== 'string' || message.trim().length < 5) {
            return NextResponse.json(
                { error: 'Message must be at least 5 characters long' },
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
                from: 'Portfolio <onboarding@resend.dev>', // You should verify this sender in Resend
                to: ['fizanaazz321@gmail.com'],
                subject: `New Message from ${name}`,
                replyTo: email,
                html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #000;">New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
            <p><strong>Email:</strong> ${email.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
            <p><strong>Message:</strong></p>
            <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #000; margin-top: 10px;">
              ${String(message).replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>')}
            </div>
          </div>
        `,
            }),
        });

        let result;
        try {
            result = await response.json();
        } catch (jsonError) {
            console.error('Failed to parse response JSON:', jsonError);
            result = { message: 'Failed to parse response', id: null };
        }

        if (!response.ok) {
            console.error('Resend API Error:', {
                status: response.status,
                statusText: response.statusText,
                result
            });

            // Specific error handling for common Resend issues
            if (response.status === 403) {
                return NextResponse.json({
                    error: 'Email service configuration error. The sender email may need to be verified in Resend.',
                    details: result
                }, { status: 403 });
            } else if (response.status === 429) {
                return NextResponse.json({
                    error: 'Rate limit exceeded. Please try again later.',
                    details: result
                }, { status: 429 });
            } else if (response.status >= 500) {
                return NextResponse.json({
                    error: 'Email service temporarily unavailable. Please try again later.',
                    details: result
                }, { status: response.status });
            } else {
                return NextResponse.json({
                    error: result.message || 'Failed to send email',
                    status: response.status
                }, { status: response.status });
            }
        }

        return NextResponse.json({ success: true, id: result.id || null });
    } catch (error: any) {
        console.error('Contact API Internal Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
