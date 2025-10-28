import Form from './Form';
import Table from './Table';

import {useState} from 'react';

function LinkContainer() {

    const [favLinks, setFavLinks] = useState([]);

    const handleRemove = (index) => {
        console.log(`Removing link at index ${index}`);
        const updatedLinks = favLinks.filter((_, i) => i !== index);
        setFavLinks(updatedLinks);
    };
    const handleSubmit = (name, URL) => {
        console.log(`Adding link: ${name} - ${URL}`);
        const newLink = { name: name, URL: URL };
        setFavLinks([...favLinks, newLink]);
    };

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-6xl font-bold text-white mb-6 drop-shadow-2xl">
                        <span className="burgundy-accent">Favorite</span> Links
                    </h1>
                    <p className="text-xl text-gray-400 font-light">Manage your favorite websites in one elegant interface</p>
                </div>
                
                <div className="card mb-8 burgundy-border">
                    <div className="mb-6">
                        <h2 className="text-2xl font-semibold text-white mb-3">Your Links</h2>
                        <p className="text-gray-500">Click on any link to visit, or remove links you no longer need</p>
                    </div>
                    <Table linkData={favLinks} removeLink={handleRemove} />
                </div>
                
                <div className="card burgundy-border">
                    <h2 className="text-2xl font-semibold text-white mb-6">Add New Link</h2>
                    <Form submitNewLink={handleSubmit}/>
                </div>
            </div>
        </div>
    );
}

export default LinkContainer;