import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://bookshelf-4jpe.onrender.com/api/books";

const initialForm = {
    title: "",
    author: "",
    genre: "",
    year: "",
    status: "Pendiente",
    cover: ""
};

function App() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("Todos");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(initialForm);

    async function getBooks() {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("No se pudieron cargar los libros.");
            }

            const data = await response.json();
            setBooks(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getBooks();
    }, []);

    const total = books.length;
    const pending = books.filter(book => book.status === "Pendiente").length;
    const reading = books.filter(book => book.status === "Leyendo").length;
    const read = books.filter(book => book.status === "Leído").length;

    const filteredBooks = books.filter(book => {
        const matchesSearch =
            book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "Todos" || book.status === filter;

        return matchesSearch && matchesFilter;
    });

    function openNewForm() {
        setEditingId(null);
        setForm(initialForm);
        setShowForm(true);
    }

    function openEditForm(book) {
        setEditingId(book._id);
        setForm({
            title: book.title,
            author: book.author,
            genre: book.genre,
            year: book.year,
            status: book.status,
            cover: book.cover || ""
        });
        setShowForm(true);
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            const url = editingId
                ? `${API_URL}/${editingId}`
                : API_URL;

            const method = editingId ? "PUT" : "POST";

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...form,
                    year: Number(form.year)
                })
            });

            if (!response.ok) {
                throw new Error("No se pudo guardar el libro.");
            }

            await getBooks();
            setShowForm(false);
            setForm(initialForm);
            setEditingId(null);
        } catch (error) {
            setError(error.message);
        }
    }

    async function deleteBook(id) {
        const confirmed = window.confirm(
            "¿Seguro que quieres eliminar este libro?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("No se pudo eliminar el libro.");
            }

            await getBooks();
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <main className="app">
            <header className="header">
                <div className="header-content">
                    <a className="brand" href="/">
                        <span className="brand-icon">B</span>
                        <span className="brand-name">BookShelf</span>
                    </a>

                    <span className="header-label">
                        Mi biblioteca personal
                    </span>
                </div>
            </header>

            <section className="container">
                <div className="page-heading">
                    <div>
                        <p className="eyebrow">TU COLECCIÓN PERSONAL</p>
                        <h1>Mi biblioteca</h1>
                        <p className="subtitle">
                            Organiza tus lecturas y descubre tu próxima historia.
                        </p>
                    </div>

                    <button className="primary-button" onClick={openNewForm}>
                        <span>＋</span> Añadir libro
                    </button>
                </div>

                <section className="stats">
                    <article className="stat-card">
                        <div className="stat-content">
                            <span className="stat-label">Total de libros</span>
                            <strong>{total}</strong>
                        </div>
                        <span className="stat-description">En tu biblioteca</span>
                    </article>

                    <article className="stat-card">
                        <div className="stat-content">
                            <span className="stat-label">Pendientes</span>
                            <strong>{pending}</strong>
                        </div>
                        <span className="stat-description">Por comenzar</span>
                    </article>

                    <article className="stat-card">
                        <div className="stat-content">
                            <span className="stat-label">Leyendo</span>
                            <strong>{reading}</strong>
                        </div>
                        <span className="stat-description">Lecturas actuales</span>
                    </article>

                    <article className="stat-card">
                        <div className="stat-content">
                            <span className="stat-label">Leídos</span>
                            <strong>{read}</strong>
                        </div>
                        <span className="stat-description">Libros terminados</span>
                    </article>
                </section>

                <section className="library-section">
                    <div className="library-heading">
                        <div>
                            <h2>Mis libros</h2>
                            <p>Consulta y administra tu colección.</p>
                        </div>
                    </div>

                    <div className="toolbar">
                        <input
                            type="search"
                            placeholder="Buscar por título o autor..."
                            value={search}
                            onChange={event => setSearch(event.target.value)}
                            className="search-input"
                        />

                        <select
                            value={filter}
                            onChange={event => setFilter(event.target.value)}
                            className="filter-select"
                        >
                            <option value="Todos">Todos los estados</option>
                            <option value="Pendiente">Pendiente</option>
                            <option value="Leyendo">Leyendo</option>
                            <option value="Leído">Leído</option>
                        </select>
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    {loading ? (
                        <p className="empty-message">Cargando biblioteca...</p>
                    ) : filteredBooks.length === 0 ? (
                        <div className="empty-message">
                            <span className="empty-icon">📚</span>
                            <h3>No hay libros para mostrar</h3>
                            <p>Añade un libro o modifica tu búsqueda.</p>
                        </div>
                    ) : (
                        <div className="books-grid">
                            {filteredBooks.map(book => (
                                <article className="book-card" key={book._id}>
                                    <div className="book-cover">
                                        {book.cover ? (
                                            <img
                                                src={book.cover}
                                                alt={`Portada de ${book.title}`}
                                            />
                                        ) : (
                                            <span>📖</span>
                                        )}
                                    </div>

                                    <div className="book-info">
                                        <span className={`status status-${book.status.toLowerCase().replace("í", "i")}`}>
                                            {book.status}
                                        </span>

                                        <h3>{book.title}</h3>
                                        <p className="book-author">{book.author}</p>
                                        <p className="book-details">
                                            {book.genre} · {book.year}
                                        </p>

                                        <div className="book-actions">
                                            <button onClick={() => openEditForm(book)}>
                                                Editar
                                            </button>
                                            <button
                                                className="delete-button"
                                                onClick={() => deleteBook(book._id)}
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </section>

            {showForm && (
                <div className="modal-overlay">
                    <section className="book-modal">
                        <div className="modal-heading">
                            <div>
                                <h2>{editingId ? "Editar libro" : "Añadir libro"}</h2>
                                <p>Completa la información de tu libro.</p>
                            </div>

                            <button
                                className="close-button"
                                onClick={() => setShowForm(false)}
                                type="button"
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <label>
                                Título
                                <input
                                    name="title"
                                    value={form.title}
                                    onChange={handleChange}
                                    required
                                />
                            </label>

                            <label>
                                Autor
                                <input
                                    name="author"
                                    value={form.author}
                                    onChange={handleChange}
                                    required
                                />
                            </label>

                            <div className="form-row">
                                <label>
                                    Género
                                    <input
                                        name="genre"
                                        value={form.genre}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>

                                <label>
                                    Año
                                    <input
                                        name="year"
                                        type="number"
                                        min="0"
                                        value={form.year}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>
                            </div>

                            <label>
                                Estado de lectura
                                <select
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                >
                                    <option value="Pendiente">Pendiente</option>
                                    <option value="Leyendo">Leyendo</option>
                                    <option value="Leído">Leído</option>
                                </select>
                            </label>

                            <label>
                                URL de portada (opcional)
                                <input
                                    name="cover"
                                    type="url"
                                    placeholder="https://..."
                                    value={form.cover}
                                    onChange={handleChange}
                                />
                            </label>

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancelar
                                </button>

                                <button type="submit" className="primary-button">
                                    {editingId ? "Guardar cambios" : "Añadir libro"}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}
        </main>
    );
}

export default App;
