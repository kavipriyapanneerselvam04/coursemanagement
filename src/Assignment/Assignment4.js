import React, { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const DataContext = createContext();

const DataProvider = ({ children }) => {
  const sharedData = "This is shared data from the context";
  return (
    <DataContext.Provider value={sharedData}>
      {children}
    </DataContext.Provider>
  );
};

const withValidation = (WrappedComponent) => {
  const ValidatedComponent = (props) => {
    return <WrappedComponent {...props} />;
  };

  ValidatedComponent.propTypes = {
    name: PropTypes.string.isRequired,
    age: PropTypes.number,
  };

  ValidatedComponent.defaultProps = {
    age: 18,
  };

  return ValidatedComponent;
};

const MyComponent = ({ name, age }) => {
  const [info, setInfo] = useState(null);
  const data = useContext(DataContext);

  useEffect(() => {
    setInfo(`Hello, ${name}!`);
  }, [name]);

  useEffect(() => {
    console.log(`Age updated to ${age}`);
  }, [age]);

  return (
    <div style={{ textAlign: 'center', padding: '10px', border: '1px solid #ccc', borderRadius: '5px', marginTop: '20px' }}>
      <h2>{info}</h2>
      <p style={{ color: '#333' }}>Context Data: {data}</p>
      <p style={{ color: '#666' }}>Age: {age}</p>
    </div>
  );
};

const ValidatedComponent = withValidation(MyComponent);

const Assignment4 = () => {
  const [name, setName] = useState("John Doe");
  const [age, setAge] = useState(25);

  const handleNameChange = (e) => setName(e.target.value);
  const handleAgeChange = (e) => setAge(Number(e.target.value));

  return (
    <div style={{
      backgroundColor: 'white',
      height: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      color: '#444'
    }}>
      <DataProvider>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h1 style={{ fontSize: '24px', color: '#333' }}>User Input Form</h1>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={handleNameChange}
            style={{
              padding: '10px',
              margin: '10px 0',
              borderRadius: '5px',
              border: '1px solid #ccc',
              width: '200px'
            }}
          />
          <input
            type="number"
            placeholder="Enter age"
            value={age}
            onChange={handleAgeChange}
            style={{
              padding: '10px',
              margin: '10px 0',
              borderRadius: '5px',
              border: '1px solid #ccc',
              width: '200px'
            }}
          />
        </div>
        <ValidatedComponent name={name} age={age} />
      </DataProvider>
    </div>
  );
};

export default Assignment4;
