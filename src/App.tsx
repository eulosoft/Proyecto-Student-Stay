import { useState, useMemo, useEffect } from 'react';
import {
  Navbar,
  Hero,
  UniversityCard,
  ListingCard,
  FilterBar,
  ListingDetails,
  Breadcrumb,
  SearchView,
  CommunityView,
  ListRoomView,
  HelpView,
  ProfileView,
  Footer,
  ListingCardSkeleton,
  FeaturesSection,
  ToastContainer,
  useToast,
} from './components';
import type { University, Listing, View, User } from './types';

const MOCK_UNIVERSITIES: University[] = [
  { 
    id: '1', 
    name: 'Madrid Central', 
    availableCount: 320, 
    image: 'https://images.unsplash.com/photo-1559291001-693fb9166cba?auto=format&fit=crop&q=80&w=500' 
  },
  { 
    id: '2', 
    name: 'Barcelona Campus', 
    availableCount: 145, 
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=500' 
  },
  { 
    id: '3', 
    name: 'Valencia Tech', 
    availableCount: 89, 
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=500' 
  },
  { 
    id: '4', 
    name: 'Sevilla Heritage', 
    availableCount: 210, 
    image: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&q=80&w=500' 
  },
];
const MOCK_LISTINGS: Listing[] = [
  {
    id: 'l1',
    title: 'Estudio Moderno Chamberí',
    location: 'Chamberí, Madrid',
    price: 450,
    distance: '5 min',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=600',
    amenities: ['wifi', 'ac', 'kitchen'],
    maxCapacity: 1,
    currentTenants: 0,
    type: 'room',
    description: 'Estudio luminoso recién reformado ideal para estudiantes de postgrado.'
  },
  {
    id: 'l2',
    title: 'Loft Compartido Eixample',
    location: 'Eixample, Barcelona',
    price: 380,
    distance: '10 min',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=600',
    amenities: ['wifi', 'kitchen'],
    maxCapacity: 3,
    currentTenants: 2,
    type: 'apartment',
    description: 'Espacio amplio con techos altos y excelente conexión de transporte.'
  },
  {
    id: 'l3',
    title: 'Residencia Premium Centro',
    location: 'Valencia Centro',
    price: 520,
    distance: '2 min',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=600',
    amenities: ['wifi', 'ac'],
    maxCapacity: 4,
    currentTenants: 4,
    type: 'room',
    description: 'Habitación en residencia con todos los servicios incluidos y zonas comunes.'
  }
];

