// ============================================
//   LA PLAZUELA – APLICACIÓN PRINCIPAL
// ============================================
//  Estructura de archivos:
//    ├── plazuela.jsx      ← Este archivo (App principal)
//    ├── plazuela.css      ← Estilos globales y animaciones
//    ├── components.jsx    ← Componentes reutilizables UI
//    └── SextoRetos.jsx    ← Retos interactivos 6to grado

import React, { useState } from 'react';
import './plazuela.css';

import { Button3D, GradeCard, SkillModule } from './components.jsx';
import SextoRetos from './SextoRetos.jsx';

import {
    Globe,
    Headphones,
    Mic,
    BookOpen,
    Edit3,
    Trophy,
    Star,
    Flag,
    Map,
    Award,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────
//  PESTAÑAS PRINCIPALES
// ─────────────────────────────────────────────────────────
const TABS = [
    { id: 'ruta',    label: 'Ruta por Grados', activeColor: 'text-[#1cb0f6]' },
    { id: 'modulos', label: 'Habilidades',      activeColor: 'text-[#58cc02]' },
    { id: 'retos',   label: '6to Retos 🏆',     activeColor: 'text-[#ffc800]' },
];

// ─────────────────────────────────────────────────────────
//  APP PRINCIPAL
// ─────────────────────────────────────────────────────────
export default function App() {
    const [activeTab, setActiveTab] = useState('ruta');

    return (
        <div className="min-h-screen bg-[#f7f7f7] font-sans text-gray-800 selection:bg-green-200">

            {/* ── Navbar ── */}
            <nav className="bg-white border-b-2 border-gray-200 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-[#58cc02] p-2 rounded-xl text-white">
                            <Globe size={28} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-extrabold text-[#58cc02] tracking-tight">
                                La Plazuela
                            </h1>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                Lenguas Extranjeras
                            </p>
                        </div>
                    </div>
                    <div className="hidden md:flex gap-4">
                        <Button3D color="white" className="text-gray-400">Iniciar Sesión</Button3D>
                        <Button3D color="green">Comenzar</Button3D>
                    </div>
                </div>
            </nav>

            {/* ── Hero Section ── */}
            <header className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col-reverse md:flex-row items-center gap-12">
                <div className="flex-1 text-center md:text-left">
                    <h2 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-6 leading-tight">
                        Aprende inglés <span className="text-[#1cb0f6]">jugando</span> en tu colegio.
                    </h2>
                    <p className="text-lg md:text-xl text-gray-500 font-medium mb-10 max-w-2xl mx-auto md:mx-0">
                        La nueva plataforma interactiva del Área de Lenguas Extranjeras del Colegio
                        de la Plazuela de Cogua. Desde sexto hasta once, domina el idioma paso a paso.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <Button3D
                            color="green"
                            className="w-full sm:w-auto text-lg px-8 py-4"
                            onClick={() => setActiveTab('retos')}
                        >
                            Empieza tu ruta ahora
                        </Button3D>
                        <Button3D
                            color="white"
                            className="w-full sm:w-auto text-lg px-8 py-4 border-2"
                            onClick={() => setActiveTab('modulos')}
                        >
                            Ver Módulos
                        </Button3D>
                    </div>
                </div>

                {/* Mascota / Ilustración */}
                <div className="flex-1 flex justify-center relative">
                    <div className="absolute inset-0 bg-[#1cb0f6] opacity-10 rounded-full blur-3xl transform scale-150" />
                    <div
                        className="relative text-[150px] md:text-[200px] leading-none animate-bounce"
                        style={{ animationDuration: '3s' }}
                    >
                        🦉
                    </div>
                    <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-3xl border-2 border-gray-200 shadow-xl rotate-12">
                        <span className="text-4xl">🇨🇴 🇬🇧</span>
                    </div>
                </div>
            </header>

            {/* ── Main Content ── */}
            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

                {/* Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="inline-flex bg-gray-200 rounded-2xl p-1 gap-1">
                        {TABS.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-3 rounded-xl font-bold text-base transition-all
                                    ${activeTab === tab.id
                                        ? `bg-white ${tab.activeColor} shadow-sm`
                                        : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── Tab: Ruta por Grados ── */}
                {activeTab === 'ruta' && (
                    <div className="space-y-16 animate-fade-in">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-extrabold text-gray-800 mb-4 flex items-center justify-center gap-3">
                                <Map className="text-[#1cb0f6]" size={36} />
                                Tu Camino de Aprendizaje
                            </h3>
                            <p className="text-gray-500 font-medium max-w-2xl mx-auto">
                                Cada grado tiene un nivel diseñado para ti. Supera las lecciones,
                                gana puntos y desbloquea el siguiente nivel escolar.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative">
                            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-2 bg-gray-200 -z-10 transform -translate-y-1/2 rounded-full" />
                            <GradeCard grade="6"  title="Exploradores Básicos"      color="green"  icon={Flag}   delay={0}   />
                            <GradeCard grade="7"  title="Aventureros A1"            color="blue"   icon={Map}    delay={100} />
                            <GradeCard grade="8"  title="Viajeros A2"               color="yellow" icon={Globe}  delay={200} />
                            <GradeCard grade="9"  title="Conectores B1"             color="orange" icon={Mic}    delay={300} />
                            <GradeCard grade="10" title="Líderes B1+"               color="red"    icon={Award}  delay={400} />
                            <GradeCard grade="11" title="Ciudadanos del Mundo B2"   color="purple" icon={Trophy} delay={500} />
                        </div>
                    </div>
                )}

                {/* ── Tab: Habilidades ── */}
                {activeTab === 'modulos' && (
                    <div className="space-y-16 animate-fade-in">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-extrabold text-gray-800 mb-4 flex items-center justify-center gap-3">
                                <Star className="text-[#ffc800]" size={36} />
                                Entrena tus Habilidades
                            </h3>
                            <p className="text-gray-500 font-medium max-w-2xl mx-auto">
                                Nuestros módulos interactivos te preparan para entender, hablar, leer
                                y escribir como un experto.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <SkillModule
                                title="Listening (Escucha)"
                                desc="Entrena tu oído con diálogos reales, canciones y podcasts adaptados a tu grado."
                                icon={Headphones}
                                colorClass="bg-[#1cb0f6]"
                            />
                            <SkillModule
                                title="Speaking (Habla)"
                                desc="Practica tu pronunciación con nuestro sistema de reconocimiento de voz."
                                icon={Mic}
                                colorClass="bg-[#ff9600]"
                            />
                            <SkillModule
                                title="Reading (Lectura)"
                                desc="Lee historias interactivas, noticias y cuentos con traductor integrado."
                                icon={BookOpen}
                                colorClass="bg-[#58cc02]"
                            />
                            <SkillModule
                                title="Writing (Escritura)"
                                desc="Escribe textos cortos y recibe correcciones inmediatas para mejorar tu gramática."
                                icon={Edit3}
                                colorClass="bg-[#ce82ff]"
                            />
                        </div>

                        <div className="bg-[#1cb0f6] rounded-3xl p-8 text-center text-white mt-12 border-b-8 border-[#1899d6]">
                            <Trophy size={64} className="mx-auto mb-6 text-yellow-300" />
                            <h4 className="text-2xl font-extrabold mb-4">
                                ¡Gana puntos y sube en el ranking de La Plazuela!
                            </h4>
                            <p className="font-medium text-blue-100 mb-8 max-w-xl mx-auto">
                                Compite con tus compañeros de clase y otros grados. Los mejores estudiantes
                                del mes recibirán reconocimientos especiales del Área de Lenguas Extranjeras.
                            </p>
                            <Button3D color="yellow" className="text-gray-900">
                                Ver Ranking Escolar
                            </Button3D>
                        </div>
                    </div>
                )}

                {/* ── Tab: Retos 6to Grado ── */}
                {activeTab === 'retos' && <SextoRetos />}

            </main>

            {/* ── Footer ── */}
            <footer className="bg-white border-t-2 border-gray-200 mt-20 pt-16 pb-8">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                        <div className="flex items-center gap-3">
                            <div className="bg-[#58cc02] p-2 rounded-xl text-white">
                                <Globe size={24} />
                            </div>
                            <div>
                                <h1 className="text-xl font-extrabold text-gray-700 tracking-tight">
                                    I.E. La Plazuela
                                </h1>
                                <p className="text-xs font-bold text-gray-400 uppercase">
                                    Cogua, Cundinamarca
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-6 text-gray-400 font-bold uppercase text-sm">
                            <a href="#" className="hover:text-gray-600">Acerca de</a>
                            <a href="#" className="hover:text-gray-600">Docentes</a>
                            <a href="#" className="hover:text-gray-600">Soporte</a>
                        </div>
                    </div>
                    <div className="text-center text-gray-400 font-medium text-sm border-t-2 border-gray-100 pt-8">
                        <p>
                            © 2026 Colegio de la Plazuela de Cogua – Área de Lenguas Extranjeras.
                            Creado para potenciar el aprendizaje.
                        </p>
                    </div>
                </div>
            </footer>

        </div>
    );
}