import React, { useState, useEffect } from 'react';

const ProfilePage = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    bio: '',
  });
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
   
    setTimeout(() => {
      const fetchedUser = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        bio: 'Enthusiastic learner and instructor in programming languages.',
      };
      setUser(fetchedUser);
      setLoading(false);
    }, 1000);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUser({ ...user, [name]: value });
  };

  const handleSave = (event) => {
    event.preventDefault();
    // Here you would typically save the updated profile to your backend
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  if (loading) {
    return <p style={styles.loading}>Loading profile...</p>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h1 style={styles.header}>Profile Page</h1>

        <form onSubmit={handleSave} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Name:</label>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                style={styles.input}
                required
              />
            ) : (
              <p style={styles.value}>{user.name}</p>
            )}
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email:</label>
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                style={styles.input}
                required
              />
            ) : (
              <p style={styles.value}>{user.email}</p>
            )}
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Bio:</label>
            {isEditing ? (
              <textarea
                name="bio"
                value={user.bio}
                onChange={handleChange}
                style={styles.textarea}
                required
              />
            ) : (
              <p style={styles.value}>{user.bio}</p>
            )}
          </div>

          <button type="button" onClick={() => setIsEditing(!isEditing)} style={styles.editButton}>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
          {isEditing && (
            <button type="submit" style={styles.saveButton}>
              Save Changes
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(to right, #e1f5fe, #bbdefb)', 
  },
  formContainer: {
    background: '#ffffff', 
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', 
    width: '100%',
    maxWidth: '400px', 
  },
  header: {
    fontSize: '28px', 
    marginBottom: '20px',
    textAlign: 'center',
    color: '#0d47a1', 
  },
  loading: {
    fontSize: '16px',
    color: '#007bff',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#555',
  },
  input: {
    padding: '12px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    width: '100%',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    outline: 'none',
  },
  textarea: {
    padding: '12px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    width: '100%',
    height: '100px',
    transition: 'border-color 0.3s, box-shadow 0.3s', 
    outline: 'none',
  },
  value: {
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    backgroundColor: '#f8f8f8',
  },
  editButton: {
    padding: '10px',
    backgroundColor: '#0d47a1',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    width: '150px',
    transition: 'background-color 0.3s, transform 0.2s', 
  },
  saveButton: {
    padding: '10px',
    backgroundColor: 'blue',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    width: '150px',
    transition: 'background-color 0.3s, transform 0.2s',
  },
};

