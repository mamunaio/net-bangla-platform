import { siteConfig } from "@/content/site";
import type { ChatTurn } from "../enquiries";

/** What the chat says and saves when the AI cannot answer. */

const addressPattern = /[a-z0-9][a-z0-9._%+'-]*@(?:[a-z0-9-]+\.)+[a-z]{2,}/gi;

const visitorText = (turns: ChatTurn[]) => turns.filter((turn) => turn.role === "user").map((turn) => turn.text);

/** The last email address the visitor typed, leaving out our own. */
export function typedEmail(turns: ChatTurn[]) {
  const typed = visitorText(turns).flatMap((text) => text.match(addressPattern) ?? []);
  return typed.filter((address) => address.length <= 254 && !address.toLowerCase().endsWith("@" + siteConfig.domain)).at(-1);
}

const contact = `${siteConfig.email} | ${siteConfig.phone}`;

/** In Bangla when the visitor has written in Bangla script, otherwise in English. */
export function chatFallback(turns: ChatTurn[], passedOn: boolean) {
  const bangla = visitorText(turns).some((text) => /[\u0980-\u09ff]/.test(text));
  if (passedOn) {
    return bangla
      ? `এই মুহূর্তে আমি উত্তর দিতে পারছি না, তবে আপনার বার্তা আর ইমেইল ঠিকানা আমাদের টিমের কাছে পৌঁছে দিয়েছি। আরও কিছু জানাতে চাইলে সরাসরি যোগাযোগ করুন: ${contact}`
      : `I cannot answer just now, but I have passed your message and email address to our team. To add anything, please contact them directly: ${contact}`;
  }
  return bangla
    ? `এই মুহূর্তে আমি উত্তর দিতে পারছি না। আপনার ইমেইল ঠিকানাটা এখানে লিখলে আপনার বার্তা আমাদের টিমের কাছে পৌঁছে দেব। সরাসরিও যোগাযোগ করতে পারেন: ${contact}`
    : `I cannot answer just now. If you write your email address here, I will pass your message to our team. You can also contact them directly: ${contact}`;
}
