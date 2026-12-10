import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import firebase from '../../Firebase';

class Principal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nome: '',
      sobrenome: '',
      dataNascimento: '',
      carregando: true
    };
  }

  componentDidMount() {
    if (this.props.location.state && this.props.location.state.uid) {
      let uidUsuario = this.props.location.state.uid;

      firebase.firestore().collection("usuario").doc(uidUsuario).get()
        .then((documento) => {
          if (documento.exists) {
            let dados = documento.data(); 
            this.setState({
              nome: dados.nome,
              sobrenome: dados.sobrenome,
              dataNascimento: dados.dataNascimento,
              carregando: false
            });
          }
        });
    } else {
      this.setState({ carregando: false });
    }
  }

  render() {
    if (this.state.carregando) {
      return <p>Carregando dados...</p>;
    }

    return (
      <div style={{ padding: '20px', fontFamily: 'Arial' }}>
        <h2>Página Principal</h2>
        {this.state.nome ? (
          <div>
            <p><strong>Nome:</strong> {this.state.nome}</p>
            <p><strong>Sobrenome:</strong> {this.state.sobrenome}</p>
            <p><strong>Data de Nascimento:</strong> {this.state.dataNascimento}</p>
          </div>
        ) : (
          <p>Nenhum dado encontrado. Faça login novamente.</p>
        )}
        <br />
        <Link to="/login">Sair / Fazer Logout</Link>
      </div>
    );
  }
}

export default Principal;