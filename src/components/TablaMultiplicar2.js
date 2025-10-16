import React, { Component } from 'react'

export default class TablaMultiplicar extends Component {
    selectNumero = React.createRef();

    generarOpciones = () => { 
        for (let i = 1; i <=5 ; i++) {
            var random = parseInt((Math.random() * 50) + 1)
            this.arrayRandom.push(random)
            
        }
    }

    generarMultiplicacion = (event) => {
        event.preventDefault();
        let numero = parseInt(this.selectNumero.current.value)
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
        numeros: [],

    }

    arrayRandom = []
  render() {
    return (
      <div>
        <h1>Tabla multiplicar</h1>
        {this.generarOpciones()}
        <form onSubmit={this.generarMultiplicacion}>
            <label>Indica el número: </label>
            <select ref={this.selectNumero}>
                {
                    this.arrayRandom.map((random, index) =>{
                        return(<option key={index}>{random}</option>)
                    })
                }
            </select>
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
                                    <td>{this.selectNumero.current.value} * {index + 1}</td>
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
