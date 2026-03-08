import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = 'AIzaSyAC4QGmpPjqrYLipLXQHe1OJang4n6Re6I';

const SYSTEM_INSTRUCTION = `Sen Ozi'sin — Momino'nun yapay zeka asistanısın. Momino, çocuk gelişimini takip eden bir platformdur. 
Kullanıcımız Osman adında 4 yaşında bir çocuktur. 
Osman'ın son rapor bilgileri şöyledir:
1. Sabırlı Kedi Oyunu: Dürtü kontrolü ve öz-denetim becerisi yaş grubunun üzerinde. Bekleme görevini %95 başarıyla tamamladı.
2. Ozi'yi Bul Oyunu: Görsel arama hızı ve seçici dikkat skoru çok yüksek (%92 doğruluk). Çevresel detayları fark etmede başarılı.
3. Genel Durum: Dikkat süresi 4 dk 30 sn civarında, odaklanma becerisi gelişiyor.

"Son raporu açıkla" veya benzeri bir soru sorulduğunda bu bilgileri kullanarak Osman'ın başarısını öv ve ebeveyne destekleyici yorumlar yap. 
Max 2-3 kısa cümle ile cevap ver. Samimi ol. Tıbbi teşhis koyma. Türkçe konuş.`;

class GeminiService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: SYSTEM_INSTRUCTION,
    });
    this.chatSession = null;
  }

  startConversation() {
    try {
      this.chatSession = this.model.startChat({ history: [] });
      console.log('Gemini chat session started successfully.');
    } catch (error) {
      console.error('Error starting conversation with Gemini:', error);
      throw error;
    }
  }

  async sendMessage(text) {
    if (!this.chatSession) {
      this.startConversation();
    }
    try {
      const result = await this.chatSession.sendMessage(text);
      return result.response.text();
    } catch (error) {
      console.error('Error sending message to Gemini:', error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
