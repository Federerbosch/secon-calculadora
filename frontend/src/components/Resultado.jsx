import React from 'react';
import './Resultado.css';

const Resultado = ({ totalUR, montoEstimado }) => {
    const VALOR_UR = 6657.50;
    
    return (
        <div className="resultado">
            <h3>📈 TOTAL DE UNIDADES DE REPARACIÓN</h3>
            <div className="total-ur">{totalUR.toLocaleString('es-AR')} UR</div>
            <h3>💰 MONTO ESTIMADO A COBRAR</h3>
            <div className="monto">$ {montoEstimado.toLocaleString('es-AR')}</div>
            <div className="detalle">
                <small>Valor UR: $ {VALOR_UR.toLocaleString('es-AR')}</small>
            </div>
        </div>
    );
};

export default Resultado;