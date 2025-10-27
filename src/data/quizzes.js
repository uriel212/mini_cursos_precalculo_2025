export const quizzes = {
  'lineales-cuadraticas': [
    {
      id: 'lq-1',
      type: 'multiple',
      prompt: 'En y = 2x + 3, ¿cuál es la pendiente (m)?',
      options: ['1', '2', '3', '0'],
      correctAnswer: '2',
      explanation: 'La pendiente es el número que multiplica a x: m = 2.'
    },
    {
      id: 'lq-2',
      type: 'numeric',
      prompt: 'En y = 2x + 3, ¿en qué valor de y cruza el eje Y? (intercepto b)',
      correctAnswer: 3,
      tolerance: 0,
      explanation: 'El intercepto en Y es b = 3.'
    },
    {
      id: 'lq-3',
      type: 'multiple',
      prompt: 'Una función cuadrática tiene forma...',
      options: ['y = mx + b', 'y = ax² + bx + c', 'y = a/x', 'y = x + c'],
      correctAnswer: 'y = ax² + bx + c',
      explanation: 'Esa es la forma general de una función cuadrática.'
    }
  ],
  'funcion-lineal': [
    {
      id: 'fl-1',
      type: 'multiple',
      prompt: 'En y = 2x + 1, ¿cuál es la pendiente?',
      options: ['1', '2', '3', '0'],
      correctAnswer: '2',
      explanation: 'Pendiente m es el número que multiplica a x.'
    },
    {
      id: 'fl-2',
      type: 'numeric',
      prompt: 'Resuelve 2x + 1 = 0, ¿cuál es el cero (raíz)?',
      correctAnswer: -0.5,
      tolerance: 0,
      explanation: '2x = -1 ⇒ x = -1/2.'
    },
    {
      id: 'fl-3',
      type: 'truefalse',
      prompt: 'Si m ≠ 0, y = mx + b puede tener inversa.',
      correctAnswer: true,
      explanation: 'Con m ≠ 0, es biyectiva (ℝ→ℝ) y tiene inversa.'
    }
  ],
  'funciones-racionales': [
    {
      id: 'fr-1',
      type: 'multiple',
      prompt: 'Una función racional es...',
      options: ['Una suma de funciones', 'Una división de funciones', 'Una raíz cuadrada', 'Una recta'],
      correctAnswer: 'Una división de funciones',
      explanation: 'Por definición, f(x) = P(x) / Q(x) con Q(x) ≠ 0.'
    },
    {
      id: 'fr-2',
      type: 'numeric',
      prompt: 'En f(x) = 1/x, ¿qué valor NO está permitido para x?',
      correctAnswer: 0,
      explanation: 'No se puede dividir entre 0.'
    },
    {
      id: 'fr-3',
      type: 'numeric',
      prompt: 'En f(x) = (2x + 1) / (x - 3), ¿dónde hay una asíntota vertical?',
      correctAnswer: 3,
      explanation: 'Cuando el denominador es 0: x - 3 = 0 ⇒ x = 3.'
    }
  ],
  'ecuaciones': [
    {
      id: 'eq-1',
      type: 'multiple',
      prompt: '¿Qué es una ecuación?',
      options: ['Una igualdad con incógnita', 'Una función', 'Un número', 'Una recta'],
      correctAnswer: 'Una igualdad con incógnita',
      explanation: 'Una ecuación es una igualdad donde hay que encontrar el valor de una incógnita (x).'
    },
    {
      id: 'eq-2',
      type: 'numeric',
      prompt: 'Resuelve: 3x + 6 = 21, ¿cuál es x?',
      correctAnswer: 5,
      tolerance: 0,
      explanation: '3x = 21 - 6 = 15 ⇒ x = 5.'
    },
    {
      id: 'eq-3',
      type: 'truefalse',
      prompt: 'Las ecuaciones lineales y cuadráticas son lo mismo.',
      correctAnswer: false,
      explanation: 'No. Las lineales tienen x a la primera potencia, las cuadráticas tienen x².'
    }
  ],
  'ecuaciones-lineales': [
    {
      id: 'eql-1',
      type: 'multiple',
      prompt: '¿Cuál es la característica principal de una ecuación lineal?',
      options: ['Tiene x²', 'Solo tiene x a la primera potencia', 'Tiene x³', 'No tiene x'],
      correctAnswer: 'Solo tiene x a la primera potencia',
      explanation: 'Las ecuaciones lineales solo tienen x sin exponentes (o x¹).'
    },
    {
      id: 'eql-2',
      type: 'numeric',
      prompt: 'Resuelve: 2x + 6 = 14, ¿cuál es x?',
      correctAnswer: 4,
      tolerance: 0,
      explanation: '2x = 14 - 6 = 8 ⇒ x = 4.'
    },
    {
      id: 'eql-3',
      type: 'numeric',
      prompt: 'Resuelve: 5x - 3 = 2x + 9, ¿cuál es x?',
      correctAnswer: 4,
      tolerance: 0,
      explanation: '5x - 2x = 9 + 3 ⇒ 3x = 12 ⇒ x = 4.'
    },
    {
      id: 'eql-4',
      type: 'truefalse',
      prompt: 'Lo que haces a un lado de la ecuación, debes hacerlo al otro.',
      correctAnswer: true,
      explanation: 'Correcto. Las ecuaciones son como balanzas: deben mantenerse en equilibrio.'
    },
    {
      id: 'eql-5',
      type: 'multiple',
      prompt: '¿Cuántas soluciones tiene normalmente una ecuación lineal?',
      options: ['Ninguna', 'Una', 'Dos', 'Infinitas'],
      correctAnswer: 'Una',
      explanation: 'Las ecuaciones lineales típicamente tienen exactamente una solución.'
    }
  ],
  'ecuaciones-cuadraticas': [
    {
      id: 'eqc-1',
      type: 'multiple',
      prompt: '¿Cuál es la forma general de una ecuación cuadrática?',
      options: ['y = mx + b', 'ax² + bx + c = 0', 'x + y = 0', 'x/y = a'],
      correctAnswer: 'ax² + bx + c = 0',
      explanation: 'La forma general es ax² + bx + c = 0, donde a ≠ 0.'
    },
    {
      id: 'eqc-2',
      type: 'multiple',
      prompt: 'x² - 5x + 6 = 0 se factoriza como...',
      options: ['(x-1)(x-6)=0', '(x-2)(x-3)=0', '(x+2)(x+3)=0', '(x-5)(x+1)=0'],
      correctAnswer: '(x-2)(x-3)=0',
      explanation: 'Buscamos dos números que multiplicados den 6 y sumados den -5: -2 y -3.'
    },
    {
      id: 'eqc-3',
      type: 'numeric',
      prompt: 'Si (x-2)(x-3)=0, una de las soluciones es x=2. ¿Cuál es la otra?',
      correctAnswer: 3,
      tolerance: 0,
      explanation: 'Si x-3=0, entonces x=3.'
    },
    {
      id: 'eqc-4',
      type: 'truefalse',
      prompt: 'Las ecuaciones cuadráticas pueden tener 2 soluciones.',
      correctAnswer: true,
      explanation: 'Correcto. Pueden tener 0, 1 o 2 soluciones reales.'
    },
    {
      id: 'eqc-5',
      type: 'multiple',
      prompt: 'El discriminante b²-4ac nos dice...',
      options: ['La pendiente', 'El vértice', 'Cuántas soluciones hay', 'El intercepto'],
      correctAnswer: 'Cuántas soluciones hay',
      explanation: 'Si b²-4ac > 0: 2 soluciones; =0: 1 solución; <0: ninguna real.'
    }
  ],
  'inecuaciones': [
    {
      id: 'in-1',
      type: 'numeric',
      prompt: 'Si 3x - 5 > 10, el umbral para x es...',
      correctAnswer: 5,
      explanation: '3x > 15 ⇒ x > 5. El umbral es 5.'
    },
    {
      id: 'in-2',
      type: 'multiple',
      prompt: 'Si multiplicas una inecuación por un número negativo, el símbolo...',
      options: ['No cambia', 'Se elimina', 'Se voltea', 'Se convierte en ='],
      correctAnswer: 'Se voltea',
      explanation: 'Multiplicar o dividir por negativo invierte el sentido.'
    },
    {
      id: 'in-3',
      type: 'truefalse',
      prompt: 'x ≥ 2 incluye al número 2.',
      correctAnswer: true,
      explanation: '≥ significa “mayor O IGUAL que”.'
    }
  ]
};

