// ============================================
//   LA PLAZUELA – RETOS INTERACTIVOS: 6TO GRADO
// ============================================
// Actividades: Ser/Estar · Vocabulario · Sopa de Letras · Match de Profesiones

import React, { useState, useCallback } from 'react';
import { Button3D } from './components.jsx';
import {
    Star, RotateCcw, CheckCircle, XCircle, Lightbulb,
    Search, Shuffle, BookOpen, Trophy, ChevronRight
} from 'lucide-react';

// ─────────────────────────────────────────────────────────
//  DATOS DE CONTENIDO
// ─────────────────────────────────────────────────────────

// 1) SER / ESTAR – Oraciones fill-in-the-blank
const SER_ESTAR_QUESTIONS = [
    {
        id: 1,
        sentence: "She ___ a nurse. She works at the hospital.",
        answer: "is",
        options: ["is", "are", "am"],
        hint: "Use 'is' for he/she/it with permanent descriptions (profession).",
        emoji: "👩‍⚕️"
    },
    {
        id: 2,
        sentence: "They ___ tired after a long day at work.",
        answer: "are",
        options: ["is", "are", "am"],
        hint: "Use 'are' for they/we/you with temporary states.",
        emoji: "😴"
    },
    {
        id: 3,
        sentence: "I ___ a student at La Plazuela school.",
        answer: "am",
        options: ["is", "are", "am"],
        hint: "Use 'am' for I (first person singular).",
        emoji: "🎒"
    },
    {
        id: 4,
        sentence: "The doctor ___ very busy today.",
        answer: "is",
        options: ["is", "are", "am"],
        hint: "'Today' signals a temporary state – but 'is' still matches he/she.",
        emoji: "🩺"
    },
    {
        id: 5,
        sentence: "We ___ from Cogua, Cundinamarca.",
        answer: "are",
        options: ["is", "are", "am"],
        hint: "Origin is permanent – use 'are' for we.",
        emoji: "🏡"
    },
    {
        id: 6,
        sentence: "The teacher ___ happy because the class did great!",
        answer: "is",
        options: ["is", "are", "am"],
        hint: "Happy is an emotional state for he/she.",
        emoji: "🎉"
    },
    {
        id: 7,
        sentence: "You ___ a great engineer.",
        answer: "are",
        options: ["is", "are", "am"],
        hint: "'Are' goes with you (singular or plural).",
        emoji: "🔧"
    },
    {
        id: 8,
        sentence: "The chef ___ cooking in the kitchen.",
        answer: "is",
        options: ["is", "are", "am"],
        hint: "She/He action → is + verb-ing (present continuous).",
        emoji: "👨‍🍳"
    },
];

// 2) VOCABULARIO DE PROFESIONES – Tarjetas flip
const VOCAB_CARDS = [
    { emoji: '👨‍⚕️', english: 'Doctor',      spanish: 'Médico',       desc: 'Heals sick people' },
    { emoji: '👩‍🏫', english: 'Teacher',     spanish: 'Profesora',    desc: 'Teaches students' },
    { emoji: '👨‍🍳', english: 'Chef',         spanish: 'Chef/Cocinero',desc: 'Cooks food' },
    { emoji: '👮',   english: 'Police Officer',spanish: 'Policía',    desc: 'Protects people' },
    { emoji: '👩‍🔬', english: 'Scientist',    spanish: 'Científica',   desc: 'Does research' },
    { emoji: '✈️',   english: 'Pilot',        spanish: 'Piloto',       desc: 'Flies planes' },
    { emoji: '🔧',   english: 'Engineer',     spanish: 'Ingeniero',    desc: 'Builds & designs' },
    { emoji: '🎨',   english: 'Artist',       spanish: 'Artista',      desc: 'Creates art & paintings' },
    { emoji: '⚽',   english: 'Athlete',      spanish: 'Deportista',   desc: 'Practices sports' },
    { emoji: '🏛️',   english: 'Lawyer',       spanish: 'Abogado/a',    desc: 'Defends people in court' },
    { emoji: '🌱',   english: 'Farmer',       spanish: 'Agricultor',   desc: 'Grows food' },
    { emoji: '🎵',   english: 'Musician',     spanish: 'Músico',       desc: 'Plays instruments' },
];

