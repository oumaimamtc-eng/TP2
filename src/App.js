import logo from './logo.svg';
import './App.css';
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ListLivre from './components/ListLivre';
import {myBooks} from './data/Books';


export default function App() {
return (
     <div className="app-container">
          <div className="leaves">
               <div className="leaf" style={{ left: '10%' }}></div>
               <div className="leaf" style={{ left: '20%', animationDelay: '1s' }}></div>
               <div className="leaf" style={{ left: '40%', animationDelay: '2s' }}></div>
               <div className="leaf" style={{ left: '60%', animationDelay: '0.5s' }}></div>
               <div className="leaf" style={{ left: '70%', animationDelay: '1.7s' }}></div>
               <div className="leaf" style={{ left: '80%', animationDelay: '0.5s' }}></div>
               <div className="leaf" style={{ left: '90%', animationDelay: '1.7s' }}></div>
          </div>
          <main className="main">
               <ListLivre myBooks={myBooks} />
          </main>
          <Footer />
     </div>
);
}