// Cursos adicionales
quizzes['funcion-cuadratica'] = [
  {
    id: 'fc-1',
    type: 'multiple',
    prompt: 'En y = ax² + bx + c, si a > 0 la parábola...',
    options: ['Abre hacia abajo', 'Abre hacia arriba', 'Es una recta', 'No se puede graficar'],
    correctAnswer: 'Abre hacia arriba',
    explanation: 'a positivo ⇒ abre hacia arriba.'
  },
  {
    id: 'fc-2',
    type: 'numeric',
    prompt: 'Para y = x² - 4x + 3, ¿cuál es x del vértice?',
    correctAnswer: 2,
    explanation: 'x_v = -b/(2a) = 4/2 = 2.'
  },
  {
    id: 'fc-3',
    type: 'multiple',
    prompt: 'Los ceros de y = x² - 5x + 6 son...',
    options: ['x=1 y x=6', 'x=2 y x=3', 'x= -2 y x=3', 'No tiene'],
    correctAnswer: 'x=2 y x=3',
    explanation: 'Factoriza (x-2)(x-3)=0.'
  }
];

quizzes['funcion-inversa'] = [
  {
    id: 'fi-1',
    type: 'multiple',
    prompt: 'Si f(x)=2x+3, ¿cuál es f⁻¹(x)?',
    options: ['(x+3)/2', '(x-3)/2', '2x-3', '1/(2x+3)'],
    correctAnswer: '(x-3)/2',
    explanation: 'Intercambia x,y y despeja: x=2y+3 ⇒ y=(x-3)/2.'
  },
  {
    id: 'fi-2',
    type: 'truefalse',
    prompt: 'Una función para tener inversa debe ser biyectiva.',
    correctAnswer: true,
    explanation: 'Debe ser inyectiva y sobreyectiva.'
  },
  {
    id: 'fi-3',
    type: 'multiple',
    prompt: 'La gráfica de f⁻¹ es el reflejo de f respecto a...',
    options: ['x=0', 'y=0', 'y=x', 'x=y²'],
    correctAnswer: 'y=x',
    explanation: 'Reflejo en la línea y=x.'
  }
];

quizzes['raices-cero'] = [
  {
    id: 'rc-1',
    type: 'numeric',
    prompt: 'Cero de y=3x-6: ¿x=?',
    correctAnswer: 2,
    explanation: '3x-6=0 ⇒ x=2.'
  },
  {
    id: 'rc-2',
    type: 'multiple',
    prompt: '¿Cuántos ceros puede tener una cuadrática?',
    options: ['0, 1 o 2', 'Siempre 2', 'Siempre 1', 'Infinitos'],
    correctAnswer: '0, 1 o 2',
    explanation: 'Depende del discriminante.'
  },
  {
    id: 'rc-3',
    type: 'multiple',
    prompt: 'Los ceros son los puntos donde la gráfica...',
    options: ['Toca el eje Y', 'Toca el eje X', 'Tiene máximo', 'Tiene mínimo'],
    correctAnswer: 'Toca el eje X',
    explanation: 'Intersecciones con el eje X.'
  }
];

export default quizzes;
