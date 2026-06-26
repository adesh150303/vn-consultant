import { MessageCircle } from "lucide-react";

function WhatsAppButton() {
  const message = encodeURIComponent(
    `Hello VN Consulting Engineers,

I would like to enquire about your structural engineering consultancy services.

Project Type:
Location:
Requirement:

Please get in touch with me.

Thank you.`
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 group">

      {/* Tooltip */}
      <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-sm px-4 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition duration-300 whitespace-nowrap">
        Chat with us
      </div>

      {/* Button */}
      <a
        href={`https://wa.me/919970024034?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex items-center justify-center w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl transition duration-300 hover:scale-110"
      >
        {/* Pulse Animation */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-30 animate-ping"></span>

        {/* Icon */}
        <MessageCircle size={30} className="relative text-white" />
      </a>

    </div>
  );
}

export default WhatsAppButton;