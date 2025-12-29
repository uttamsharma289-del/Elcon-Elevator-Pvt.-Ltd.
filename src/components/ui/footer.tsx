import { Link } from "wouter";
import logo from "@assets/3515823_1767009620895.jpg";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          
          <div className="space-y-4">
            <Link href="/">
              <a className="flex items-center gap-3 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-full overflow-hidden border-2 border-primary bg-white">
                  <img src={logo} alt="ELCON Logo" className="w-full h-full object-cover" />
                </div>
                <span className="font-heading font-bold text-xl tracking-tighter uppercase text-white">
                  ELCON ELEVATOR PVT. LTD.
                </span>
              </a>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              ISO 9001:2008 certified company. Leading the way in vertical transportation with safety, quality, and innovation since 2006.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading font-bold uppercase tracking-wider text-lg text-white">Contact Info</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <span className="text-accent font-bold">Location:</span> Jamshedpur, Jharkhand
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent font-bold">WhatsApp:</span> +91 84477 84401
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent font-bold">Email:</span> elconelevatorinfo@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent font-bold">Support:</span> 7 Days | 09:00 AM – 05:00 PM
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div className="space-y-2">
            <p>© {new Date().getFullYear()} ELCON ELEVATOR PVT. LTD. All rights reserved.</p>
            <p className="text-gray-600 italic">ELCON Elevator Pvt. Ltd. – Trusted Elevator Installation, Maintenance & AMC Service Provider in Jamshedpur, Jharkhand, Odisha & Bihar.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
