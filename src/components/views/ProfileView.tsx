import { useState, useEffect } from 'react';
import { ShieldCheck, Star, MessageCircle, CalendarCheck, Edit3, Phone, MapPin, FileText, X } from 'lucide-react';
import type { User } from '../../types';

interface ProfileViewProps {
  user: User | null;
  onRequestLogin: () => void;
  onUpdateProfile: (updates: Partial<User>) => void;
}

export const ProfileView = ({ user, onRequestLogin, onUpdateProfile }: ProfileViewProps) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [profileName, setProfileName] = useState(user?.name ?? '');
  const [profileEmail, setProfileEmail] = useState(user?.email ?? '');
  const [profilePhone, setProfilePhone] = useState(user?.phone ?? '');
  const [profileLocation, setProfileLocation] = useState(user?.location ?? '');
  const [profileDescription, setProfileDescription] = useState(user?.description ?? '');

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfileEmail(user.email);
      setProfilePhone(user.phone ?? '');
      setProfileLocation(user.location ?? '');
      setProfileDescription(user.description ?? '');
    }
  }, [user]);

  const reviews = [
    {
      id: 'r1',
      title: 'Residencia segura y cómoda',
      rating: 5,
      description: 'Excelente ubicación y atención rápida. Recomendado para estudiantes internacionales.',
      place: 'Residencia Premium Centro'
    },
    {
      id: 'r2',
      title: 'Casa muy tranquila',
      rating: 4,
      description: 'Vecindario amable y muy cerca de la universidad. Ideal para estudiar.',
      place: 'Loft Compartido Eixample'
    }
  ];

  const communities = [
    { id: 'c1', name: 'Estudiantes de Madrid', members: 1_250, description: 'Encuentros, eventos y recomendaciones de alojamiento en Madrid.' },
    { id: 'c2', name: 'Intercambio y Vida Estudiantil', members: 980, description: 'Consejos para vivir y estudiar en España con intercambio cultural.' }
  ];

  const rentals = [
    { id: 'p1', title: 'Estudio Moderno Chamberí', period: 'Ene 2024 - Mar 2024', price: 450, status: 'Finalizado' },
    { id: 'p2', title: 'Loft Compartido Eixample', period: 'Abr 2024 - Jun 2024', price: 380, status: 'Finalizado' }
  ];

  const myReviews = [
    { id: 'w1', place: 'Cocina Compartida - Eixample', text: 'La cocina estaba limpia y con todo el equipamiento necesario.', date: '12 Abr 2024' },
    { id: 'w2', place: 'Habitación doble Madrid', text: 'Muy buena conexión con la universidad y transporte.', date: '28 Mar 2024' }
  ];

  const handleSaveProfile = () => {
    onUpdateProfile({
      name: profileName,
      email: profileEmail,
      phone: profilePhone,
      location: profileLocation,
      description: profileDescription,
    });
    setShowEditModal(false);
  };

  if (!user) {
    return (
      <main className="max-w-5xl mx-auto px-6 py-20">
        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none p-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary/10 text-secondary mx-auto mb-6">
            <MessageCircle className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">Tu perfil te está esperando</h1>
          <p className="mx-auto max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400 mb-8">Inicia sesión para ver tu información, reseñas, comunidades y arriendos anteriores. Si ya tienes cuenta, entra con tus credenciales y accede a tu espacio personal.</p>
          <button
            onClick={onRequestLogin}
            className="inline-flex items-center justify-center rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-secondary/20 hover:bg-secondary/90 transition-colors duration-200"
          >
            Iniciar sesión
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid gap-8 xl:grid-cols-[1.25fr_0.85fr]">
        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-5">
              <div className="relative w-28 h-28 rounded-[28px] overflow-hidden border-4 border-secondary bg-slate-100 dark:bg-slate-800">
                <img
                  src={user.avatar || 'https://avatar.iran.liara.run/public/80'}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute -bottom-2 -right-2 rounded-full bg-white p-2 shadow-lg shadow-slate-200/50 dark:bg-slate-900 dark:shadow-black/20">
                  <Edit3 className="w-4 h-4 text-secondary" />
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-sm text-secondary uppercase tracking-[0.35em] font-semibold">Mi Perfil</p>
                <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">{user.name}</h1>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">{user.description || 'Completa tu perfil para recibir mejores recomendaciones de alojamiento.'}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                    <ShieldCheck className="w-4 h-4" />
                    {user.verified ? 'Identidad verificada' : 'Verificación pendiente'}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <Phone className="w-4 h-4" />
                    {user.phone || 'Teléfono no registrado'}
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowEditModal(true)}
              className="inline-flex items-center justify-center rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-secondary/20 hover:bg-secondary/90 transition-colors duration-200"
            >
              <Edit3 className="w-4 h-4 mr-2" />
              Editar información
            </button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Correo</p>
              <p className="mt-3 text-base font-semibold text-slate-900 dark:text-white">{user.email}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Ubicación</p>
              <p className="mt-3 text-base font-semibold text-slate-900 dark:text-white">{user.location || 'No especificada'}</p>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Datos personales</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Email</p>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{user.email}</p>
              </div>
              <div className="rounded-2xl bg-white p-4 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Phone className="w-4 h-4" />
                  <p className="text-xs uppercase tracking-[0.24em]">Teléfono</p>
                </div>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{user.phone || 'Agregar teléfono'}</p>
              </div>
              <div className="rounded-2xl bg-white p-4 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <MapPin className="w-4 h-4" />
                  <p className="text-xs uppercase tracking-[0.24em]">Ubicación</p>
                </div>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{user.location || 'Agregar ubicación'}</p>
              </div>
              <div className="rounded-2xl bg-white p-4 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <FileText className="w-4 h-4" />
                  <p className="text-xs uppercase tracking-[0.24em]">Sobre mí</p>
                </div>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{user.description || 'Agregar una breve biografía'}</p>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Resumen rápido</p>
              <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">Tu actividad reciente</h2>
            </div>
            <div className="rounded-2xl bg-secondary/10 p-3 text-secondary">
              <Star className="w-5 h-5" />
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Comunidades</p>
              <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{communities.length}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Arriendos anteriores</p>
              <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{rentals.length}</p>
            </div>
          </div>
        </aside>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <section className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Mis comunidades</p>
              <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">Comunidades donde participo</h2>
            </div>
            <button className="rounded-full bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary hover:bg-secondary/20 transition-colors duration-200">
              Ver todas
            </button>
          </div>
          <div className="mt-6 space-y-4">
            {communities.map((community) => (
              <article key={community.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{community.name}</h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{community.description}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">{community.members} miembros</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none p-8">
          <div className="flex items-center gap-3 text-secondary">
            <MessageCircle className="w-5 h-5" />
            <p className="text-sm uppercase tracking-[0.18em] font-semibold">Reseñas recientes</p>
          </div>
          <div className="mt-6 space-y-4">
            {reviews.map((review) => (
              <article key={review.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{review.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{review.place}</p>
                  </div>
                  <span className="text-sm font-semibold text-amber-500">{review.rating} ★</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{review.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none p-8">
          <div className="flex items-center gap-3 text-secondary">
            <CalendarCheck className="w-5 h-5" />
            <p className="text-sm uppercase tracking-[0.18em] font-semibold">Arriendos anteriores</p>
          </div>
          <div className="mt-6 space-y-4">
            {rentals.map((rental) => (
              <article key={rental.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">{rental.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{rental.period}</p>
                  </div>
                  <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">${rental.price}/mes</span>
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Estado: <span className="font-semibold text-slate-900 dark:text-white">{rental.status}</span></p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none p-8">
          <div className="flex items-center gap-3 text-secondary">
            <Star className="w-5 h-5" />
            <p className="text-sm uppercase tracking-[0.18em] font-semibold">Escritas por mí</p>
          </div>
          <div className="mt-6 space-y-4">
            {myReviews.map((item) => (
              <article key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">{item.place}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.text}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{item.date}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[32px] bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-black/20 overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 py-5">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-secondary font-semibold">Editar perfil</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">Actualiza tus datos personales</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
                aria-label="Cerrar edición de perfil"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-6 px-6 py-6 sm:px-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Nombre completo</span>
                  <input
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Correo electrónico</span>
                  <input
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Teléfono</span>
                  <input
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Ubicación</span>
                  <input
                    value={profileLocation}
                    onChange={(e) => setProfileLocation(e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Sobre mí</span>
                <textarea
                  value={profileDescription}
                  onChange={(e) => setProfileDescription(e.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 resize-none"
                />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors sm:w-auto"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  className="w-full rounded-3xl bg-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-secondary/20 hover:bg-secondary/90 transition-colors sm:w-auto"
                >
                  Guardar información
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
