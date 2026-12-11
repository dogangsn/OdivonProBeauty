import { SupportedLang } from '../../../core/i18n/i18n.types';

/** Widget texts. Other languages fall back to English, Turkish is the default. */
export interface LiveChatTexts {
  launcher: string;
  title: string;
  online: string;
  offline: string;
  replyIn: string;
  intro: string;
  name: string;
  contact: string;
  contactHint: string;
  message: string;
  messagePlaceholder: string;
  send: string;
  sending: string;
  close: string;
  privacy: string;
  privacyLink: string;
  offlineNote: string;
  you: string;
  team: string;
  writeReply: string;
  newChat: string;
  closedNote: string;
  error: string;
  invalidContact: string;
  chipDemo: string;
  chipTrial: string;
  chipPricing: string;
  unread: string;
}

const tr: LiveChatTexts = {
  launcher: 'Bize yazın',
  title: 'Odivon ekibi',
  online: 'Çevrimiçi',
  offline: 'Şu an çevrimdışı',
  replyIn: 'Genellikle {n} dakika içinde yanıtlıyoruz',
  intro: 'Merhaba! Salonunuz için sorularınızı yazın, ekibimiz buradan yanıtlasın.',
  name: 'Adınız (isteğe bağlı)',
  contact: 'E-posta veya telefon (isteğe bağlı)',
  contactHint: 'Sayfadan ayrılırsanız yanıtı buraya da göndeririz.',
  message: 'Mesajınız',
  messagePlaceholder: 'Nasıl yardımcı olabiliriz?',
  send: 'Gönder',
  sending: 'Gönderiliyor…',
  close: 'Sohbeti kapat',
  privacy: 'Mesajınız yalnızca size yanıt vermek için işlenir.',
  privacyLink: 'Aydınlatma metni',
  offlineNote: 'Şu an çevrimdışıyız. Mesajınızı aldık, en kısa sürede dönüş yapacağız. İletişim bilgisi bıraktıysanız oradan da yazarız.',
  you: 'Siz',
  team: 'Odivon',
  writeReply: 'Mesaj yazın…',
  newChat: 'Yeni sohbet başlat',
  closedNote: 'Bu sohbet kapatıldı. Yazarsanız yeniden açılır.',
  error: 'Mesaj gönderilemedi. Lütfen tekrar deneyin.',
  invalidContact: 'Geçerli bir e-posta adresi veya telefon numarası yazın.',
  chipDemo: 'Demo istiyorum',
  chipTrial: 'Ücretsiz deneme nasıl işliyor?',
  chipPricing: 'Paketler hakkında bilgi almak istiyorum',
  unread: '{n} yeni mesaj',
};

const en: LiveChatTexts = {
  launcher: 'Chat with us',
  title: 'Odivon team',
  online: 'Online',
  offline: 'Offline right now',
  replyIn: 'We usually reply within {n} minutes',
  intro: 'Hi! Ask us anything about your salon and our team will reply right here.',
  name: 'Your name (optional)',
  contact: 'E-mail or phone (optional)',
  contactHint: 'If you leave the page, we will reply there too.',
  message: 'Your message',
  messagePlaceholder: 'How can we help?',
  send: 'Send',
  sending: 'Sending…',
  close: 'Close chat',
  privacy: 'Your message is only used to reply to you.',
  privacyLink: 'Privacy notice',
  offlineNote: 'We are offline right now. We got your message and will get back to you soon, also by e-mail or phone if you left one.',
  you: 'You',
  team: 'Odivon',
  writeReply: 'Write a message…',
  newChat: 'Start a new chat',
  closedNote: 'This chat was closed. Writing again reopens it.',
  error: 'Your message could not be sent. Please try again.',
  invalidContact: 'Enter a valid e-mail address or phone number.',
  chipDemo: 'I would like a demo',
  chipTrial: 'How does the free trial work?',
  chipPricing: 'I would like to learn about the plans',
  unread: '{n} new messages',
};

export function liveChatTexts(lang: SupportedLang): LiveChatTexts {
  return lang === 'tr' ? tr : en;
}
