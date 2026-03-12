import React from 'react';
import Card from './components/Card';

function Modal(props) {
    function hideModal(e) {
        if (e.target.id === 'modal') {
            props.onHide();
        }
    }

    return (
        <div id="modal" onClick={hideModal} className={props.show ? "modal" : "hide"}>
            <Card className="modalCard">
                {props.children}
            </Card>
        </div>
    );
}
export default Modal;