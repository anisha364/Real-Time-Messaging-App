import { useState } from 'react';
import { Search, Download, Clock, CheckCircle, XCircle, RefreshCw, Eye } from 'lucide-react';

interface Message {
  id: string;
  recipientName: string;
  phoneNumber: string;
  email: string;
  subject: string;
  message: string;
  platform: string;
  status: string;
  timestamp: string;
}

interface MessageHistoryProps {
  messages: Message[];
}

export function MessageHistory({ messages }: MessageHistoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'sent':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'retry':
        return <RefreshCw className="w-5 h-5 text-orange-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      delivered: 'bg-green-500/20 text-green-500',
      sent: 'bg-blue-500/20 text-blue-500',
      failed: 'bg-red-500/20 text-red-500',
      pending: 'bg-yellow-500/20 text-yellow-500',
      retry: 'bg-orange-500/20 text-orange-500'
    };

    return styles[status as keyof typeof styles] || 'bg-gray-500/20 text-gray-500';
  };

  const filteredMessages = messages.filter(msg => {
    const matchesSearch = msg.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         msg.phoneNumber.includes(searchTerm) ||
                         msg.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform = filterPlatform === 'all' || msg.platform === filterPlatform;
    return matchesSearch && matchesPlatform;
  });

  const exportMessages = () => {
    const csv = [
      ['Timestamp', 'Recipient', 'Phone', 'Email', 'Platform', 'Status', 'Subject', 'Message'].join(','),
      ...filteredMessages.map(msg =>
        [msg.timestamp, msg.recipientName, msg.phoneNumber, msg.email, msg.platform, msg.status, msg.subject, msg.message].join(',')
      )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `messages-${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-6 shadow-xl">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
          <div>
            <h2 className="text-xl">Message History</h2>
            <p className="text-sm text-muted-foreground">{messages.length} total messages</p>
          </div>

          <button
            onClick={exportMessages}
            className="px-4 py-2 bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, phone, or email..."
              className="w-full pl-10 pr-4 py-3 bg-input-background rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <select
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="px-4 py-3 bg-input-background rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All Platforms</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="sms">SMS</option>
            <option value="email">Email</option>
            <option value="telegram">Telegram</option>
            <option value="messenger">Messenger</option>
            <option value="instagram">Instagram</option>
          </select>
        </div>
      </div>

      {/* Message List */}
      <div className="space-y-3">
        {filteredMessages.length === 0 ? (
          <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border p-12 text-center">
            <p className="text-muted-foreground">No messages found</p>
          </div>
        ) : (
          filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className="bg-card/50 backdrop-blur-xl rounded-xl border border-border p-6 hover:border-primary/50 transition-all cursor-pointer"
              onClick={() => setSelectedMessage(msg)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="mt-1">
                    {getStatusIcon(msg.status)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="truncate">{msg.recipientName}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusBadge(msg.status)}`}>
                        {msg.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-2">
                      {msg.phoneNumber && <span>📱 {msg.phoneNumber}</span>}
                      {msg.email && <span>📧 {msg.email}</span>}
                      <span>Platform: {msg.platform}</span>
                    </div>

                    {msg.subject && (
                      <p className="text-sm mb-1">Subject: {msg.subject}</p>
                    )}

                    <p className="text-sm text-muted-foreground truncate">{msg.message}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xs text-muted-foreground">
                    {new Date(msg.timestamp).toLocaleString()}
                  </p>
                  <button className="mt-2 p-2 hover:bg-primary/10 rounded-lg transition-all">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="bg-card rounded-2xl border border-border p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl">Message Details</h2>
              <button
                onClick={() => setSelectedMessage(null)}
                className="p-2 hover:bg-muted rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Recipient</label>
                  <p>{selectedMessage.recipientName}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Status</label>
                  <div className="flex items-center gap-2 mt-1">
                    {getStatusIcon(selectedMessage.status)}
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusBadge(selectedMessage.status)}`}>
                      {selectedMessage.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Phone</label>
                  <p>{selectedMessage.phoneNumber || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Email</label>
                  <p>{selectedMessage.email || 'N/A'}</p>
                </div>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Platform</label>
                <p className="capitalize">{selectedMessage.platform}</p>
              </div>

              {selectedMessage.subject && (
                <div>
                  <label className="text-sm text-muted-foreground">Subject</label>
                  <p>{selectedMessage.subject}</p>
                </div>
              )}

              <div>
                <label className="text-sm text-muted-foreground">Message</label>
                <p className="mt-2 p-4 bg-muted/50 rounded-xl">{selectedMessage.message}</p>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Timestamp</label>
                <p>{new Date(selectedMessage.timestamp).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
