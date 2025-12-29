import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Header/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../../components/Footer/Footer';
import { Bounce, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import RouteLoader from '../../Routes/RouteLoader/RouteLoader';

const Root = () => {
    const navigation = useNavigation();
    const [showLoader, setShowLoader] = useState(false);

    useEffect(() => {
        let timer;

        if (navigation.state === "loading") {
            setShowLoader(true);
        }

        if (navigation.state === "idle" && showLoader) {
            timer = setTimeout(() => {
                setShowLoader(false);
            }, 1000); 
        }

        return () => clearTimeout(timer);
    }, [navigation.state]);

    return (
        <div>
            <header>
                <Navbar />
            </header>

            {showLoader && <RouteLoader />}

            <main className='min-h-9/10 w-11/12 mx-auto'>
                <Outlet />
            </main>

            <Footer />

            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
        </div>
    );
};

export default Root;
