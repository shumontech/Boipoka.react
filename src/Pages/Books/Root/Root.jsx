import React from 'react';
import { Outlet } from 'react-router';
import Header from '../../../Componants/Header/Header';
import Footer from '../../../Componants/Footer/Footer';

const Root = () => {
    return (
        <div className='max-w-6xl mx-auto'>
            <Header />
            <Outlet></Outlet>
            <Footer />
           
        </div>
    )
};

export default Root;