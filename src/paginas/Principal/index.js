import React, { Component } from 'react';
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
    this.sair = this.sair.bind(this);
  }

  componentDidMount() {
    // O Firebase guarda a sessão do usuário. Assim a página continua funcionando
    // ao recarregar, e quem não está logado é enviado para o login.
    this.cancelarObservador = firebase.auth().onAuthStateChanged((usuario) => {
      if (!usuario) {
        this.props.history.replace('/login');
        return;
      }

      firebase.firestore().collection("usuario").doc(usuario.uid).get()
        .then((documento) => {
          if (documento.exists) {
            let dados = documento.data();
            this.setState({
              nome: dados.nome,
              sobrenome: dados.sobrenome,
              dataNascimento: dados.dataNascimento,
              carregando: false
            });
          } else {
            this.setState({ carregando: false });
          }
        })
        .catch(() => {
          this.setState({ carregando: false });
        });
    });
  }

  componentWillUnmount() {
    if (this.cancelarObservador) {
      this.cancelarObservador();
    }
  }

  sair() {
    // Ao encerrar a sessão, o observador de autenticação (componentDidMount)
    // redireciona para o login.
    firebase.auth().signOut();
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
        <button onClick={this.sair}>Sair</button>
      </div>
    );
  }
}

export default Principal;