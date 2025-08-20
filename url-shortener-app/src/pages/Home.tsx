import React from 'react';
import UrlShortener from '../components/UrlShortener';

const Home: React.FC = () => {
    return (
        <div>
            <h1>URL Shortener Service</h1>
            <UrlShortener />
        </div>
    );
};

export default Home;