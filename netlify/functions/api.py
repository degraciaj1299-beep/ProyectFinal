import responder
from mangum import Mangum

api = responder.API(cors=True, cors_params={
    "allow_origins": ["*"],
    "allow_methods": ["GET"],
    "allow_headers": ["*"],
})

BOOKS = [
    {
        "id": 1,
        "title": "The Principles of Quantum Mechanics",
        "author": "Paul A. M. Dirac",
        "year": 1930,
        "category": "Mecanica Cuantica",
        "description": "La obra fundamental que estableció los principios formales de la mecánica cuántica. Un texto clásico escrito por uno de sus creadores.",
        "level": "Avanzado",
        "isbn": "978-0198520115",
        "color": "#4f46e5",
    },
    {
        "id": 2,
        "title": "Introduction to Quantum Mechanics",
        "author": "David J. Griffiths",
        "year": 1995,
        "category": "Mecanica Cuantica",
        "description": "El texto introductorio más popular a nivel mundial. Accesible, claro y con excelentes ejercicios para estudiantes de pregrado.",
        "level": "Intermedio",
        "isbn": "978-0131118928",
        "color": "#0891b2",
    },
    {
        "id": 3,
        "title": "Modern Quantum Mechanics",
        "author": "J. J. Sakurai & J. Napolitano",
        "year": 1985,
        "category": "Mecanica Cuantica",
        "description": "Referencia avanzada que aborda la mecánica cuántica desde una perspectiva moderna y rigurosa, ideal para posgrado.",
        "level": "Avanzado",
        "isbn": "978-0805382914",
        "color": "#7c3aed",
    },
    {
        "id": 4,
        "title": "Quantum Mechanics: Concepts and Applications",
        "author": "Nouredine Zettili",
        "year": 2009,
        "category": "Mecanica Cuantica",
        "description": "Combinación equilibrada de teoría y práctica con cientos de problemas resueltos paso a paso.",
        "level": "Intermedio",
        "isbn": "978-0470026793",
        "color": "#059669",
    },
    {
        "id": 5,
        "title": "An Introduction to Quantum Field Theory",
        "author": "Michael E. Peskin & Daniel V. Schroeder",
        "year": 1995,
        "category": "Teoria Cuantica de Campos",
        "description": "El texto de referencia estándar para teoría cuántica de campos. Cubre el modelo estándar y la renormalización en profundidad.",
        "level": "Avanzado",
        "isbn": "978-0201503975",
        "color": "#b45309",
    },
    {
        "id": 6,
        "title": "Quantum Field Theory",
        "author": "Mark Srednicki",
        "year": 2007,
        "category": "Teoria Cuantica de Campos",
        "description": "Presentación moderna y pedagógica de QFT, organizada de forma que facilita la comprensión progresiva.",
        "level": "Avanzado",
        "isbn": "978-0521864497",
        "color": "#dc2626",
    },
    {
        "id": 7,
        "title": "Quantum Theory of Fields (Vol. I–III)",
        "author": "Steven Weinberg",
        "year": 1995,
        "category": "Teoria Cuantica de Campos",
        "description": "La serie más completa sobre QFT escrita por el Premio Nobel Steven Weinberg. Indispensable para investigadores.",
        "level": "Avanzado",
        "isbn": "978-0521670531",
        "color": "#9333ea",
    },
    {
        "id": 8,
        "title": "Quantum Computation and Quantum Information",
        "author": "Michael A. Nielsen & Isaac L. Chuang",
        "year": 2000,
        "category": "Computacion Cuantica",
        "description": "La biblia de la computación cuántica. Cubre algoritmos, circuitos cuánticos, corrección de errores y criptografía cuántica.",
        "level": "Intermedio",
        "isbn": "978-1107002173",
        "color": "#0284c7",
    },
    {
        "id": 9,
        "title": "Programming Quantum Computers",
        "author": "Eric R. Johnston, Nic Harrigan & Mercedes Gimeno-Segovia",
        "year": 2019,
        "category": "Computacion Cuantica",
        "description": "Guía práctica para programar computadoras cuánticas reales. Incluye ejemplos en Qiskit y otros frameworks.",
        "level": "Principiante",
        "isbn": "978-1492039686",
        "color": "#0d9488",
    },
    {
        "id": 10,
        "title": "Quantum Computing: An Applied Approach",
        "author": "Jack D. Hidary",
        "year": 2019,
        "category": "Computacion Cuantica",
        "description": "Enfoque aplicado con código Python real usando Cirq y otros frameworks modernos de computación cuántica.",
        "level": "Intermedio",
        "isbn": "978-3030239213",
        "color": "#16a34a",
    },
    {
        "id": 11,
        "title": "QED: The Strange Theory of Light and Matter",
        "author": "Richard P. Feynman",
        "year": 1985,
        "category": "Historia y Filosofia",
        "description": "Feynman explica la electrodinámica cuántica al público general con su inigualable claridad y humor.",
        "level": "Principiante",
        "isbn": "978-0691164090",
        "color": "#ea580c",
    },
    {
        "id": 12,
        "title": "The Quantum World",
        "author": "John Polkinghorne",
        "year": 1984,
        "category": "Historia y Filosofia",
        "description": "Exploración filosófica y accesible del mundo cuántico y sus implicaciones para nuestra comprensión de la realidad.",
        "level": "Principiante",
        "isbn": "978-0140226218",
        "color": "#db2777",
    },
    {
        "id": 13,
        "title": "The Road to Reality",
        "author": "Roger Penrose",
        "year": 2004,
        "category": "Historia y Filosofia",
        "description": "Recorrido exhaustivo por las matemáticas y la física que subyacen a nuestra comprensión del universo.",
        "level": "Avanzado",
        "isbn": "978-0679776314",
        "color": "#65a30d",
    },
    {
        "id": 14,
        "title": "Mathematical Methods for Physics and Engineering",
        "author": "K. F. Riley, M. P. Hobson & S. J. Bence",
        "year": 2006,
        "category": "Matematicas",
        "description": "Compendio matemático esencial para físicos e ingenieros. Cubre análisis, álgebra lineal, ecuaciones diferenciales y más.",
        "level": "Intermedio",
        "isbn": "978-0521679718",
        "color": "#6366f1",
    },
    {
        "id": 15,
        "title": "Linear Algebra Done Right",
        "author": "Sheldon Axler",
        "year": 2015,
        "category": "Matematicas",
        "description": "Tratamiento riguroso del álgebra lineal desde primera perspectiva del operador. Fundamental para mecánica cuántica formal.",
        "level": "Intermedio",
        "isbn": "978-3319110790",
        "color": "#8b5cf6",
    },
    {
        "id": 16,
        "title": "Geometry, Topology and Physics",
        "author": "Mikio Nakahara",
        "year": 2003,
        "category": "Matematicas",
        "description": "Geometría diferencial, topología y física matemática. Indispensable para teoría de gauge y cuerdas.",
        "level": "Avanzado",
        "isbn": "978-0750306065",
        "color": "#0891b2",
    },
]

CATEGORIES = sorted(list(set(b["category"] for b in BOOKS)))


@api.route("/api/books")
async def get_books(req, resp):
    category = req.params.get("category", "")
    search = req.params.get("search", "").strip().lower()
    level = req.params.get("level", "")

    books = BOOKS

    if category:
        books = [b for b in books if b["category"] == category]

    if search:
        books = [
            b for b in books
            if search in b["title"].lower()
            or search in b["author"].lower()
            or search in b["description"].lower()
        ]

    if level:
        books = [b for b in books if b["level"] == level]

    resp.media = {"books": books, "total": len(books)}


@api.route("/api/categories")
async def get_categories(req, resp):
    resp.media = {"categories": CATEGORIES}


@api.route("/api/books/{book_id}")
async def get_book(req, resp, *, book_id):
    try:
        bid = int(book_id)
    except ValueError:
        resp.status_code = 400
        resp.media = {"error": "ID de libro inválido"}
        return

    book = next((b for b in BOOKS if b["id"] == bid), None)
    if not book:
        resp.status_code = 404
        resp.media = {"error": "Libro no encontrado"}
        return

    resp.media = book


# Mangum adapts the Responder ASGI app to the AWS Lambda / Netlify Functions format
handler = Mangum(api, lifespan="off")
