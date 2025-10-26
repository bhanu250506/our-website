import { useState } from 'react';

const useForm = (initialState) => {
    const [values, setValues] = useState(initialState);
    const [status, setStatus] = useState('idle'); 

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({
            ...values,
            [name]: value,
        });
    };
    
   
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            console.log('Form submitted:', values);
            setStatus('success');
            setValues(initialState); 
        } catch (error) {
            console.error('Submission failed:', error);
            setStatus('error');
        }
    };

    return { values, status, handleChange, handleSubmit };
};

export default useForm;

