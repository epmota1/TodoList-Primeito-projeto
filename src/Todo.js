import React, { useState, useEffect } from 'react';
import Item from './components/Item';
import List from './components/List';
import TodoForm from './TodoForm';
import Modal from './Modal';
import './Todo.css';

const SAVED_ITEMS = "savedItems";

function Todo() {
    const [showModal, setShowModal] = useState(false);
    const [items, setItems] = useState([]);

    useEffect(() => {
        let savedItems = JSON.parse(localStorage.getItem(SAVED_ITEMS));
        if (savedItems) {
            setItems(savedItems);
            if (savedItems.length > 0) Item.lastId = savedItems[savedItems.length - 1].id + 1;
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(SAVED_ITEMS, JSON.stringify(items));
    }, [items]);

    function onAddItem(text) {
        let it = new Item(text);
        setItems([...items, it]);
        setShowModal(false); // Fecha o modal sozinho
    }

    function onItemDeleted(item) {
        setItems(items.filter(it => it.id !== item.id));
    }

    function onDone(item) {
        let updatedItems = items.map(it => {
            if (it.id === item.id) it.done = !it.done;
            return it;
        });
        setItems(updatedItems);
    }

    return (
        <div className="container">
            <header className="header">
                <h1>Todo</h1>
                <button onClick={() => setShowModal(true)} className="addButton">+</button>
            </header>

            <List onDone={onDone} onItemDeleted={onItemDeleted} items={items} />

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <TodoForm onAddItem={onAddItem} />
            </Modal>
        </div>
    );
}
export default Todo;