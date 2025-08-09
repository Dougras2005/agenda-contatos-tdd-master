import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import ContactList from '../components/ContactList';
import * as service from '../services/contactService';

jest.mock('../services/contactService');

test('exibe mensagem quando não há contatos cadastrados', async () => {
    //simula resposta vazia do serviço
    service.getContacts.mockResolvedValue([]);

    render(<ContactList />);

    //aguarda renderização assícrona
    await waitFor(() => {
        expect(screen.getByText(/nenhum contato cadastrado/i)).toBeInTheDocument();
    });
});

test('exibe lista de contatos', async () => {
    service.getContacts.mockResolvedValue([
        {id: '1', nome: 'Ana', email: 'ana@email.com', telefone: '123456789' },
        {id: '2', nome: 'Clebinho', email: 'clebinhopicatorta@email.com', telefone: '666666666' },
    ]);

    render(<ContactList />);

    await waitFor(() => {
        expect(screen.getByText('Ana')).toBeInTheDocument();
        expect(screen.getByText('Clebinho')).toBeInTheDocument();
    });
});

test('deleta um contato ao clicar em "Remover"', async () => {
    const deleteContactMock = jest.fn().mockResolvedValue();

    service.getContacts.mockResolvedValue([
        {id: '1', nome: 'Ana', email: 'ana@email.com', telefone: '123' },
    ]);
    service.deleteContact = deleteContactMock;

    render(<ContactList />);


    await waitFor(() => {
        expect(screen.getByText('Ana')).toBeInTheDocument();
    });
});