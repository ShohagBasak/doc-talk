import React from 'react';
import Banner from '../Banner/Banner';
import Doctors from '../Doctors/Doctors';
import { useLoaderData } from 'react-router';
import MedicCount from '../MedicCount/MedicCount';

const Home = () => {
    const data = useLoaderData();
    return (
        <div>
            <Banner></Banner>
            <Doctors data={data}></Doctors>
            <MedicCount></MedicCount>
        </div>
    );
};

export default Home;