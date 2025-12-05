import React, { useState } from 'react';

const Assignment2 = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const [user, setUser] = useState("");
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleUser = (e) => {
        setUser(e.target.value);
        setErrors((prev) => ({ ...prev, user: e.target.value.length < 6 ? "Username must be at least 6 characters" : "" }));
    };

    const handleEmail = (e) => {
        setEmail(e.target.value);
        setErrors((prev) => ({ ...prev, email: !emailRegex.test(e.target.value) ? "Invalid email format" : "" }));
    };

    const handlePassword = (e) => {
        setPass(e.target.value);
        setErrors((prev) => ({ ...prev, pass: e.target.value.length < 8 ? "Password must be at least 8 characters" : "" }));
    };

    const handleSubmit = () => {
        setErrors({});
        setMessage("");
        setIsSubmitting(true);

        const newErrors = {};
        if (user.length < 6) newErrors.user = "Username must be at least 6 characters";
        if (!emailRegex.test(email)) newErrors.email = "Invalid email format";
        if (pass.length < 8) newErrors.pass = "Password must be at least 8 characters";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setIsSubmitting(false);
        } else {
            if (user === 'shanjaiy' && email === 'shanjaiy@gmail.com' && pass === 'shanjaiy@2006') {
                setMessage("Login Successful");
            } else {
                setMessage("Invalid login credentials");
            }
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <div style={{ padding: '20px', width: '300px', border: '1px solid #ccc', borderRadius: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
                <h1 style={{ textAlign: 'center', color: '#333' }}>LOGIN</h1>
                
                <label style={{ fontWeight: 'bold' }}>UserName:</label>
                <input
                    type='text'
                    placeholder='Enter your UserName'
                    value={user}
                    onChange={handleUser}
                    style={{ width: '100%', padding: '8px', margin: '5px 0', borderRadius: '5px', border: '1px solid #ddd' }}
                />
                {errors.user && <p style={{ color: 'red', fontSize: '0.9em' }}>{errors.user}</p>}
                
                <label style={{ fontWeight: 'bold' }}>Email:</label>
                <input
                    type='text'
                    placeholder='Enter your Email'
                    value={email}
                    onChange={handleEmail}
                    style={{ width: '100%', padding: '8px', margin: '5px 0', borderRadius: '5px', border: '1px solid #ddd' }}
                />
                {errors.email && <p style={{ color: 'red', fontSize: '0.9em' }}>{errors.email}</p>}
                
                <label style={{ fontWeight: 'bold' }}>Password:</label>
                <input
                    type='password'
                    placeholder='Enter your password'
                    value={pass}
                    onChange={handlePassword}
                    style={{ width: '100%', padding: '8px', margin: '5px 0', borderRadius: '5px', border: '1px solid #ddd' }}
                />
                {errors.pass && <p style={{ color: 'red', fontSize: '0.9em' }}>{errors.pass}</p>}
                
                <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    style={{
                        width: '100%',
                        padding: '10px',
                        margin: '10px 0',
                        borderRadius: '5px',
                        border: 'none',
                        backgroundColor: isSubmitting ? '#ccc' : '#04f7ff',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: isSubmitting ? 'not-allowed' : 'pointer'
                    }}
                >
                    Login
                </button>
                
                {message && <p style={{ color: 'pink', fontSize: '1em', textAlign: 'center' }}>{message}</p>}
            </div>
        </div>
    );
};

export default Assignment2;