// 3) SOPA DE LETRAS – Profesiones en inglés
const WORD_SEARCH_WORDS = ['DOCTOR', 'TEACHER', 'PILOT', 'CHEF', 'LAWYER', 'ARTIST', 'FARMER', 'NURSE'];

// Grid de 12×12 con palabras escondidas
const WORD_SEARCH_GRID = [
    ['D','O','C','T','O','R','X','P','L','Z','Q','W'],
    ['Y','A','R','T','I','S','T','I','K','M','N','E'],
    ['X','F','L','A','W','Y','E','R','J','O','B','C'],
    ['T','E','A','C','H','E','R','O','P','G','C','H'],
    ['N','U','R','S','E','D','F','Z','Q','T','A','E'],
    ['P','I','L','O','T','K','V','A','X','P','H','F'],
    ['M','Q','B','C','H','E','F','W','R','L','M','N'],
    ['F','A','R','M','E','R','T','N','Y','U','S','V'],
    ['D','K','Z','O','P','Q','B','X','M','I','L','E'],
    ['C','R','T','Y','A','W','S','N','F','G','H','J'],
    ['L','Q','A','R','T','I','S','T','X','Z','V','K'],
    ['B','P','W','N','O','D','T','V','C','Y','Q','M'],
];

// Posiciones (fila, col) de cada palabra en el grid:
const WORD_POSITIONS = {
    DOCTOR:  [{r:0,c:0},{r:0,c:1},{r:0,c:2},{r:0,c:3},{r:0,c:4},{r:0,c:5}],
    ARTIST:  [{r:1,c:2},{r:1,c:3},{r:1,c:4},{r:1,c:5},{r:1,c:6},{r:1,c:7}],
    LAWYER:  [{r:2,c:2},{r:2,c:3},{r:2,c:4},{r:2,c:5},{r:2,c:6},{r:2,c:7}],
    TEACHER: [{r:3,c:1},{r:3,c:2},{r:3,c:3},{r:3,c:4},{r:3,c:5},{r:3,c:6},{r:3,c:7}],
    NURSE:   [{r:4,c:0},{r:4,c:1},{r:4,c:2},{r:4,c:3},{r:4,c:4}],
    PILOT:   [{r:5,c:0},{r:5,c:1},{r:5,c:2},{r:5,c:3},{r:5,c:4}],
    CHEF:    [{r:6,c:3},{r:6,c:4},{r:6,c:5},{r:6,c:6}],
    FARMER:  [{r:7,c:0},{r:7,c:1},{r:7,c:2},{r:7,c:3},{r:7,c:4},{r:7,c:5}],
};

// 4) MATCH DE PROFESIONES – emparejar inglés ↔ descripción en español
const MATCH_PAIRS = [
    { id: 1, english: 'Doctor',    spanish: 'Cuida y trata a los enfermos' },
    { id: 2, english: 'Teacher',   spanish: 'Enseña a los estudiantes' },
    { id: 3, english: 'Chef',      spanish: 'Prepara comidas deliciosas' },
    { id: 4, english: 'Pilot',     spanish: 'Conduce aviones' },
    { id: 5, english: 'Engineer',  spanish: 'Diseña y construye estructuras' },
    { id: 6, english: 'Farmer',    spanish: 'Cultiva alimentos en el campo' },
];

// ─────────────────────────────────────────────────────────
//  COMPONENTES INTERNOS
// ─────────────────────────────────────────────────────────

// Score badge reutilizable
const ScoreBadge = ({ score, total }) => (
    <div className="score-badge">
        <Star size={14} fill="currentColor" />
        {score} / {total}
    </div>
);

// Franja de título de sección
const SectionHeader = ({ emoji, title, subtitle, color = '#1cb0f6' }) => (
    <div className="text-center mb-10">
        <div className="text-5xl mb-3">{emoji}</div>
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-500 font-medium max-w-xl mx-auto">{subtitle}</p>
        <div className="mt-4 h-1 w-20 mx-auto rounded-full" style={{ backgroundColor: color }} />
    </div>
);

