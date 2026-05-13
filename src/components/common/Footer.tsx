import { Mail, MapPin, Phone } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Columna 1: Branding */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black italic tracking-tighter">
              UNI<span className="text-secondary">STAY</span>
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              La plataforma líder para encontrar alojamiento estudiantil en las principales ciudades universitarias de España. 
              Seguridad, cercanía y comunidad.
            </p>

            {/* REDES SOCIALES - SVGs MANUALES PARA EVITAR ERRORES DE LIBRERÍA */}
            <div className="flex gap-4">
              {/* Facebook*/}
                <button title="Facebook" className="p-2 bg-slate-800 rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
                </button>

                {/* Instagram */}
                <button title="Instagram" className="p-2 bg-slate-800 rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                </button>

                {/* Github */}
                <button title="Github" className="p-2 bg-slate-800 rounded-lg hover:bg-secondary transition-colors cursor-pointer text-white">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </button>
            </div>
          </div>

          {/* Columna 2: Navegación */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-secondary">Explorar</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Alojamientos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Universidades</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cómo funciona</a></li>
            </ul>
          </div>

          {/* Columna 3: Soporte */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-secondary">Ayuda</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Centro de soporte</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-secondary">Contacto</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-secondary" />
                <span>hola@unistay.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-secondary" />
                <span>+34 900 123 456</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-secondary mt-1" />
                <span>Madrid, España</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra Inferior */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          <p>© {currentYear} UniStay LATAM Division.</p>
          <p className="italic">Built for students</p>
        </div>
      </div>
    </footer>
  );
};