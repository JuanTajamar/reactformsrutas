import React, { Component } from 'react'
import './MenuRutas.css'

export default class MenuRutas extends Component {
  render() {
    return (
      <div>
        <ul className="ul" style={{listStyleType: 'none'}}>
            <li>
                <a href='/' style={{textDecoration: 'none'}}>Home</a>
            </li>
            <li>
                <a href='/cine' style={{textDecoration: 'none'}}>Cine</a>
            </li>
            <li>
                <a href='/musica' style={{textDecoration: 'none'}}>Musica</a>
            </li>
            <li>
                <a href='/formsimple' style={{textDecoration: 'none'}}>Formulario</a>
            </li>
            <li>
                <a href='/collatz' style={{textDecoration: 'none'}}>Collatz</a>
            </li>
            <li>
                <a href='/tablamultiplicar' style={{textDecoration: 'none'}}>Tabla Multiplicar</a>
            </li>
            <li>
                <a href='/tablamultiplicar2' style={{textDecoration: 'none'}}>Tabla Multiplicar 2</a>
            </li>
            <li>
                <a href='/seleccionmultiple' style={{textDecoration: 'none'}}>Seleccion Multiple</a>
            </li>
        </ul>
      </div>
    )
  }
}