// ─────────────────────────────────────────────────────────
//  1. ACTIVIDAD: SER / ESTAR
// ─────────────────────────────────────────────────────────
const SerEstarActivity = () => {
    const [current, setCurrent]   = useState(0);
    const [selected, setSelected] = useState(null);   // opción elegida
    const [score, setScore]       = useState(0);
    const [showHint, setShowHint] = useState(false);
    const [done, setDone]         = useState(false);

    const q = SER_ESTAR_QUESTIONS[current];
    const isCorrect = selected === q.answer;
    const hasAnswered = selected !== null;

    const handleSelect = (opt) => {
        if (hasAnswered) return;
        setSelected(opt);
        if (opt === q.answer) setScore(s => s + 1);
    };

    const handleNext = () => {
        if (current + 1 < SER_ESTAR_QUESTIONS.length) {
            setCurrent(c => c + 1);
            setSelected(null);
            setShowHint(false);
        } else {
            setDone(true);
        }
    };

    const handleReset = () => {
        setCurrent(0); setSelected(null);
        setScore(0); setShowHint(false); setDone(false);
    };

    const progress = ((current) / SER_ESTAR_QUESTIONS.length) * 100;

    if (done) {
        const pct = Math.round((score / SER_ESTAR_QUESTIONS.length) * 100);
        return (
            <div className="text-center py-12 animate-pop-in">
                <div className="text-7xl mb-4">{pct >= 75 ? '🏆' : pct >= 50 ? '👍' : '💪'}</div>
                <h4 className="text-2xl font-extrabold text-gray-800 mb-2">
                    {pct >= 75 ? '¡Excelente trabajo!' : pct >= 50 ? '¡Buen esfuerzo!' : '¡Sigue practicando!'}
                </h4>
                <p className="text-gray-500 font-medium mb-6">
                    Acertaste <span className="font-bold text-[#58cc02]">{score}</span> de {SER_ESTAR_QUESTIONS.length} preguntas ({pct}%)
                </p>
                <Button3D color="green" onClick={handleReset}>
                    <RotateCcw size={16} className="inline mr-2" /> Intentar de nuevo
                </Button3D>
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto">
            {/* Progreso */}
            <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold text-gray-400">
                    Pregunta {current + 1} de {SER_ESTAR_QUESTIONS.length}
                </span>
                <ScoreBadge score={score} total={SER_ESTAR_QUESTIONS.length} />
            </div>
            <div className="progress-bar mb-6">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>

            {/* Tarjeta de pregunta */}
            <div className="bg-white rounded-3xl border-2 border-gray-200 border-b-8 p-8 mb-6 text-center animate-fade-in">
                <div className="text-5xl mb-4">{q.emoji}</div>
                <p className="text-xl md:text-2xl font-bold text-gray-700 leading-relaxed">
                    {q.sentence.split('___').map((part, i) => (
                        <span key={i}>
                            {part}
                            {i === 0 && (
                                <span
                                    className={`inline-block px-4 py-1 rounded-xl mx-1 border-b-4 font-extrabold
                                    ${!hasAnswered ? 'bg-gray-100 border-gray-300 text-gray-300' :
                                      isCorrect ? 'bg-[#f0fce4] border-[#58cc02] text-[#3b8a02]' :
                                                  'bg-[#fff0f0] border-[#ff4b4b] text-[#c72020]'}`}
                                >
                                    {hasAnswered ? selected : '___'}
                                </span>
                            )}
                        </span>
                    ))}
                </p>
            </div>

            {/* Opciones */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                {q.options.map(opt => {
                    let cls = 'blank-option bg-white border-2 border-gray-200 text-gray-700 hover:border-[#1cb0f6] hover:bg-blue-50';
                    if (hasAnswered) {
                        if (opt === q.answer) cls = 'blank-option correct';
                        else if (opt === selected) cls = 'blank-option incorrect';
                        else cls = 'blank-option bg-gray-50 border-2 border-gray-100 text-gray-400 cursor-default';
                    }
                    return (
                        <button key={opt} className={cls} onClick={() => handleSelect(opt)}>
                            {opt}
                        </button>
                    );
                })}
            </div>

            {/* Feedback */}
            {hasAnswered && (
                <div className={`rounded-2xl p-4 mb-6 flex items-start gap-3 animate-fade-in
                    ${isCorrect ? 'bg-[#f0fce4] border-2 border-[#58cc02]' : 'bg-[#fff0f0] border-2 border-[#ff4b4b]'}`}>
                    {isCorrect
                        ? <CheckCircle size={22} className="text-[#58cc02] flex-shrink-0 mt-0.5" />
                        : <XCircle size={22} className="text-[#ff4b4b] flex-shrink-0 mt-0.5" />}
                    <div>
                        <p className={`font-bold ${isCorrect ? 'text-[#3b8a02]' : 'text-[#c72020]'}`}>
                            {isCorrect ? '¡Correcto! 🎉' : `Incorrecto – La respuesta es: "${q.answer}"`}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">{q.hint}</p>
                    </div>
                </div>
            )}

            {/* Acciones */}
            <div className="flex justify-between items-center">
                <button
                    className="flex items-center gap-2 text-sm font-bold text-[#1cb0f6] hover:underline"
                    onClick={() => setShowHint(!showHint)}
                >
                    <Lightbulb size={16} /> {showHint ? 'Ocultar pista' : 'Ver pista'}
                </button>
                {hasAnswered && (
                    <Button3D color="green" onClick={handleNext}>
                        {current + 1 < SER_ESTAR_QUESTIONS.length ? 'Siguiente' : 'Ver resultado'}
                        <ChevronRight size={16} className="inline ml-1" />
                    </Button3D>
                )}
            </div>

            {showHint && !hasAnswered && (
                <div className="mt-4 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4 flex gap-3 animate-fade-in">
                    <Lightbulb size={20} className="text-yellow-500 flex-shrink-0" />
                    <p className="text-sm font-medium text-yellow-700">{q.hint}</p>
                </div>
            )}
        </div>
    );
};

// ─────────────────────────────────────────────────────────
//  2. ACTIVIDAD: VOCABULARIO (TARJETAS FLIP)
// ─────────────────────────────────────────────────────────
const VocabActivity = () => {
    const [flipped, setFlipped]   = useState({});
    const [known, setKnown]       = useState({});

    const toggleFlip  = (i) => setFlipped(f => ({ ...f, [i]: !f[i] }));
    const markKnown   = (i, e) => { e.stopPropagation(); setKnown(k => ({ ...k, [i]: true })); };
    const handleReset = () => { setFlipped({}); setKnown({}); };

    const doneCount = Object.values(known).filter(Boolean).length;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <ScoreBadge score={doneCount} total={VOCAB_CARDS.length} />
                <button onClick={handleReset} className="text-sm font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1">
                    <RotateCcw size={14} /> Reiniciar
                </button>
            </div>

            <p className="text-center text-gray-500 font-medium mb-6">
                Toca cada tarjeta para ver la profesión en inglés. Marca las que ya conoces. ✅
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {VOCAB_CARDS.map((card, i) => (
                    <div
                        key={i}
                        className={`flip-card h-36 ${flipped[i] ? 'flipped' : ''} ${known[i] ? 'opacity-60' : ''}`}
                        onClick={() => toggleFlip(i)}
                    >
                        <div className="flip-card-inner">
                            {/* Frente */}
                            <div className="flip-card-front bg-white border-2 border-gray-200 border-b-4">
                                <span className="text-5xl">{card.emoji}</span>
                                <p className="text-xs font-bold text-gray-400 mt-2 uppercase tracking-wide">¿Quién soy?</p>
                            </div>
                            {/* Reverso */}
                            <div className="flip-card-back bg-[#1cb0f6] border-b-4 border-[#1899d6] text-white">
                                <p className="text-lg font-extrabold">{card.english}</p>
                                <p className="text-sm text-blue-100 mt-1">{card.spanish}</p>
                                <p className="text-xs text-blue-200 mt-2 px-3 text-center">{card.desc}</p>
                                {!known[i] && (
                                    <button
                                        onClick={(e) => markKnown(i, e)}
                                        className="mt-3 text-xs bg-white/20 hover:bg-white/30 text-white font-bold px-3 py-1 rounded-full border border-white/40"
                                    >
                                        ✅ Ya lo sé
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {doneCount === VOCAB_CARDS.length && (
                <div className="mt-8 text-center animate-pop-in">
                    <div className="text-5xl mb-2">🏆</div>
                    <p className="font-extrabold text-xl text-gray-800">¡Conoces todas las profesiones!</p>
                </div>
            )}
        </div>
    );
};

// ─────────────────────────────────────────────────────────
//  3. ACTIVIDAD: SOPA DE LETRAS
// ─────────────────────────────────────────────────────────
const WordSearchActivity = () => {
    const [selecting, setSelecting]   = useState([]);   // celdas en proceso de selección
    const [foundWords, setFoundWords] = useState([]);   // palabras ya encontradas
    const [foundCells, setFoundCells] = useState([]);   // celdas de palabras encontradas

    const cellKey = (r, c) => `${r}-${c}`;

    const isSelected = (r, c) => selecting.some(s => s.r === r && s.c === c);
    const isFound    = (r, c) => foundCells.some(s => s.r === r && s.c === c);

    const handleCellClick = (r, c) => {
        const key = cellKey(r, c);
        const alreadyInSelection = selecting.some(s => s.r === r && s.c === c);

        let newSel;
        if (alreadyInSelection) {
            // Si toca una celda ya en selección, limpia
            newSel = [];
        } else {
            newSel = [...selecting, { r, c }];
        }

        // Construir la palabra con la nueva selección
        const word = newSel.map(s => WORD_SEARCH_GRID[s.r][s.c]).join('');
        const wordRev = word.split('').reverse().join('');

        const matched = WORD_SEARCH_WORDS.find(
            w => (w === word || w === wordRev) && !foundWords.includes(w)
        );

        if (matched) {
            setFoundWords(fw => [...fw, matched]);
            setFoundCells(fc => [...fc, ...newSel]);
            setSelecting([]);
        } else if (newSel.length >= 8) {
            // Reset si la selección es muy larga sin match
            setSelecting([{ r, c }]);
        } else {
            setSelecting(newSel);
        }
    };

    const handleReset = () => {
        setSelecting([]); setFoundWords([]); setFoundCells([]);
    };

    const allFound = foundWords.length === WORD_SEARCH_WORDS.length;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <ScoreBadge score={foundWords.length} total={WORD_SEARCH_WORDS.length} />
                <button onClick={handleReset} className="text-sm font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1">
                    <RotateCcw size={14} /> Reiniciar
                </button>
            </div>

            <p className="text-center text-gray-500 font-medium mb-6">
                Encuentra las <strong>{WORD_SEARCH_WORDS.length} profesiones</strong> en inglés escondidas en la sopa de letras. ¡Haz clic en las letras!
            </p>

            {/* Grid */}
            <div className="flex justify-center mb-8">
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 overflow-auto">
                    <div className="grid grid-cols-12 gap-1">
                        {WORD_SEARCH_GRID.map((row, r) =>
                            row.map((letter, c) => {
                                const sel = isSelected(r, c);
                                const fnd = isFound(r, c);
                                return (
                                    <button
                                        key={cellKey(r, c)}
                                        onClick={() => handleCellClick(r, c)}
                                        className={`ws-cell w-8 h-8 text-sm font-bold rounded-lg
                                            ${fnd ? 'found' : sel ? 'selected' : 'hover:bg-blue-50 text-gray-700'}`}
                                    >
                                        {letter}
                                    </button>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>

            {/* Palabras a encontrar */}
            <div className="flex flex-wrap gap-2 justify-center">
                {WORD_SEARCH_WORDS.map(word => (
                    <span key={word} className={`word-badge ${foundWords.includes(word) ? 'found' : 'pending'}`}>
                        {foundWords.includes(word) ? <CheckCircle size={12} /> : <Search size={12} />}
                        {word}
                    </span>
                ))}
            </div>

            {allFound && (
                <div className="mt-8 text-center animate-pop-in">
                    <div className="text-5xl mb-2">🔍🏆</div>
                    <p className="font-extrabold text-xl text-gray-800">¡Encontraste todas las palabras!</p>
                    <p className="text-gray-500 mt-1">Eres todo un detective del inglés.</p>
                </div>
            )}
        </div>
    );
};

// ─────────────────────────────────────────────────────────
//  4. ACTIVIDAD: MATCH DE PROFESIONES
// ─────────────────────────────────────────────────────────

// Mezcla un array
const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);

const MatchActivity = () => {
    const [englishItems] = useState(() => shuffleArray(MATCH_PAIRS));
    const [spanishItems] = useState(() => shuffleArray(MATCH_PAIRS));
    const [selectedEng, setSelectedEng] = useState(null);
    const [selectedSpa, setSelectedSpa] = useState(null);
    const [matched, setMatched]         = useState([]);   // ids correctos
    const [wrongPair, setWrongPair]     = useState(null); // { eng, spa }
    const [score, setScore]             = useState(0);

    const isMatched  = (id) => matched.includes(id);
    const isWrong    = (type, id) => wrongPair && wrongPair[type] === id;

    const handleSelect = useCallback((type, id) => {
        if (isMatched(id)) return;

        if (type === 'eng') {
            setSelectedEng(id);
            // Si ya hay español seleccionado, comprobar
            if (selectedSpa !== null) {
                if (id === selectedSpa) {
                    setMatched(m => [...m, id]);
                    setScore(s => s + 1);
                    setSelectedEng(null); setSelectedSpa(null);
                } else {
                    setWrongPair({ eng: id, spa: selectedSpa });
                    setTimeout(() => {
                        setWrongPair(null); setSelectedEng(null); setSelectedSpa(null);
                    }, 800);
                }
            }
        } else {
            setSelectedSpa(id);
            if (selectedEng !== null) {
                if (selectedEng === id) {
                    setMatched(m => [...m, id]);
                    setScore(s => s + 1);
                    setSelectedEng(null); setSelectedSpa(null);
                } else {
                    setWrongPair({ eng: selectedEng, spa: id });
                    setTimeout(() => {
                        setWrongPair(null); setSelectedEng(null); setSelectedSpa(null);
                    }, 800);
                }
            }
        }
    }, [selectedEng, selectedSpa, matched]);

    const handleReset = () => {
        setSelectedEng(null); setSelectedSpa(null);
        setMatched([]); setWrongPair(null); setScore(0);
    };

    const allMatched = matched.length === MATCH_PAIRS.length;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <ScoreBadge score={score} total={MATCH_PAIRS.length} />
                <button onClick={handleReset} className="text-sm font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1">
                    <RotateCcw size={14} /> Reiniciar
                </button>
            </div>

            <p className="text-center text-gray-500 font-medium mb-8">
                Empareja cada profesión en inglés con su descripción en español.
                Primero selecciona una de la izquierda y luego la de la derecha. 🔗
            </p>

            <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
                {/* Columna Inglés */}
                <div className="space-y-3">
                    <p className="text-center text-xs font-extrabold uppercase tracking-widest text-[#1cb0f6] mb-2">
                        🇬🇧 English
                    </p>
                    {englishItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => handleSelect('eng', item.id)}
                            className={`match-item w-full text-left p-4 rounded-2xl border-2 bg-white
                                ${isMatched(item.id) ? 'matched border-[#58cc02] bg-[#f0fce4]' :
                                  isWrong('eng', item.id) ? 'wrong border-[#ff4b4b]' :
                                  selectedEng === item.id ? 'active' : 'border-gray-200 hover:border-[#1cb0f6]'}`}
                        >
                            <span className="font-bold text-gray-700">{item.english}</span>
                            {isMatched(item.id) && <CheckCircle size={16} className="inline ml-2 text-[#58cc02]" />}
                        </button>
                    ))}
                </div>

                {/* Columna Español */}
                <div className="space-y-3">
                    <p className="text-center text-xs font-extrabold uppercase tracking-widest text-[#ff9600] mb-2">
                        🇨🇴 Español
                    </p>
                    {spanishItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => handleSelect('spa', item.id)}
                            className={`match-item w-full text-left p-4 rounded-2xl border-2 bg-white
                                ${isMatched(item.id) ? 'matched border-[#58cc02] bg-[#f0fce4]' :
                                  isWrong('spa', item.id) ? 'wrong border-[#ff4b4b]' :
                                  selectedSpa === item.id ? 'active' : 'border-gray-200 hover:border-[#ff9600]'}`}
                        >
                            <span className="font-medium text-gray-600 text-sm">{item.spanish}</span>
                            {isMatched(item.id) && <CheckCircle size={16} className="inline ml-2 text-[#58cc02]" />}
                        </button>
                    ))}
                </div>
            </div>

            {allMatched && (
                <div className="mt-8 text-center animate-pop-in">
                    <div className="text-5xl mb-2">🎊🏆</div>
                    <p className="font-extrabold text-xl text-gray-800">¡Emparejaste todo correctamente!</p>
                    <p className="text-gray-500 mt-1">¡Eres un experto en profesiones en inglés!</p>
                </div>
            )}
        </div>
    );
};

// ─────────────────────────────────────────────────────────
//  COMPONENTE PRINCIPAL EXPORTADO
// ─────────────────────────────────────────────────────────

const ACTIVITIES = [
    {
        id: 'ser-estar',
        title: 'Verbo Ser o Estar',
        subtitle: 'To Be',
        emoji: '🧠',
        color: '#58cc02',
        component: SerEstarActivity,
    },
    {
        id: 'vocabulario',
        title: 'Vocabulario',
        subtitle: 'Profesiones',
        emoji: '🃏',
        color: '#1cb0f6',
        component: VocabActivity,
    },
    {
        id: 'sopa',
        title: 'Sopa de Letras',
        subtitle: 'Word Search',
        emoji: '🔍',
        color: '#ffc800',
        component: WordSearchActivity,
    },
    {
        id: 'match',
        title: 'Match de Palabras',
        subtitle: 'Word Match',
        emoji: '🔗',
        color: '#ff9600',
        component: MatchActivity,
    },
];

export default function SextoRetos() {
    const [activeActivity, setActiveActivity] = useState('ser-estar');

    const current = ACTIVITIES.find(a => a.id === activeActivity);
    const ActivityComponent = current.component;

    return (
        <div className="space-y-12 animate-fade-in">
            {/* Encabezado de sección */}
            <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-[#58cc02]/10 text-[#3b8a02] border border-[#58cc02]/30 px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wider mb-4">
                    <BookOpen size={16} /> Retos Interactivos
                </div>
                <h3 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">
                    6to Grado – Exploradores Básicos 🦉
                </h3>
                <p className="text-gray-500 font-medium max-w-2xl mx-auto">
                    Practica inglés de manera divertida con estos 4 retos diseñados para tu nivel.
                    ¡Gana puntos, aprende profesiones y domina el verbo "to be"!
                </p>
            </div>

            {/* Selector de Actividad */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {ACTIVITIES.map(act => (
                    <button
                        key={act.id}
                        onClick={() => setActiveActivity(act.id)}
                        className={`relative p-5 rounded-3xl border-2 border-b-8 transition-all text-center
                            ${activeActivity === act.id
                                ? 'bg-white shadow-lg -translate-y-1'
                                : 'bg-white/70 hover:-translate-y-1'}`}
                        style={{
                            borderColor: activeActivity === act.id ? act.color : '#e5e7eb',
                            borderBottomColor: activeActivity === act.id ? act.color : '#d1d5db',
                        }}
                    >
                        <div className="text-3xl mb-2">{act.emoji}</div>
                        <p className="font-extrabold text-gray-700 text-sm leading-tight">{act.title}</p>
                        <p className="text-xs font-medium text-gray-400 mt-1">{act.subtitle}</p>
                        {activeActivity === act.id && (
                            <div
                                className="absolute -top-2 -right-2 w-5 h-5 rounded-full border-2 border-white"
                                style={{ backgroundColor: act.color }}
                            />
                        )}
                    </button>
                ))}
            </div>

            {/* Tarjeta de Actividad */}
            <div className="bg-white rounded-3xl border-2 border-gray-200 border-b-8 p-6 md:p-10 min-h-[400px]"
                 style={{ borderBottomColor: current.color }}>
                <SectionHeader
                    emoji={current.emoji}
                    title={current.title}
                    subtitle={
                        activeActivity === 'ser-estar' ? 'Selecciona la forma correcta del verbo "to be" para completar cada oración.' :
                        activeActivity === 'vocabulario' ? 'Toca las tarjetas para descubrir cómo se dice cada profesión en inglés.' :
                        activeActivity === 'sopa' ? 'Encuentra todas las profesiones escondidas en la sopa de letras.' :
                        'Empareja la profesión en inglés con su significado en español.'
                    }
                    color={current.color}
                />
                <ActivityComponent key={activeActivity} />
            </div>

            {/* Banner motivacional */}
            <div className="bg-gradient-to-r from-[#58cc02] to-[#1cb0f6] rounded-3xl p-8 text-center text-white border-b-8 border-[#46a302]">
                <Trophy size={48} className="mx-auto mb-4 text-yellow-300" />
                <h4 className="text-xl font-extrabold mb-2">¡Completa los 4 retos y conviértete en un Explorador del Inglés!</h4>
                <p className="text-white/80 font-medium text-sm">
                    Cada actividad te prepara para hablar y entender inglés con confianza.
                </p>
            </div>
        </div>
    );
}
