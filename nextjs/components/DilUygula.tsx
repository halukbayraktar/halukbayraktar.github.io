"use client";
import { useEffect } from "react";

/** Çeviriyi, React sayfayı devraldıktan sonra başlatır; daha önce değişen metinleri React Türkçeye geri çevirirdi. */
export default function DilUygula() {
  useEffect(() => {
    (window as unknown as { dilUygula?: () => void }).dilUygula?.();
  }, []);
  return null;
}
