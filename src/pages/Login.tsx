"use client";

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/auth/AuthProvider';

const Login = () => {
  const navigate = useNavigate();
  const { session } = useAuth();

  // Redirigir si ya hay una sesión activa
  useEffect(() => {
    if (session) {
      navigate('/');
    }
  }, [session, navigate]);

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <div className="ambient ambient-1" />
      <div className="ambient ambient-2" />
      
      <div className="relative z-10 max-w-[440px] w-full mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-[#141416] border border-[rgba(255,255,255,0.14)] rounded-[24px] p-8 overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(201,169,110,0.4)] to-transparent" />
          
          <div className="text-center mb-8">
            <div className="font-playfair text-4xl text-[#c9a96e] mb-2">
              <span className="italic">Há</span>bito
            </div>
            <p className="text-[rgba(240,237,232,0.45)] text-sm">
              Inicia sesión para comenzar tu viaje
            </p>
          </div>

          <div className="mb-6">
            <Auth
              supabaseClient={supabase}
              providers={[]}
              appearance={{
                theme: ThemeSupa,
                variables: {
                  default: {
                    colors: {
                      brand: '#c9a96e',
                      brandAccent: '#d4b47a',
                      inputBackground: '#1a1a1d',
                      inputBorder: 'rgba(255,255,255,0.07)',
                      inputBorderHover: 'rgba(255,255,255,0.14)',
                      inputText: '#f0ede8',
                      inputTextPlaceholder: 'rgba(240,237,232,0.45)',
                    },
                    radii: {
                      button: '12px',
                      input: '12px',
                    },
                  },
                },
              }}
              theme="dark"
              showLinks={true}
              localization={{
                variables: {
                  sign_in: {
                    email_label: 'Correo electrónico',
                    password_label: 'Contraseña',
                    button_label: 'Iniciar sesión',
                    loading_button_label: 'Iniciando sesión...',
                    social_provider_text: 'Entrar con {{provider}}',
                    link_text: '¿Ya tienes una cuenta? Inicia sesión',
                  },
                  sign_up: {
                    email_label: 'Correo electrónico',
                    password_label: 'Contraseña',
                    button_label: 'Registrarse',
                    loading_button_label: 'Registrando...',
                    link_text: '¿No tienes cuenta? Regístrate',
                  },
                },
              }}
            />
          </div>

          <div className="text-center">
            <p className="text-[rgba(240,237,232,0.45)] text-xs">
              Al iniciar sesión, aceptas nuestros términos y condiciones
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;