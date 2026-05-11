import { useState } from 'react';
import { Key, ExternalLink, CheckCircle, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

export function APISetup() {
  const [copied, setCopied] = useState<string | null>(null);

  const apiGuides = [
    {
      platform: 'WhatsApp Cloud API',
      icon: '💬',
      difficulty: 'Medium',
      free: 'Yes (1000 msgs/month)',
      steps: [
        {
          title: 'Create Meta Developer Account',
          description: 'Go to developers.facebook.com and create a free account',
          link: 'https://developers.facebook.com/'
        },
        {
          title: 'Create a New App',
          description: 'Select "Business" type → Add WhatsApp product',
          details: 'Choose "Other" as use case, then add the WhatsApp Cloud API'
        },
        {
          title: 'Get Test Number',
          description: 'Meta provides a test number for free with 1000 messages/month',
          details: 'Navigate to API Setup → You\'ll see a test phone number'
        },
        {
          title: 'Generate Access Token',
          description: 'Create a temporary token (24 hours) or permanent token',
          details: 'Settings → App Settings → Generate Access Token'
        },
        {
          title: 'Get Phone Number ID',
          description: 'Copy the Phone Number ID from the API Setup page',
          code: 'WHATSAPP_PHONE_NUMBER_ID=1234567890'
        },
        {
          title: 'Save Credentials',
          description: 'Add these to Supabase environment variables:',
          code: `WHATSAPP_ACCESS_TOKEN=your_access_token
WHATSAPP_PHONE_NUMBER_ID=your_phone_id`
        }
      ],
      testEndpoint: `curl -X POST \\
  'https://graph.facebook.com/v18.0/YOUR_PHONE_ID/messages' \\
  -H 'Authorization: Bearer YOUR_TOKEN' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "messaging_product": "whatsapp",
    "to": "1234567890",
    "type": "text",
    "text": { "body": "Hello from my app!" }
  }'`
    },
    {
      platform: 'Twilio (SMS)',
      icon: '📱',
      difficulty: 'Easy',
      free: 'Yes ($15 trial credit)',
      steps: [
        {
          title: 'Sign Up for Twilio',
          description: 'Create a free account at twilio.com',
          link: 'https://www.twilio.com/try-twilio'
        },
        {
          title: 'Get Trial Credits',
          description: 'Verify your phone number to receive $15 free credit',
          details: 'Enough for ~500 SMS messages'
        },
        {
          title: 'Get a Phone Number',
          description: 'Get a free trial number from the console',
          details: 'Console → Phone Numbers → Get a Number'
        },
        {
          title: 'Find Your Credentials',
          description: 'Get Account SID and Auth Token from dashboard',
          code: `TWILIO_ACCOUNT_SID=ACxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=+1234567890`
        }
      ],
      testEndpoint: `curl -X POST "https://api.twilio.com/2010-04-01/Accounts/YOUR_SID/Messages.json" \\
  --data-urlencode "Body=Hello from my app" \\
  --data-urlencode "From=+1234567890" \\
  --data-urlencode "To=+0987654321" \\
  -u YOUR_SID:YOUR_AUTH_TOKEN`
    },
    {
      platform: 'Telegram Bot',
      icon: '✈️',
      difficulty: 'Easy',
      free: 'Yes (Unlimited)',
      steps: [
        {
          title: 'Open Telegram',
          description: 'Search for @BotFather in Telegram',
          link: 'https://t.me/botfather'
        },
        {
          title: 'Create New Bot',
          description: 'Send /newbot command to BotFather',
          details: 'Follow prompts to set bot name and username'
        },
        {
          title: 'Get Bot Token',
          description: 'BotFather will give you a token immediately',
          code: 'TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz'
        },
        {
          title: 'Get Chat ID',
          description: 'Start a chat with your bot, then visit:',
          link: 'https://api.telegram.org/botYOUR_TOKEN/getUpdates',
          details: 'Look for "chat":{"id":YOUR_CHAT_ID}'
        }
      ],
      testEndpoint: `curl -X POST \\
  "https://api.telegram.org/botYOUR_TOKEN/sendMessage" \\
  -H "Content-Type: application/json" \\
  -d '{
    "chat_id": "YOUR_CHAT_ID",
    "text": "Hello from my app!"
  }'`
    },
    {
      platform: 'SendGrid (Email)',
      icon: '📧',
      difficulty: 'Easy',
      free: 'Yes (100 emails/day)',
      steps: [
        {
          title: 'Create SendGrid Account',
          description: 'Sign up at sendgrid.com - Free tier available',
          link: 'https://signup.sendgrid.com/'
        },
        {
          title: 'Verify Email Address',
          description: 'Verify your sender email address',
          details: 'Settings → Sender Authentication → Verify Single Sender'
        },
        {
          title: 'Create API Key',
          description: 'Generate an API key with full access',
          details: 'Settings → API Keys → Create API Key'
        },
        {
          title: 'Save Credentials',
          description: 'Store your API key securely',
          code: `SENDGRID_API_KEY=SG.xxxxxxxxx
SENDGRID_FROM_EMAIL=verified@yourdomain.com`
        }
      ],
      testEndpoint: `curl -X POST "https://api.sendgrid.com/v3/mail/send" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "personalizations": [{
      "to": [{"email": "recipient@example.com"}]
    }],
    "from": {"email": "sender@example.com"},
    "subject": "Test Email",
    "content": [{
      "type": "text/plain",
      "value": "Hello from my app!"
    }]
  }'`
    },
    {
      platform: 'SMTP (Free Email)',
      icon: '✉️',
      difficulty: 'Easy',
      free: 'Yes (Gmail/Outlook)',
      steps: [
        {
          title: 'Use Gmail SMTP',
          description: 'Enable 2-factor auth on your Google account',
          link: 'https://myaccount.google.com/security'
        },
        {
          title: 'Generate App Password',
          description: 'Create an app-specific password',
          details: 'Security → 2-Step Verification → App Passwords'
        },
        {
          title: 'SMTP Settings',
          description: 'Use these credentials in your app:',
          code: `SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your.email@gmail.com
SMTP_PASS=your_app_password`
        }
      ]
    },
    {
      platform: 'Facebook Messenger',
      icon: '💬',
      difficulty: 'Hard',
      free: 'Yes',
      steps: [
        {
          title: 'Create Facebook App',
          description: 'Go to developers.facebook.com',
          link: 'https://developers.facebook.com/'
        },
        {
          title: 'Add Messenger Product',
          description: 'Add Messenger to your app',
          details: 'Note: Requires Facebook Page and review process'
        },
        {
          title: 'Get Page Access Token',
          description: 'Generate token for your Facebook Page',
          code: 'MESSENGER_PAGE_TOKEN=your_page_token'
        },
        {
          title: 'Note',
          description: 'Messenger requires app review for production use',
          details: 'Can only message page admins in development mode'
        }
      ]
    }
  ];

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-primary/10 rounded-xl">
            <Key className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl">API Setup Guide</h2>
            <p className="text-sm text-muted-foreground">Get free API keys for each messaging platform</p>
          </div>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-6">
          <p className="text-sm text-blue-400">
            <strong>Important:</strong> After obtaining API keys, add them to your Supabase environment variables
            in the Make settings page under "Secrets" section.
          </p>
        </div>
      </div>

      {/* API Guide Cards */}
      <div className="space-y-4">
        {apiGuides.map((guide, index) => (
          <details key={index} className="group bg-card/50 backdrop-blur-xl rounded-xl border border-border overflow-hidden">
            <summary className="p-6 cursor-pointer hover:bg-muted/5 transition-all flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{guide.icon}</span>
                <div>
                  <h3>{guide.platform}</h3>
                  <div className="flex gap-3 mt-1 text-sm">
                    <span className={`px-2 py-1 rounded-full ${
                      guide.difficulty === 'Easy' ? 'bg-green-500/20 text-green-500' :
                      guide.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-red-500/20 text-red-500'
                    }`}>
                      {guide.difficulty}
                    </span>
                    <span className="px-2 py-1 rounded-full bg-blue-500/20 text-blue-500">
                      {guide.free}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-muted-foreground group-open:rotate-180 transition-transform">
                ▼
              </div>
            </summary>

            <div className="p-6 pt-0 space-y-4">
              {guide.steps.map((step, stepIndex) => (
                <div key={stepIndex} className="border-l-2 border-primary/30 pl-4">
                  <div className="flex items-start gap-2 mb-2">
                    <div className="mt-1 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm flex-shrink-0">
                      {stepIndex + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>

                      {step.link && (
                        <a
                          href={step.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-primary hover:underline mt-2"
                        >
                          Visit Link <ExternalLink className="w-3 h-3" />
                        </a>
                      )}

                      {step.details && (
                        <p className="text-sm text-muted-foreground/70 mt-2 italic">
                          {step.details}
                        </p>
                      )}

                      {step.code && (
                        <div className="mt-2 relative">
                          <pre className="bg-black/30 rounded-lg p-3 text-sm overflow-x-auto">
                            <code>{step.code}</code>
                          </pre>
                          <button
                            onClick={() => copyToClipboard(step.code!, `${index}-${stepIndex}`)}
                            className="absolute top-2 right-2 p-2 bg-muted/50 hover:bg-muted rounded-lg transition-all"
                          >
                            {copied === `${index}-${stepIndex}` ? (
                              <Check className="w-4 h-4 text-green-500" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {guide.testEndpoint && (
                <div className="mt-6 pt-6 border-t border-border">
                  <h4 className="mb-2 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Test API Call
                  </h4>
                  <div className="relative">
                    <pre className="bg-black/30 rounded-lg p-4 text-xs overflow-x-auto">
                      <code>{guide.testEndpoint}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(guide.testEndpoint!, `test-${index}`)}
                      className="absolute top-2 right-2 p-2 bg-muted/50 hover:bg-muted rounded-lg transition-all"
                    >
                      {copied === `test-${index}` ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>

      {/* Quick Reference */}
      <div className="bg-card/50 backdrop-blur-xl rounded-xl border border-border p-6">
        <h3 className="mb-4">Quick Reference - Required Environment Variables</h3>
        <div className="space-y-2 text-sm font-mono">
          <p className="text-muted-foreground"># WhatsApp</p>
          <p>WHATSAPP_ACCESS_TOKEN</p>
          <p>WHATSAPP_PHONE_NUMBER_ID</p>

          <p className="text-muted-foreground mt-4"># SMS (Twilio)</p>
          <p>TWILIO_ACCOUNT_SID</p>
          <p>TWILIO_AUTH_TOKEN</p>
          <p>TWILIO_PHONE_NUMBER</p>

          <p className="text-muted-foreground mt-4"># Telegram</p>
          <p>TELEGRAM_BOT_TOKEN</p>

          <p className="text-muted-foreground mt-4"># Email (SendGrid)</p>
          <p>SENDGRID_API_KEY</p>
          <p>SENDGRID_FROM_EMAIL</p>

          <p className="text-muted-foreground mt-4"># Email (SMTP)</p>
          <p>SMTP_HOST</p>
          <p>SMTP_PORT</p>
          <p>SMTP_USER</p>
          <p>SMTP_PASS</p>
        </div>
      </div>
    </div>
  );
}
