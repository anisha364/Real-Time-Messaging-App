import { useState } from 'react';
import { Send, Phone, Mail, MessageSquare, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface MessageFormData {
  recipientName: string;
  phoneNumber: string;
  email: string;
  subject: string;
  message: string;
  platform: string;
}

interface MessageFormProps {
  onMessageSent: (data: MessageFormData & { status: string; timestamp: string; id: string }) => void;
}

export function MessageForm({ onMessageSent }: MessageFormProps) {
  const [formData, setFormData] = useState<MessageFormData>({
    recipientName: '',
    phoneNumber: '',
    email: '',
    subject: '',
    message: '',
    platform: 'whatsapp'
  });

  const [sending, setSending] = useState(false);

  const platforms = [
    { id: 'whatsapp', name: 'WhatsApp', icon: '💬', requiresPhone: true },
    { id: 'sms', name: 'SMS', icon: '📱', requiresPhone: true },
    { id: 'email', name: 'Email', icon: '📧', requiresEmail: true },
    { id: 'telegram', name: 'Telegram', icon: '✈️', requiresPhone: true },
    { id: 'messenger', name: 'Facebook Messenger', icon: '💬', requiresPhone: false },
    { id: 'instagram', name: 'Instagram', icon: '📷', requiresEmail: false }
  ];

  const handleInputChange = (field: keyof MessageFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Smart platform suggestion
    if (field === 'phoneNumber' && value.length > 5 && formData.platform === 'email') {
      setFormData(prev => ({ ...prev, platform: 'whatsapp' }));
    } else if (field === 'email' && value.includes('@') && formData.platform !== 'email') {
      // Suggest email if valid email entered
    }
  };

  const validateForm = () => {
    if (!formData.recipientName.trim()) {
      toast.error('Please enter recipient name');
      return false;
    }

    const selectedPlatform = platforms.find(p => p.id === formData.platform);

    if (selectedPlatform?.requiresPhone && !formData.phoneNumber.trim()) {
      toast.error(`Phone number required for ${selectedPlatform.name}`);
      return false;
    }

    if (selectedPlatform?.requiresEmail && !formData.email.trim()) {
      toast.error(`Email required for ${selectedPlatform.name}`);
      return false;
    }

    if (!formData.message.trim()) {
      toast.error('Please enter a message');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSending(true);

    try {
      // TODO: Replace with actual API call
      // This is where the backend integration will happen
      await new Promise(resolve => setTimeout(resolve, 2000));

      const messageData = {
        ...formData,
        status: 'pending',
        timestamp: new Date().toISOString(),
        id: Date.now().toString()
      };

      onMessageSent(messageData);

      toast.success('Message queued for delivery', {
        description: `Sending via ${platforms.find(p => p.id === formData.platform)?.name}`
      });

      // Reset form
      setFormData({
        recipientName: '',
        phoneNumber: '',
        email: '',
        subject: '',
        message: '',
        platform: 'whatsapp'
      });

    } catch (error) {
      toast.error('Failed to send message', {
        description: 'Please check your API configuration'
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary/10 rounded-xl">
          <MessageSquare className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-xl">Send Message</h2>
          <p className="text-sm text-muted-foreground">Choose platform and send instantly</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Recipient Information */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Recipient Name</label>
            <input
              type="text"
              value={formData.recipientName}
              onChange={(e) => handleInputChange('recipientName', e.target.value)}
              className="w-full px-4 py-3 bg-input-background rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="John Doe"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                className="w-full px-4 py-3 bg-input-background rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="+1234567890"
              />
            </div>

            <div>
              <label className="block text-sm mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-4 py-3 bg-input-background rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="john@example.com"
              />
            </div>
          </div>
        </div>

        {/* Platform Selection */}
        <div>
          <label className="block text-sm mb-3">Select Platform</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, platform: platform.id }))}
                className={`p-4 rounded-xl border-2 transition-all ${
                  formData.platform === platform.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                }`}
              >
                <div className="text-2xl mb-1">{platform.icon}</div>
                <div className="text-sm">{platform.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Message Content */}
        <div>
          <label className="block text-sm mb-2">Subject (Optional)</label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => handleInputChange('subject', e.target.value)}
            className="w-full px-4 py-3 bg-input-background rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            placeholder="Message subject"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">Message</label>
          <textarea
            value={formData.message}
            onChange={(e) => handleInputChange('message', e.target.value)}
            rows={6}
            className="w-full px-4 py-3 bg-input-background rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
            placeholder="Type your message here..."
          />
        </div>

        {/* Send Button */}
        <button
          type="submit"
          disabled={sending}
          className="w-full py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {sending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending Message...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
