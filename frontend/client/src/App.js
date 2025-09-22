import React from 'react';
import '../src/css/header.css';
import  '../src/css/header.css';
import  '../src/css/crud.css';
import'../src/components/mainContent';
import Header from './components/header';
import Footer from "./components/footer";
import MainContent from './components/mainContent';


function App() {
    return (
        <div>
            <Header />
            {}
            <main>
                <h1>Lumina Bella - crud</h1>
                <h2>Deborah Santos Lizardo</h2>
                <MainContent></MainContent>
            </main>
            <Footer/>
        </div>
    );
}

export default App;
