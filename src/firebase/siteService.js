import { get, onValue, ref, set } from "firebase/database";
import { database } from "./firebase";

export const defaultHeroSettings = {
  eyebrow: "Gezi notları ve fotoğraf günlükleri",
  title: "Rüzgar’ın Blogu",
  description:
    "Yollardan kalan küçük anılar, şehirlerin sessiz köşeleri ve yolculukların zarif fotoğraf hikayeleri.",
  imageUrl: "",
};

const heroRef = ref(database, "siteSettings/hero");

export function subscribeToHeroSettings(callback, onError) {
  return onValue(
    heroRef,
    (snapshot) => {
      callback({ ...defaultHeroSettings, ...(snapshot.val() || {}) });
    },
    onError
  );
}

export async function getHeroSettings() {
  const snapshot = await get(heroRef);
  return { ...defaultHeroSettings, ...(snapshot.val() || {}) };
}

export async function saveHeroSettings(settings) {
  await set(heroRef, {
    ...defaultHeroSettings,
    ...settings,
    updatedAt: Date.now(),
  });
}
