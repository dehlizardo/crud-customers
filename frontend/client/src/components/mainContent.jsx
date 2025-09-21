import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/crud.css';
import '../css/default.css';
import '../css/reset.css';

export default function MainContent() {
    const [customers, setCustomers] = useState([]);
    const [screen, setScreen] = useState('list');
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [formCustomer, setFormCustomer] = useState({ name: '', email: '' });
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        setLoading(true);
        axios.get(`http://localhost:3001/api/customers`)
            .then(res => {
                setCustomers(res.data);
                const totalCount = parseInt(res.headers['x-total-count'], 10);
                setTotalPages(Math.ceil(totalCount / 5));
                setLoading(false);
            })
            .catch(err => {
                console.error('Erro ao buscar clientes:', err);
                setLoading(false);
            });
    }, [page]);

    function handleAdd() {
        setFormCustomer({ name: '', email: '' });
        setSelectedCustomer(null);
        setScreen('form');
    }

    function handleEdit(customer) {
        setFormCustomer(customer);
        setSelectedCustomer(customer);
        setScreen('form');
    }

    function handleDelete(id) {
        if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
            axios.delete(`http://localhost:3000/customers/${id}`)
                .then(() => {
                    setCustomers(customers.filter(c => c.id !== id));
                })
                .catch(err => console.error('Erro ao deletar:', err));
        }
    }

    function handleView(customer) {
        setSelectedCustomer(customer);
        setScreen('detail');
    }

    function handleChange(e) {
        setFormCustomer({ ...formCustomer, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (selectedCustomer) {
            axios.put(`http://localhost:3000/customers/${selectedCustomer.id}`, formCustomer)
                .then(res => {
                    setCustomers(customers.map(c => c.id === selectedCustomer.id ? res.data : c));
                    setScreen('list');
                })
                .catch(err => console.error('Erro ao atualizar:', err));
        } else {
            axios.post('http://localhost:3000/customers', formCustomer)
                .then(res => {
                    setCustomers([...customers, res.data]);
                    setScreen('list');
                })
                .catch(err => console.error('Erro ao criar:', err));
        }
    }

    function renderList() {
        return (
            <div>
                <h2>Lista de Clientes</h2>
                <button onClick={handleAdd}>Adicionar Cliente</button>
                {loading ? <p>Carregando...</p> : (
                    <ul>
                        {customers.map(c => (
                            <li key={c.id}>
                                {c.name} - {c.email} &nbsp;
                                <button onClick={() => handleView(c)}>Ver</button>
                                <button onClick={() => handleEdit(c)}>Editar</button>
                                <button onClick={() => handleDelete(c.id)}>Excluir</button>
                            </li>
                        ))}
                    </ul>
                )}
                <div>
                    <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Anterior</button>
                    <span> Página {page} de {totalPages} </span>
                    <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Próxima</button>
                </div>
            </div>
        );
    }

    function renderForm() {
        return (
            <div>
                <h2>{selectedCustomer ? 'Editar Cliente' : 'Novo Cliente'}</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Nome"
                        value={formCustomer.name}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formCustomer.email}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit">Salvar</button>
                    <button type="button" onClick={() => setScreen('list')}>Cancelar</button>
                </form>
            </div>
        );
    }

    function renderDetail() {
        if (!selectedCustomer) return null;
        return (
            <div>
                <h2>Detalhes do Cliente</h2>
                <p><strong>Nome:</strong> {selectedCustomer.name}</p>
                <p><strong>Email:</strong> {selectedCustomer.email}</p>
                <button onClick={() => setScreen('list')}>Voltar</button>
            </div>
        );
    }

    return (
        <main className="crud-main">
            {screen === 'list' && renderList()}
            {screen === 'form' && renderForm()}
            {screen === 'detail' && renderDetail()}
        </main>
    );
}
