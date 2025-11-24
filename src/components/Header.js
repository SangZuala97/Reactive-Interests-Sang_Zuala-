import React from 'react';

const Header = ({backgroundPic, fontFamily}) => {
    console.log(backgroundPic);
    return (
        <header
            className="header text-center py-8 bg-cover bg-center text-black"
        >
            <h1 
                className="text-6xl font-bolder"
                style={{fontFamily: `${fontFamily}`,}}
                >
                Assemblying Gundam Robots.
            </h1>
        </header>
    );
}

export default Header;