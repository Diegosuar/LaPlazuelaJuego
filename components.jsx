// ============================================
//   LA PLAZUELA – COMPONENTES REUTILIZABLES
// ============================================

import React from 'react';
import { Star } from 'lucide-react';

// --- Button3D ---
// Botón gamificado con efecto de presión (border-b-4 activo)
export const Button3D = ({ children, color = 'green', className = '', onClick }) => {
    const colorClasses = {
        green:  'bg-[#58cc02] hover:bg-[#46a302] border-[#58a700] text-white',
        blue:   'bg-[#1cb0f6] hover:bg-[#1899d6] border-[#1899d6] text-white',
        white:  'bg-white hover:bg-gray-50 border-gray-200 text-[#afafaf] hover:text-gray-500',
        yellow: 'bg-[#ffc800] hover:bg-[#e6b400] border-[#e6b400] text-white',
        red:    'bg-[#ff4b4b] hover:bg-[#e04040] border-[#cc3a3a] text-white',
        purple: 'bg-[#ce82ff] hover:bg-[#b86ee6] border-[#a568cc] text-white',
    };

    return (
        <button
            onClick={onClick}
            className={`
                relative font-bold uppercase tracking-wider rounded-2xl px-6 py-3
                border-b-4 active:border-b-0 active:translate-y-1 transition-all
                ${colorClasses[color]} ${className}
            `}
        >
            {children}
        </button>
    );
};

// --- GradeCard ---
// Tarjeta de grado escolar con color e icono configurables
export const GradeCard = ({ grade, title, color, icon: Icon, delay }) => {
    const bgColors = {
        green:  'bg-[#58cc02]',
        blue:   'bg-[#1cb0f6]',
        yellow: 'bg-[#ffc800]',
        orange: 'bg-[#ff9600]',
        red:    'bg-[#ff4b4b]',
        purple: 'bg-[#ce82ff]',
    };

    const shadowColors = {
        green:  'border-[#58a700]',
        blue:   'border-[#1899d6]',
        yellow: 'border-[#e6b400]',
        orange: 'border-[#cc7800]',
        red:    'border-[#ea2b2b]',
        purple: 'border-[#a568cc]',
    };

    return (
        <div
            className={`
                relative flex flex-col items-center p-6 rounded-3xl
                border-b-8 ${bgColors[color]} ${shadowColors[color]} text-white
                transform transition-transform hover:-translate-y-2 cursor-pointer
                animate-fade-in-up
            `}
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="bg-white/20 p-4 rounded-full mb-4">
                <Icon size={40} className="text-white" />
            </div>
            <h3 className="text-3xl font-extrabold mb-1">{grade}º</h3>
            <p className="font-bold text-white/90 text-center">{title}</p>

            {/* Estrellita decorativa */}
            <div className="absolute -top-3 -right-3 bg-white text-yellow-400 p-2 rounded-full shadow-md border-2 border-gray-100">
                <Star size={16} fill="currentColor" />
            </div>
        </div>
    );
};

// --- SkillModule ---
// Módulo de habilidad (Listening, Speaking, Reading, Writing)
export const SkillModule = ({ title, desc, icon: Icon, colorClass }) => (
    <div className="bg-white p-6 rounded-3xl border-2 border-gray-200 border-b-8 hover:border-gray-300 transition-all flex items-start gap-4 cursor-pointer">
        <div className={`p-4 rounded-2xl ${colorClass} text-white`}>
            <Icon size={32} />
        </div>
        <div>
            <h4 className="text-xl font-bold text-gray-700 mb-2">{title}</h4>
            <p className="text-gray-500 font-medium">{desc}</p>
        </div>
    </div>
);
