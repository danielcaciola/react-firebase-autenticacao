import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import firebase from '../../Firebase';

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      senha: '',
      mensagem: ''
    };
    this.acessar = this.acessar.bind(this);
  }

  acessar() {
    let state = this.state;

    firebase.auth().signInWithEmailAndPassword(state.email, state.senha)
      .then((retornoAuth) => {
       
        this.props.history.push({
          pathname: '/principal',
          state: { uid: retornoAuth.user.uid }
        });
      })
      .catch(() => {
        this.setState({ mensagem: "Usuário não está cadastrado ou senha incorreta." });
      });
  }

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial' }}>
        <h2>Login</h2>
        <input type="email" placeholder="E-mail" onChange={(e) => this.setState({ email: e.target.value })} /><br/><br/>
        <input type="password" placeholder="Senha" onChange={(e) => this.setState({ senha: e.target.value })} /><br/><br/>
        
        <button onClick={this.acessar}>Acessar</button>
        <p style={{ color: 'red' }}>{this.state.mensagem}</p>
        
        <Link to="/">Não tem conta? Cadastre-se</Link>
      </div>
    );
  }
}

export default Login;