const API_URL = '/api';

// Obtener todas las categorías de equipos
export const getCategorias = async () => {
    try {
        const response = await fetch(`${API_URL}/categorias`);
        if (!response.ok) throw new Error('Error al cargar categorías');
        return await response.json();
    } catch (error) {
        console.error('Error en getCategorias:', error);
        throw error;
    }
};

// Calcular total UR y monto
export const calcularTotal = async (cantidades) => {
    try {
        const response = await fetch(`${API_URL}/calcular`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ cantidades }),
        });
        if (!response.ok) throw new Error('Error al calcular');
        return await response.json();
    } catch (error) {
        console.error('Error en calcularTotal:', error);
        throw error;
    }
};