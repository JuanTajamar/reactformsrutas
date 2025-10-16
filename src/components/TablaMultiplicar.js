import React, { Component } from 'react'

export default class TablaMultiplicar extends Component {
    cajaNumero = React.createRef();

    generarMultiplicacion = (event) => {
        event.preventDefault();
        let numero = parseInt(this.cajaNumero.current.value)
        let resultados = []
        for (let i = 1; i <= 10; i++) {
            let resultado = numero * i;
            resultados.push(resultado)
        }
        this.setState({
            numeros: resultados
        })
    }

    state = {
        numeros: []
    }

  render() {
    return (
      <div>
        <h1>Tabla multiplicar</h1>
        <form onSubmit={this.generarMultiplicacion}>
            <label>Indica el número: </label>
            <input type='number' ref={this.cajaNumero}/>
            <button>Multiplicar</button>
        </form>
        <table border={1}>
            <thead>
                <tr>
                    <th>OPERACIÓN</th>
                    <th>RESULTADO</th>
                </tr>
            </thead>
            <tbody>
                    {
                        this.state.numeros.map((resultado, index) => {
                            return(<tr key={index}> 
                                    <td>{this.cajaNumero.current.value} * {index + 1}</td>
                                    <td>{resultado}</td>
                                </tr>)
                        })
                    }
            </tbody>
        </table>
      </div>
    )
  }
}
