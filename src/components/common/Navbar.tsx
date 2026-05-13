import { Heart, Bell, Moon, Sun, Menu, X, User, LogOut, Settings, Camera } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (view: string) => void;
  isLoggedIn: boolean;
  user: { name: string; email: string; avatar?: string } | null;
  onLogin: (email: string, password: string) => void;
  onRegister: (name: string, email: string, password: string) => void;
  onSocialLogin: (provider: 'google' | 'facebook', userData: any) => void;
  onLogout: () => void;
  onUpdateProfileImage: (imageUrl: string) => void;
  showLoginModal: boolean;
  onOpenLoginModal: () => void;
  onCloseLoginModal: () => void;
}

export const Navbar = ({ 
  darkMode, 
  onToggleTheme, 
  onNavigate, 
  isLoggedIn, 
  user, 
  onLogin, 
  onRegister, 
  onSocialLogin,
  onLogout, 
  onUpdateProfileImage,
  showLoginModal,
  onOpenLoginModal,
  onCloseLoginModal,
}: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [forgotPasswordSent, setForgotPasswordSent] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isLoading, setIsLoading] = useState(false);

  const navItems = [
    { label: 'Buscar alojamiento', href: 'search' },
    { label: 'Comunidad', href: 'community' },
    { label: 'Mi Perfil', href: 'profile' },
    { label: 'Publicar habitación', href: 'list-room' },
    { label: 'Ayuda', href: 'help' },
  ];

  const handleNavigation = (href: string) => {
    onNavigate(href);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(loginData.email, loginData.password);
    onCloseLoginModal();
    setLoginData({ email: '', password: '' });
  };

  const handleLogout = () => {
    onLogout();
    setProfileMenuOpen(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        onUpdateProfileImage(imageUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 8;
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    setIsLoading(true);
    try {
      // Simulación de autenticación social
      // En un entorno real, aquí irían las llamadas a las APIs de Google/Facebook
      const mockUserData = provider === 'google' 
        ? {
            name: 'Usuario Google',
            email: 'usuario@gmail.com',
            avatar: 'https://lh3.googleusercontent.com/a/default-avatar',
            provider: 'google'
          }
        : {
            name: 'Usuario Facebook',
            email: 'usuario@facebook.com',
            avatar: 'https://graph.facebook.com/default-avatar/picture',
            provider: 'facebook'
          };

      onSocialLogin(provider, mockUserData);
      onCloseLoginModal();
      setShowRegisterModal(false);
    } catch (error) {
      setErrors({ social: 'Error al conectar con ' + provider });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: {[key: string]: string} = {};

    if (!registerData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!validateEmail(registerData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!validatePassword(registerData.password)) {
      newErrors.password = 'La contraseña debe tener al menos 8 caracteres';
    }

    if (registerData.password !== registerData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onRegister(registerData.name, registerData.email, registerData.password);
      setShowRegisterModal(false);
      setRegisterData({ name: '', email: '', password: '', confirmPassword: '' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 border-b bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-indigo-100 dark:border-slate-800 shadow-sm dark:shadow-lg transition-colors duration-300">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center">
          <button
            onClick={() => handleNavigation('home')}
            className="text-2xl font-black text-primary dark:text-white tracking-tighter italic group hover:text-secondary dark:hover:text-indigo-400 transition-colors duration-300 cursor-pointer"
          >
            UNI<span className="text-secondary">STAY</span>
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavigation(item.href)}
              className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-secondary dark:hover:text-indigo-400 transition-colors duration-300 relative group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-secondary to-primary group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-6">
          {/* Notifications */}
          <button
            className="text-slate-600 dark:text-slate-400 hover:text-secondary dark:hover:text-indigo-400 hover:scale-110 active:scale-95 transition-all duration-300 relative"
            aria-label="Notificaciones"
            title="Notificaciones"
          >
            <Bell className="w-5 transition-transform duration-300" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </button>

          {/* Favorites */}
          <button
            className="text-slate-600 dark:text-slate-400 hover:text-red-500 hover:scale-110 active:scale-95 transition-all duration-300"
            aria-label="Favoritos"
            title="Favoritos"
          >
            <Heart className="w-5 transition-transform duration-300" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-secondary dark:hover:text-indigo-400 transition-all duration-300 hover:scale-105 active:scale-95"
            aria-label="Cambiar tema"
            title={darkMode ? 'Modo claro' : 'Modo oscuro'}
          >
            {darkMode ? (
              <Sun className="w-5 animate-spin" style={{ animationDuration: '20s' }} />
            ) : (
              <Moon className="w-5" />
            )}
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 hover:scale-105 active:scale-95"
              aria-label="Perfil de usuario"
            >
              {isLoggedIn && user ? (
                <div className="w-8 h-8 rounded-full border-2 border-secondary dark:border-indigo-400 overflow-hidden">
                  <img
                    src={user.avatar || 'https://avatar.iran.liara.run/public/30'}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <User className="w-5 text-slate-600 dark:text-slate-400" />
              )}
            </button>

            {/* Profile Dropdown */}
            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 z-50">
                {isLoggedIn && user ? (
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full border-2 border-secondary dark:border-indigo-400 overflow-hidden">
                        <img
                          src={user.avatar || 'https://avatar.iran.liara.run/public/30'}
                          alt={user.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{user.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{user.email}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block">
                        <span className="sr-only">Cambiar imagen de perfil</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                          id="profile-image"
                        />
                        <button
                          onClick={() => document.getElementById('profile-image')?.click()}
                          className="flex items-center gap-2 w-full px-3 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors duration-200"
                        >
                          <Camera className="w-4 h-4" />
                          Cambiar foto
                        </button>
                      </label>
                      <button
                        onClick={() => {
                          handleNavigation('profile');
                          setProfileMenuOpen(false);
                        }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors duration-200"
                      >
                        <User className="w-4 h-4" />
                        Mi Perfil
                      </button>
                      <button className="flex items-center gap-2 w-full px-3 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors duration-200">
                        <Settings className="w-4 h-4" />
                        Configuración
                      </button>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors duration-200"
                      >
                        <LogOut className="w-4 h-4" />
                        Cerrar sesión
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 space-y-2">
                    <button
                      onClick={() => {
                        onOpenLoginModal();
                        setProfileMenuOpen(false);
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors duration-200"
                    >
                      <User className="w-4 h-4" />
                      Iniciar sesión
                    </button>
                    <button
                      onClick={() => {
                        setShowRegisterModal(true);
                        setProfileMenuOpen(false);
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-left text-sm text-secondary hover:bg-secondary/10 rounded-md transition-colors duration-200"
                    >
                      <User className="w-4 h-4" />
                      Crear cuenta
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-600 dark:text-slate-400 hover:text-secondary dark:hover:text-indigo-400 transition-all"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-indigo-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 animate-slideIn">
          <button
            onClick={() => handleNavigation('home')}
            className="block w-full text-left px-4 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-secondary/10 dark:hover:bg-secondary/20 hover:text-secondary dark:hover:text-indigo-400 transition-all duration-300"
          >
            Inicio
          </button>
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavigation(item.href)}
              className="block w-full text-left px-4 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-secondary/10 dark:hover:bg-secondary/20 hover:text-secondary dark:hover:text-indigo-400 transition-all duration-300"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-black/60 via-black/70 to-black/60 backdrop-blur-md animate-fadeIn">
          {/* Close on overlay click */}
          <div
            className="absolute inset-0 cursor-pointer"
            onClick={onCloseLoginModal}
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-md h-auto max-h-[85vh] bg-white dark:bg-slate-950 rounded-3xl shadow-2xl shadow-black/40 overflow-hidden animate-slideDown border border-slate-100 dark:border-slate-900 flex flex-col">
            {/* Decorative gradient background */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-64 h-64 bg-gradient-to-br from-secondary/10 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Content */}
            <div className="relative p-6 sm:p-8 overflow-y-auto">
              {/* Close Button */}
              <button
                type="button"
                onClick={onCloseLoginModal}
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 hover:scale-110 active:scale-95 z-10"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  Bienvenido de vuelta
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Inicia sesión para acceder a tu cuenta
                </p>
              </div>

              {/* Social Login Buttons */}
              <div className="space-y-3 mb-6">
                <button
                  onClick={() => handleSocialLogin('google')}
                  disabled={isLoading}
                  className="w-full group relative flex items-center justify-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl hover:border-secondary/30 dark:hover:border-secondary/30 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-slate-700 dark:text-slate-300 font-semibold text-sm">
                    {isLoading ? 'Conectando...' : 'Google'}
                  </span>
                </button>

                <button
                  onClick={() => handleSocialLogin('facebook')}
                  disabled={isLoading}
                  className="w-full group relative flex items-center justify-center gap-3 px-4 py-3 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30"
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="font-semibold text-sm">
                    {isLoading ? 'Conectando...' : 'Facebook'}
                  </span>
                </button>
              </div>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 bg-white dark:bg-slate-950 text-slate-500 dark:text-slate-500 text-xs font-medium uppercase tracking-wider">
                    O continúa con email
                  </span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    placeholder="ejemplo@unistay.com"
                    className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:border-secondary focus:bg-white dark:focus:bg-slate-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-secondary/20"
                    required
                    autoFocus
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white">
                      Contraseña
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        onCloseLoginModal();
                        setShowForgotPasswordModal(true);
                      }}
                      className="text-xs font-medium text-secondary hover:text-secondary/80 transition-colors"
                    >
                      ¿Olvidaste?
                    </button>
                  </div>
                  <input
                    type="password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:border-secondary focus:bg-white dark:focus:bg-slate-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-secondary/20"
                    required
                  />
                </div>

                {/* Buttons */}
                <button
                  type="submit"
                  className="w-full mt-8 bg-gradient-to-r from-secondary to-purple-600 text-white font-semibold py-3 px-4 rounded-2xl hover:from-secondary/90 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-secondary/30"
                >
                  Iniciar sesión
                </button>

                <button
                  type="button"
                  onClick={onCloseLoginModal}
                  className="w-full text-slate-600 dark:text-slate-400 font-semibold py-3 px-4 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300"
                >
                  Cancelar
                </button>

                {/* Sign up link */}
                <p className="text-center text-sm text-slate-600 dark:text-slate-400 mt-6">
                  ¿No tienes cuenta?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onCloseLoginModal();
                      setShowRegisterModal(true);
                    }}
                    className="font-semibold text-secondary hover:text-secondary/80 transition-colors"
                  >
                    Crea una aquí
                  </button>
                </p>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 min-h-screen bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-xl h-auto max-h-[85vh] rounded-[28px] border border-white/10 bg-white dark:bg-slate-950 shadow-2xl shadow-black/20 overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => setShowRegisterModal(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors duration-200 z-10"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-6 sm:p-8 overflow-y-auto">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Crear Cuenta</h3>
            
            {/* Social Login Buttons */}
            <div className="space-y-3 mb-6">
              <button
                onClick={() => handleSocialLogin('google')}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors duration-200 disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  {isLoading ? 'Conectando...' : 'Continuar con Google'}
                </span>
              </button>

              <button
                onClick={() => handleSocialLogin('facebook')}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#1877F2] text-white rounded-lg hover:bg-[#166FE5] transition-colors duration-200 disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span className="font-medium">
                  {isLoading ? 'Conectando...' : 'Continuar con Facebook'}
                </span>
              </button>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300 dark:border-slate-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400">O</span>
              </div>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  value={registerData.name}
                  onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary focus:border-transparent ${
                    errors.name ? 'border-red-500' : 'border-slate-300 dark:border-slate-600'
                  }`}
                  required
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary focus:border-transparent ${
                    errors.email ? 'border-red-500' : 'border-slate-300 dark:border-slate-600'
                  }`}
                  required
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Contraseña *
                </label>
                <input
                  type="password"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary focus:border-transparent ${
                    errors.password ? 'border-red-500' : 'border-slate-300 dark:border-slate-600'
                  }`}
                  required
                />
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Confirmar contraseña *
                </label>
                <input
                  type="password"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary focus:border-transparent ${
                    errors.confirmPassword ? 'border-red-500' : 'border-slate-300 dark:border-slate-600'
                  }`}
                  required
                />
                {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-secondary text-white py-2 px-4 rounded-md hover:bg-secondary/90 transition-colors duration-200"
                >
                  Crear Cuenta
                </button>
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="flex-1 bg-slate-300 dark:bg-slate-600 text-slate-700 dark:text-slate-300 py-2 px-4 rounded-md hover:bg-slate-400 dark:hover:bg-slate-500 transition-colors duration-200"
                >
                  Cancelar
                </button>
              </div>
            </form>
            </div>
          </div>
        </div>
      )}

      {/* Forgot Password Modal */}
      {showForgotPasswordModal && (
        <div className="fixed inset-0 z-50 min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-black/60 via-black/70 to-black/60 backdrop-blur-md animate-fadeIn">
          {/* Close on overlay click */}
          <div
            className="absolute inset-0 cursor-pointer"
            onClick={() => {
              setShowForgotPasswordModal(false);
              setForgotPasswordEmail('');
              setForgotPasswordSent(false);
            }}
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-md h-auto bg-white dark:bg-slate-950 rounded-3xl shadow-2xl shadow-black/40 overflow-hidden animate-slideDown border border-slate-100 dark:border-slate-900 flex flex-col">
            {/* Decorative gradient background */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-64 h-64 bg-gradient-to-br from-secondary/10 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Content */}
            <div className="relative p-6 sm:p-8 overflow-y-auto">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => {
                  setShowForgotPasswordModal(false);
                  setForgotPasswordEmail('');
                  setForgotPasswordSent(false);
                }}
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 hover:scale-110 active:scale-95 z-10"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>

              {!forgotPasswordSent ? (
                <>
                  {/* Header */}
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                      Recuperar Contraseña
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
                    </p>
                  </div>

                  {/* Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (validateEmail(forgotPasswordEmail)) {
                        setForgotPasswordSent(true);
                      } else {
                        setErrors({ email: 'Por favor ingresa un correo válido' });
                      }
                    }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        value={forgotPasswordEmail}
                        onChange={(e) => {
                          setForgotPasswordEmail(e.target.value);
                          setErrors({});
                        }}
                        placeholder="ejemplo@unistay.com"
                        className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:border-secondary focus:bg-white dark:focus:bg-slate-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        required
                        autoFocus
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
                    </div>

                    {/* Buttons */}
                    <button
                      type="submit"
                      className="w-full mt-8 bg-gradient-to-r from-secondary to-purple-600 text-white font-semibold py-3 px-4 rounded-2xl hover:from-secondary/90 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-secondary/30"
                    >
                      Enviar Enlace de Recuperación
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotPasswordModal(false);
                        onOpenLoginModal();
                        setForgotPasswordEmail('');
                      }}
                      className="w-full text-slate-600 dark:text-slate-400 font-semibold py-3 px-4 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300"
                    >
                      Volver al Login
                    </button>
                  </form>
                </>
              ) : (
                <>
                  {/* Success Message */}
                  <div className="text-center">
                    {/* Success Icon */}
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-6 mx-auto">
                      <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                      ¡Email Enviado!
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
                      Hemos enviado un enlace de recuperación a:
                    </p>
                    <p className="text-slate-900 dark:text-white font-semibold mb-8 break-all px-4">
                      {forgotPasswordEmail}
                    </p>

                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4 mb-8">
                      <p className="text-sm text-blue-900 dark:text-blue-300">
                        <strong>Revisa tu bandeja de entrada y/o spam.</strong> El enlace expirará en 24 horas.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotPasswordModal(false);
                        setForgotPasswordEmail('');
                        setForgotPasswordSent(false);
                      }}
                      className="w-full bg-gradient-to-r from-secondary to-purple-600 text-white font-semibold py-3 px-4 rounded-2xl hover:from-secondary/90 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-secondary/30"
                    >
                      Cerrar
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};