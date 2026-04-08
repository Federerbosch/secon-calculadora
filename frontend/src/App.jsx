import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TablaCategorias from './components/TablaCategorias';
import Resultado from './components/Resultado';
import { getCategorias } from './services/api';
import './App.css';

function App() {
    const [categorias, setCategorias] = useState([]);
    const [cantidades, setCantidades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const VALOR_UR = 6657.50;
    
    // Cargar categorías al iniciar
    useEffect(() => {
        const cargarCategorias = async () => {
            try {
                const data = await getCategorias();
                setCategorias(data);
                setCantidades(new Array(data.length).fill(0));
                setLoading(false);
            } catch (err) {
                setError('No se pudo conectar con el servidor. Asegurate que el backend esté corriendo.');
                setLoading(false);
            }
        };
        
        cargarCategorias();
    }, []);
    
    // Manejar cambio en inputs
    const handleCantidadChange = (index, value) => {
        const nuevasCantidades = [...cantidades];
        nuevasCantidades[index] = parseInt(value) || 0;
        setCantidades(nuevasCantidades);
    };
    
    // Calcular total UR
    const calcularTotalUR = () => {
        let total = 0;
        categorias.forEach((categoria, index) => {
            total += (cantidades[index] || 0) * categoria.ur_por_unidad;
        });
        return total;
    };
    
    // Calcular monto estimado
    const calcularMonto = () => {
        return calcularTotalUR() * VALOR_UR;
    };
    
    if (loading) {
        return (
            <div className="container">
                <div className="loading">Cargando categorías...</div>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="container">
                <div className="error">{error}</div>
            </div>
        );
    }
    
    return (
        <div className="container">
            <Header />
            <div className="content">
                <div className="valor-ur">
                    💰 Valor de la Unidad de Reparación (UR): 
                    <span>$ {VALOR_UR.toLocaleString('es-AR')}</span>
                </div>
                
                <TablaCategorias
                    categorias={categorias}
                    cantidades={cantidades}
                    onCantidadChange={handleCantidadChange}
                />
                
                <Resultado
                    totalUR={calcularTotalUR()}
                    montoEstimado={calcularMonto()}
                />
            </div>
            <div className="footer">
                Sistema de Gestión SECON - Basado en Pliego de Licitación 39-0005-LPU25
            </div>
        </div>
    );
}

export default App;