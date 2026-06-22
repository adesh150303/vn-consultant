import { MessageCircle } from "lucide-react";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919970024034?text=Hello%20V%20N%20Consultant,%20I%20would%20like%20to%20know%20more%20about%20your%20structural%20engineering%20and%20consultancy%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-50"
      aria-label="WhatsApp Us"
    >
      <div className="bg-green-500 hover:bg-green-600 text-white px-4 md:px-5 py-3 rounded-full shadow-2xl ring-4 ring-green-200 flex items-center gap-2 transition-all duration-300 hover:scale-105">

        <MessageCircle size={22} />

        <span className="font-semibold hidden sm:block">
          WhatsApp Us
        </span>

      </div>
    </a>
  );
}

export default WhatsAppButton;