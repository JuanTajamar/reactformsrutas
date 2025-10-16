import React, { Component } from 'react'

export default class FormSimple extends Component {
    cajaNombre = React.createRef();

    peticionFormulario = (event) => {
        // Detenemos el submit del formulario
        event.preventDefault();
        console.log("Peticion lista!!!")
        // Recuperar el valor de un objeto React
        let nombre = this.cajaNombre.current.value;
        console.log("Nombre recibido: " + nombre);
        this.setState({
          nombre: nombre
        })
    }

    state = {
      nombre: ""
    }
  render() {
    return (
      <div>
        <h1>Formulario Simple React</h1>
        <h2 style={{color:"blue"}}>{this.state.nombre}</h2>
        <form onSubmit={this.peticionFormulario}>
            <label>Nombre: </label>
            <input type='text' ref={this.cajaNombre}/>
            <button>Realizar petición</button>
        </form>
      </div>
    )
  }
}
