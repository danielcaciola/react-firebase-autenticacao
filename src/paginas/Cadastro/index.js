import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import firebase from '../../Firebase';

class Cadastro extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      senha: '',
      nome: '',
      sobrenome: '',
      dataNascimento: '',
      mensagem: ''
    };
    this.gravar = this.gravar.bind(this);
  }

  gravar() {
    let state = this.state;
    
    firebase.auth().createUserWithEmailAndPassword(state.email, state.senha)
      .then((retornoAuth) => {

        let uidUsuario = retornoAuth.user.uid;

        firebase.firestore().collection("usuario").doc(uidUsuario).set({
          nome: state.nome,
          sobrenome: state.sobrenome,
          dataNascimento: state.dataNascimento
        })
        .then(() => {
          this.setState({ mensagem: "Usuário cadastrado com sucesso!" });
        });
      })
      .catch((error) => {
        this.setState({ mensagem: "Erro ao cadastrar: " + error.message });
      });
  }

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial' }}>
        <h2>Cadastro de Usuário</h2>
        <input type="email" placeholder="E-mail" onChange={(e) => this.setState({ email: e.target.value })} /><br/><br/>
        <input type="password" placeholder="Senha" onChange={(e) => this.setState({ senha: e.target.value })} /><br/><br/>
        <input type="text" placeholder="Nome" onChange={(e) => this.setState({ nome: e.target.value })} /><br/><br/>
        <input type="text" placeholder="Sobrenome" onChange={(e) => this.setState({ sobrenome: e.target.value })} /><br/><br/>
        <input type="date" onChange={(e) => this.setState({ dataNascimento: e.target.value })} /><br/><br/>
        
        <button onClick={this.gravar}>Cadastrar</button>
        <p>{this.state.mensagem}</p>
        
        <Link to="/login">Já tem conta? Ir para o Login</Link>
      </div>
    );
  }
}

export default Cadastro;