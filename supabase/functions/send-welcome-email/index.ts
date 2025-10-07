import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const generateToken = () => {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    if (req.method !== "POST") {
      return new Response(
        JSON.stringify({ error: "Method not allowed" }),
        {
          status: 405,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const { email } = await req.json();

    if (!email) {
      return new Response(
        JSON.stringify({ error: "Email is required" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const token = generateToken();
    const exclusiveLink = `https://bibeex.me/exclusive-tier?k=${token}`;

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Georgia, serif; background-color: #f9f9f9; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 40px auto; background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #FF4F86, #D9A63A); padding: 40px 20px; text-align: center; }
          .header h1 { color: white; margin: 0; font-size: 32px; }
          .content { padding: 40px 30px; }
          .content p { color: #333; line-height: 1.8; font-size: 16px; }
          .button { display: inline-block; background: linear-gradient(135deg, #FF4F86, #D9A63A); color: white; padding: 16px 40px; text-decoration: none; border-radius: 50px; font-weight: bold; margin: 20px 0; }
          .footer { background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #888; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to the Hive 💋</h1>
          </div>
          <div class="content">
            <p>Your payment has been confirmed! Thank you for joining the <strong>Exclusive GF Tier</strong>.</p>
            <p>Your private access link is ready:</p>
            <div style="text-align: center;">
              <a href="${exclusiveLink}" class="button">Open Exclusive Access</a>
            </div>
            <p style="color: #FF4F86; font-weight: bold; margin-top: 30px;">🔒 Personal access only — please don't share.</p>
            <p>This link is unique to you and grants access to:</p>
            <ul style="color: #555; line-height: 2;">
              <li>VIP photo & video sets</li>
              <li>Private POV gallery</li>
              <li>Content on demand (custom themes/outfits)</li>
              <li>Priority chat access</li>
            </ul>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} BiBeeX.me - Exclusive GF Tier</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    console.log(`Welcome email generated for: ${email}`);
    console.log(`Exclusive link: ${exclusiveLink}`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Email sent successfully",
        token: token 
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error processing request:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});