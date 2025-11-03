import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  limit, 
  getDocs, 
  where,
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface ChatMessage {
  id?: string;
  type: 'user' | 'assistant';
  message: string;
  timestamp: Date;
  language: string;
  userId?: string;
  sessionId?: string;
  metadata?: {
    cropType?: string;
    soilType?: string;
    landSize?: string;
    userType?: string;
    processingTime?: number;
    confidence?: number;
  };
}

export class ChatHistoryService {
  private collectionName = 'chat_messages';

  // Save a chat message to Firebase
  async saveMessage(message: ChatMessage): Promise<string | null> {
    try {
      const docRef = await addDoc(collection(db, this.collectionName), {
        ...message,
        timestamp: Timestamp.fromDate(message.timestamp),
        createdAt: Timestamp.now()
      });
      
      console.log('Chat message saved with ID:', docRef.id);
      return docRef.id;
    } catch (error) {
      console.error('Error saving chat message:', error);
      return null;
    }
  }

  // Get chat history for a session
  async getChatHistory(
    sessionId: string, 
    limitCount: number = 50
  ): Promise<ChatMessage[]> {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('sessionId', '==', sessionId),
        orderBy('timestamp', 'desc'),
        limit(limitCount)
      );

      const querySnapshot = await getDocs(q);
      const messages: ChatMessage[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        messages.push({
          id: doc.id,
          type: data.type,
          message: data.message,
          timestamp: data.timestamp.toDate(),
          language: data.language,
          userId: data.userId,
          sessionId: data.sessionId,
          metadata: data.metadata
        });
      });

      // Return in chronological order (oldest first)
      return messages.reverse();
    } catch (error) {
      console.error('Error fetching chat history:', error);
      return [];
    }
  }

  // Get recent chat history for a user across all sessions
  async getUserChatHistory(
    userId: string, 
    limitCount: number = 100
  ): Promise<ChatMessage[]> {
    try {
      const q = query(
        collection(db, this.collectionName),
        where('userId', '==', userId),
        orderBy('timestamp', 'desc'),
        limit(limitCount)
      );

      const querySnapshot = await getDocs(q);
      const messages: ChatMessage[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        messages.push({
          id: doc.id,
          type: data.type,
          message: data.message,
          timestamp: data.timestamp.toDate(),
          language: data.language,
          userId: data.userId,
          sessionId: data.sessionId,
          metadata: data.metadata
        });
      });

      return messages;
    } catch (error) {
      console.error('Error fetching user chat history:', error);
      return [];
    }
  }

  // Generate a unique session ID
  generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Get chat statistics by language
  async getChatStatsByLanguage(userId?: string): Promise<Record<string, number>> {
    try {
      const baseQuery = userId 
        ? query(
            collection(db, this.collectionName),
            where('userId', '==', userId),
            where('type', '==', 'user')
          )
        : query(
            collection(db, this.collectionName),
            where('type', '==', 'user')
          );

      const querySnapshot = await getDocs(baseQuery);
      const stats: Record<string, number> = {};

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        const language = data.language || 'unknown';
        stats[language] = (stats[language] || 0) + 1;
      });

      return stats;
    } catch (error) {
      console.error('Error fetching chat statistics:', error);
      return {};
    }
  }
}

// Export a singleton instance
export const chatHistoryService = new ChatHistoryService();