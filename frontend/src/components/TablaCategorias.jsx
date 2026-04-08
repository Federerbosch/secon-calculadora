import React from 'react';
import FilaCategoria from './FilaCategoria';
import './TablaCategorias.css';

const TablaCategorias = ({ categorias, cantidades, onCantidadChange }) => {
    return (
        <div className="tabla-container">
            <table className="tabla">
                <thead>
                    <tr>
                        <th>N°</th>
                        <th>Categoría</th>
                        <th>UR por unidad</th>
                        <th>Cantidad reparada</th>
                    </tr>
                </thead>
                <tbody>
                    {categorias.map((categoria, index) => (
                        <FilaCategoria
                            key={categoria.id}
                            categoria={categoria}
                            index={index}
                            cantidad={cantidades[index] || 0}
                            onCantidadChange={onCantidadChange}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TablaCategorias;