function App() {
  
  // --- Lógica de Modo Oscuro ---
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    // Si no hay tema guardado, default a light
    if (!savedTheme) {
      localStorage.setItem('theme', 'light');
      return false;
    }
    return savedTheme === 'dark';
  });

  useEffect(() => {
    // Aplicar el tema inicial inmediatamente
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []); // Solo se ejecuta al montar

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);


  
  // --- Estados de Datos y UI ---
  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS);
  const [view, setView] = useState<View>('home');
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // --- Estados de Usuario ---
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('unistay-user');
    return saved ? JSON.parse(saved) : null;
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  // --- Toast Notifications ---
  const { toasts, addToast, removeToast } = useToast();

  
  
  // Simulamos una carga inicial de datos (Backend Mock)
  useEffect(() => {
    const timer = setTimeout(() => {
      setListings(MOCK_LISTINGS);
      setIsLoading(false);
    }, 2000); // 2 segundos de espera para apreciar el Skeleton
    
    return () => clearTimeout(timer);
  }, []);


  // 2. Buscamos el objeto completo del listado seleccionado basándonos en su ID
  const selectedListing = useMemo(() => {
    return listings.find(l => l.id === selectedListingId) || null;
  }, [listings, selectedListingId]);

  // 3. Lógica de filtrado (ahora usa el estado 'listings')
  const filteredListings = useMemo(() => {
    return listings.filter(l => {
      const matchPrice = l.price <= maxPrice;
      const matchType = selectedType === 'all' || l.type === selectedType;
      return matchPrice && matchType;
    });
  }, [listings, maxPrice, selectedType]);

  // 4. Función para manejar la reserva
  const handleReserve = (id: string) => {
    setListings(prev => prev.map(l => {
      if (l.id === id && l.currentTenants < l.maxCapacity) {
        return { ...l, currentTenants: l.currentTenants + 1 };
      }
      return l;
    }));
    addToast('¡Reserva realizada con éxito! 🎉', 'success', 4000);
  };

  // 5. Funciones de autenticación
  const handleLogin = (email: string, password: string) => {
    // Simulación de login
    if (email && password) {
      setUser({
        name: 'Usuario Demo',
        email,
        avatar: 'https://avatar.iran.liara.run/public/80',
        phone: '+34 600 123 456',
        location: 'Madrid, España',
        description: 'Apasionado por encontrar el mejor lugar para estudiar y compartir experiencias.',
        verified: true,
      });
      setIsLoggedIn(true);
      addToast('¡Inicio de sesión exitoso! 👋', 'success', 3000);
    }
  };

  const handleRegister = (name: string, email: string, password: string) => {
    // Simulación de registro
    if (name && email && password) {
      setUser({
        name,
        email,
        avatar: 'https://avatar.iran.liara.run/public/80',
        phone: '+34 600 123 456',
        location: 'Madrid, España',
        description: 'Nuevo miembro de UniStay listo para encontrar alojamiento ideal.',
        verified: true,
      });
      setIsLoggedIn(true);
      addToast('¡Cuenta creada exitosamente! 🎉', 'success', 3000);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    addToast('Sesión cerrada correctamente', 'info', 3000);
  };

  const handleUpdateProfileImage = (imageUrl: string) => {
    if (user) {
      setUser({ ...user, avatar: imageUrl });
      addToast('Imagen de perfil actualizada! 📸', 'success', 3000);
    }
  };

  const handleUpdateProfileDetails = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
      addToast('Datos del perfil actualizados', 'success', 3000);
    }
  };

  const handleSocialLogin = (provider: 'google' | 'facebook', userData: any) => {
    // Simulación de login social
    setUser({
      name: userData.name,
      email: userData.email,
      avatar: userData.avatar,
      phone: provider === 'google' ? '+34 600 654 321' : '+34 600 987 654',
      location: 'Barcelona, España',
      description: 'Usuario social autenticado listo para encontrar alojamiento conectado.',
      verified: true,
    });
    setIsLoggedIn(true);
    addToast(`¡Conectado con ${provider === 'google' ? 'Google' : 'Facebook'}! 👋`, 'success', 3000);
  };

  const openLoginModal = () => setShowLoginModal(true);
  const closeLoginModal = () => setShowLoginModal(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('unistay-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('unistay-user');
    }
  }, [user]);

  // Función para manejar la navegación
  const handleNavigate = (newView: string) => {
    setView(newView as View);
    window.scrollTo(0, 0);
  };

  // Determinar el breadcrumb según la vista
  const getBreadcrumbItems = () => {
    const items = [];
    if (view === 'details') {
      items.push({ label: 'Búsqueda', href: 'home' });
      items.push({ label: selectedListing?.title || 'Detalles', active: true });
    } else if (view === 'search') {
      items.push({ label: 'Búsqueda Avanzada', active: true });
    } else if (view === 'community') {
      items.push({ label: 'Comunidad', active: true });
    } else if (view === 'list-room') {
      items.push({ label: 'Publicar Alojamiento', active: true });
    } else if (view === 'help') {
      items.push({ label: 'Centro de Ayuda', active: true });
    } else if (view === 'profile') {
      items.push({ label: 'Mi Perfil', active: true });
    }
    return items;
  };

  return (
    
    // Agregamos la clase 'dark' condicionalmente
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        {/* Navbar con navegación */}
        <Navbar 
          darkMode={darkMode} 
          onToggleTheme={toggleDarkMode}
          onNavigate={handleNavigate}
          isLoggedIn={isLoggedIn}
          user={user}
          onLogin={handleLogin}
          onRegister={handleRegister}
          onSocialLogin={handleSocialLogin}
          onLogout={handleLogout}
          onUpdateProfileImage={handleUpdateProfileImage}
          showLoginModal={showLoginModal}
          onOpenLoginModal={openLoginModal}
          onCloseLoginModal={closeLoginModal}
        />
        
        {/* Breadcrumb - mostrar solo si no es home o details al inicio */}
        {(view !== 'home' && view !== 'details') && (
          <Breadcrumb 
            items={getBreadcrumbItems()} 
            onNavigate={handleNavigate}
          />
        )}

        <div className="grow">
          {view === 'home' && <Hero />}
          {view === 'home' && <FeaturesSection />}

          {/* Contenido según la vista */}
          {view === 'home' && (
            <main className="max-w-7xl mx-auto px-8 mt-12 mb-20">
              <div className="space-y-24">
                <section>
                  <h2 className="text-3xl font-extrabold text-primary dark:text-white mb-10 italic uppercase tracking-tight">
                    Listados Disponibles
                  </h2>
                  <FilterBar 
                    maxPrice={maxPrice} 
                    setMaxPrice={setMaxPrice} 
                    selectedType={selectedType} 
                    setSelectedType={setSelectedType} 
                  />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                    {isLoading ? (
                      Array.from({ length: 6 }).map((_, i) => (
                        <ListingCardSkeleton key={i} />
                      ))
                    ) : (
                      filteredListings.map(listing => (
                        <div 
                          key={listing.id} 
                          onClick={() => {
                            setSelectedListingId(listing.id);
                            handleNavigate('details');
                          }} 
                          className="cursor-pointer transition-transform hover:scale-[1.02]"
                        >
                          <ListingCard listing={listing} />
                        </div>
                      ))
                    )}  
                  </div>
                </section>              
                <section className="pb-20">
                  <h2 className="text-3xl font-extrabold text-primary mb-10 italic tracking-tight uppercase">
                    Universidades Populares
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {MOCK_UNIVERSITIES.map((uni) => (
                      <UniversityCard key={uni.id} uni={uni} />
                    ))}
                  </div>
                </section>
              </div>
            </main>
          )}

          {view === 'details' && selectedListing && (
            <main className="max-w-7xl mx-auto px-8 mt-12 mb-20">
              <Breadcrumb 
                items={getBreadcrumbItems()} 
                onNavigate={handleNavigate}
              />
              <ListingDetails 
                listing={selectedListing} 
                onBack={() => handleNavigate('home')} 
                onReserve={() => handleReserve(selectedListing.id)}
              />
            </main>
          )}

          {view === 'search' && <SearchView />}
          {view === 'community' && <CommunityView />}
          {view === 'list-room' && <ListRoomView />}
          {view === 'help' && <HelpView />}
          {view === 'profile' && <ProfileView user={user} onRequestLogin={openLoginModal} onUpdateProfile={handleUpdateProfileDetails} />}
        </div>

        <ToastContainer toasts={toasts} onRemove={removeToast} />
        <Footer />
      </div>
    </div>
  );
}


export default App;