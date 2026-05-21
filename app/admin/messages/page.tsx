'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminAuth } from '@/hooks/use-admin-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { 
  Mail, 
  MailOpen, 
  Trash2, 
  Eye, 
  Clock,
  Check,
  X,
  User
} from 'lucide-react';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  content: string;
  status: 'UNREAD' | 'READ' | 'ARCHIVED';
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Use admin auth hook
  useAdminAuth();
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/messages');

      if (!response.ok) {
        throw new Error('Erreur lors de la récupération des messages');
      }

      const data = await response.json();
      setMessages(data.messages || []);
    } catch (error) {
      toast.error('Impossible de charger les messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const updateMessageStatus = async (messageId: string, action: 'mark-read' | 'mark-archived') => {
    try {
      const response = await fetch(`/api/messages/${messageId}?action=${action}`, {
        method: 'PATCH'
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la mise à jour du message');
      }

      await fetchMessages();
      toast.success('Message mis à jour');
    } catch (error) {
      toast.error('Impossible de mettre à jour le message');
    }
  };

  const deleteMessage = async (messageId: string) => {
    try {
      const response = await fetch(`/api/messages/${messageId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la suppression du message');
      }

      await fetchMessages();
      toast.success('Message supprimé');
    } catch (error) {
      toast.error('Impossible de supprimer le message');
    }
  };

  const unreadMessages = messages.filter(m => m.status === 'UNREAD');
  const readMessages = messages.filter(m => m.status === 'READ');
  const archivedMessages = messages.filter(m => m.status === 'ARCHIVED');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">Chargement des messages...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Mail className="h-8 w-8" />
            Messages
          </h1>
          <p className="text-muted-foreground">
            Gérez les messages envoyés par les utilisateurs
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary">
            {unreadMessages.length} non lu{unreadMessages.length > 1 ? 's' : ''}
          </Badge>
          <Badge variant="outline">
            {messages.length} total
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="unread" className="space-y-4">
        <TabsList>
          <TabsTrigger value="unread">
            Non lus ({unreadMessages.length})
          </TabsTrigger>
          <TabsTrigger value="read">
            Lu ({readMessages.length})
          </TabsTrigger>
          <TabsTrigger value="archived">
            Archivés ({archivedMessages.length})
          </TabsTrigger>
          <TabsTrigger value="all">
            Tous ({messages.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="unread">
          <MessagesList 
            messages={unreadMessages} 
            onStatusUpdate={updateMessageStatus}
            onDelete={deleteMessage}
            onView={setSelectedMessage}
          />
        </TabsContent>

        <TabsContent value="read">
          <MessagesList 
            messages={readMessages} 
            onStatusUpdate={updateMessageStatus}
            onDelete={deleteMessage}
            onView={setSelectedMessage}
          />
        </TabsContent>

        <TabsContent value="archived">
          <MessagesList 
            messages={archivedMessages} 
            onStatusUpdate={updateMessageStatus}
            onDelete={deleteMessage}
            onView={setSelectedMessage}
          />
        </TabsContent>

        <TabsContent value="all">
          <MessagesList 
            messages={messages} 
            onStatusUpdate={updateMessageStatus}
            onDelete={deleteMessage}
            onView={setSelectedMessage}
          />
        </TabsContent>
      </Tabs>

      {selectedMessage && (
        <MessageDialog 
          message={selectedMessage} 
          onClose={() => setSelectedMessage(null)}
          onStatusUpdate={updateMessageStatus}
        />
      )}
    </div>
  );
}

interface MessagesListProps {
  messages: Message[];
  onStatusUpdate: (id: string, action: 'mark-read' | 'mark-archived') => void;
  onDelete: (id: string) => void;
  onView: (message: Message) => void;
}

function MessagesList({ messages, onStatusUpdate, onDelete, onView }: MessagesListProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (messages.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <Mail className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Aucun message à afficher</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Liste des messages</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Statut</TableHead>
              <TableHead>Expéditeur</TableHead>
              <TableHead>Sujet</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.map((message) => (
              <TableRow key={message.id}>
                <TableCell>
                  <Badge variant={
                    message.status === 'UNREAD' ? 'default' : 
                    message.status === 'READ' ? 'secondary' : 'outline'
                  }>
                    {message.status === 'UNREAD' ? (
                      <><Mail className="h-3 w-3 mr-1" />Non lu</>
                    ) : message.status === 'READ' ? (
                      <><MailOpen className="h-3 w-3 mr-1" />Lu</>
                    ) : (
                      <><Clock className="h-3 w-3 mr-1" />Archivé</>
                    )}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{message.name}</div>
                    <div className="text-sm text-muted-foreground">{message.email}</div>
                    {message.user && (
                      <div className="text-xs text-blue-600 flex items-center gap-1">
                        <User className="h-3 w-3" />
                        Utilisateur enregistré
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="max-w-xs truncate">{message.subject}</div>
                </TableCell>
                <TableCell>
                  <div className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatDate(message.createdAt)}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onView(message)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    {message.status === 'UNREAD' ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onStatusUpdate(message.id, 'mark-read')}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    ) : message.status === 'READ' ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onStatusUpdate(message.id, 'mark-archived')}
                      >
                        <Clock className="h-4 w-4" />
                      </Button>
                    ) : null}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
                          <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer ce message ? Cette action est irréversible.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(message.id)}>
                            Supprimer
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

interface MessageDialogProps {
  message: Message;
  onClose: () => void;
  onStatusUpdate: (id: string, action: 'mark-read' | 'mark-archived') => void;
}

function MessageDialog({ message, onClose, onStatusUpdate }: MessageDialogProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                {message.subject}
              </CardTitle>
              <CardDescription>
                De: {message.name} ({message.email})
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {formatDate(message.createdAt)}
            </div>
            <Badge variant={
              message.status === 'UNREAD' ? 'default' : 
              message.status === 'READ' ? 'secondary' : 'outline'
            }>
              {message.status === 'UNREAD' ? 'Non lu' : 
               message.status === 'READ' ? 'Lu' : 'Archivé'}
            </Badge>
            {message.user && (
              <div className="flex items-center gap-1 text-blue-600">
                <User className="h-4 w-4" />
                Utilisateur enregistré
              </div>
            )}
          </div>
          
          <div className="border-t pt-4">
            <h4 className="font-medium mb-2">Message:</h4>
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>

          <div className="flex gap-2 pt-4 border-t">
            {message.status === 'UNREAD' ? (
              <Button onClick={() => onStatusUpdate(message.id, 'mark-read')}>
                <Check className="h-4 w-4 mr-2" />
                Marquer comme lu
              </Button>
            ) : message.status === 'READ' ? (
              <Button variant="outline" onClick={() => onStatusUpdate(message.id, 'mark-archived')}>
                <Clock className="h-4 w-4 mr-2" />
                Archiver
              </Button>
            ) : null}
            <Button variant="outline" onClick={onClose}>
              Fermer
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
