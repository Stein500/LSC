import { Mic } from "lucide-react";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

/** Une autre voie que le formulaire : l'enregistrement se fait dans WhatsApp. */
export function WhatsAppVocal() {
  return (
    <aside aria-label="Envoyer un message vocal sur WhatsApp" className="rounded-2xl border-2 border-[#558B2F] bg-[#EFF7E3] p-5 text-[#5C2E0C] shadow-sm">
      <h2 className="text-lg font-bold">🎙️ Vous préférez parler ?</h2>
      <p className="mt-2">Pas besoin de remplir le formulaire. Envoyez-nous un message vocal sur WhatsApp !</p>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
        <li>Appuyez sur le bouton ci-dessous pour ouvrir WhatsApp.</li>
        <li>Dans la conversation, maintenez le micro 🎙️ et parlez.</li>
        <li>Relâchez le micro pour envoyer votre message vocal.</li>
      </ol>
      <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#558B2F] px-5 py-3 font-bold text-white hover:bg-[#426e25] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C2E0C]">
        <Mic aria-hidden="true" size={22} /> Envoyer un vocal sur WhatsApp
      </a>
      <p className="mt-3 text-sm">Ou remplissez le formulaire ci-dessous si vous préférez écrire.</p>
    </aside>
  );
}
