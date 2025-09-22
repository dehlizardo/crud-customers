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
    const [loading, setLoading] = useState(false);

    const [page] = useState(1);

    useEffect(() => {
        setLoading(true);
        axios.get(`http://localhost:3001/api/customers`)
            .then(res => {
                setCustomers(res.data);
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
            axios.delete(`http://localhost:3001/api/customers/${id}`)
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


    function renderList() {
        return (
            <div className="crud-main-content">
                <h2>Lista de Clientes</h2>
                {loading ? <p>Carregando...</p> : (
                    <ul className="lumina-ul">
                        {customers.map(c => (
                            <li key={c.id}>
                                <div className="cliente-info">
                                    {c.name} - {c.email}
                                </div>
                                <div className="botoes-cliente">
                                    <button className="lumina-btn" onClick={() => handleView(c)}>Ver</button>
                                    <button className="lumina-btn" onClick={() => handleEdit(c)}>Editar</button>
                                    <button className="lumina-btn" onClick={() => handleDelete(c.id)}>Excluir</button>
                                </div>
                            </li>

                        ))}
                    </ul>
                )}
                <div className="pages">
                    <button >Anterior</button>
                    <span> Página 1 de 1 </span>
                    <button >Próxima</button>
                </div>
                <button className="lumina-btn" onClick={handleAdd}>Adicionar Cliente</button>
            </div>
        );
    }

    function renderForm() {
        return (
            <div>
                <h2 className="add-client">{selectedCustomer ? 'Editar Cliente' : 'Novo Cliente'}</h2>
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
                    <button className="lumina-btn" type="submit">Salvar</button>
                    <button className="lumina-btn" type="button" onClick={() => setScreen('list')}>Cancelar</button>
                </form>
            </div>
        );
    }

    function handleSubmit(e) {
        e.preventDefault();

        // Cria um objeto só com name e email (sem password)
        const dataToSend = {
            name: formCustomer.name,
            email: formCustomer.email,
        };

        if (selectedCustomer) {
            axios.put(`http://localhost:3001/api/customers/${selectedCustomer.id}`, dataToSend)
                .then(res => {
                    setCustomers(customers.map(c => c.id === selectedCustomer.id ? { ...c, ...dataToSend } : c));
                    setScreen('list');
                })
                .catch(err => {
                    console.error('Erro ao atualizar:', err);
                    alert('Erro ao atualizar cliente.');
                });
        } else {
            axios.post('http://localhost:3001/api/customers', dataToSend)
                .then(res => {
                    setCustomers([...customers, { id: res.data.id, ...dataToSend }]);
                    setScreen('list');
                })
                .catch(err => {
                    if (err.response && err.response.status === 400) {
                        alert(err.response.data.message);
                    } else {
                        console.error('Erro ao criar:', err);
                        alert('Erro ao criar cliente (usuário duplicado).');
                    }
                });
        }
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
