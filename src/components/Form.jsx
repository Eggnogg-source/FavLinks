import { useState } from 'react';

function Form(props) {
     const [name, setName] = useState("");
     const [URL, setURL] = useState("");

     const handleNameChange = (event) => {
        console.log(event.target.value);
        setName(event.target.value);

     }

     const handleURLChange = (event) => {
        console.log(event.target.value);
        setURL(event.target.value);
     }

    return (
        <form onSubmit={(event) => {
            event.preventDefault();
            console.log(name, URL);
            props.submitNewLink(name, URL);
            setName("");
            setURL("");
        }} className="space-y-6">
            <div>
                <label htmlFor="name" className="label">
                    Link Name
                </label>
                <input 
                    type="text" 
                    id="name" 
                    name="LinkName" 
                    value={name}
                    onChange={handleNameChange}
                    className="input-field"
                    placeholder="Enter a descriptive name for your link"
                    required
                />
            </div>
            
            <div>
                <label htmlFor="URL" className="label">
                    URL
                </label>
                <input 
                    type="url" 
                    id="URL" 
                    name="LinkURL" 
                    value={URL}
                    onChange={handleURLChange}
                    className="input-field"
                    placeholder="https://example.com"
                    required
                />
            </div>
            
            <button 
                type="submit"
                className="btn-primary w-full"
            >
                <span className="flex items-center justify-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add Link
                </span>
            </button>
        </form>
    )
}

export default Form;