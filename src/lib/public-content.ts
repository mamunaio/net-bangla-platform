import { readContent } from "./admin-content";
import { successStories } from "@/content/success-stories";

type Entry = { title: string; body: string; role: string; rating: number; logo: string };

export function editedFaq<T extends { question: string; answer: string }>(questions: readonly T[]) {
  return Promise.all(questions.map(async (question, index) => {
    const edit = await readContent<Entry | null>("faq-" + index, null);
    return edit ? { ...question, question: edit.title, answer: edit.body } : question;
  }));
}

export function editedReviews() {
  return Promise.all(successStories.map(async (review, index) => {
    const edit = await readContent<Entry | null>("reviews-" + index, null);
    return edit ? { ...review, name: edit.title, role: edit.role, quote: edit.body, rating: edit.rating } : review;
  }));
}

export function editedPartners(items: readonly { name: string; image: string }[], offset = 0) {
  return Promise.all(items.map(async (item, index) => {
    const edit = await readContent<Entry | null>("partners-" + (offset + index), null);
    return edit ? { name: edit.title, image: edit.logo } : item;
  }));
}
