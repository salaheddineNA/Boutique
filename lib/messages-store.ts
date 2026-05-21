// Stockage temporaire des messages en attendant Prisma
let messages: any[] = [];

export const messageStore = {
  add: (message: any) => {
    messages.push({
      id: Date.now().toString(),
      ...message,
      status: 'UNREAD',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  },
  
  getAll: () => {
    return messages;
  },
  
  updateStatus: (id: string, status: string) => {
    const message = messages.find(m => m.id === id);
    if (message) {
      message.status = status;
      message.updatedAt = new Date().toISOString();
    }
  },
  
  delete: (id: string) => {
    messages = messages.filter(m => m.id !== id);
  },
  
  getUnreadCount: () => {
    return messages.filter(m => m.status === 'UNREAD').length;
  }
};
