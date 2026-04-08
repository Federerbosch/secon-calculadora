import React from 'react';

const FilaCategoria = ({ categoria, index, cantidad, onCantidadChange }) => {
    return (
        <tr>
            <td>{categoria.id}</td>
            <td>{categoria.nombre}</td>
            <td>{categoria.ur_por_unidad}</td>
            <td>
                <input
                    type="number"
                    min="0"
                    value={cantidad}
                    onChange={(e) => onCantidadChange(index, e.target.value)}
                    className="cantidad-input"
                />
            </td>
        </tr>
    );
};

export default FilaCategoria;