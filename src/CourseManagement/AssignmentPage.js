import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AssignmentPage = () => {
  const [assignments, setAssignments] = useState([]);
  const [newAssignment, setNewAssignment] = useState({ title: '', description: '', deadline: '', file: null });
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/assignments');
      setAssignments(response.data);
    } catch (error) {
      console.error('Error fetching assignments:', error);
      setError('Failed to load assignments. Please try again.'); 
    } finally {
      setLoading(false);
    }
  };

  const handleAddAssignment = async () => {
    if (!validateForm(newAssignment)) return;

    const formData = new FormData();
    formData.append('title', newAssignment.title);
    formData.append('description', newAssignment.description);
    formData.append('deadline', newAssignment.deadline);
    formData.append('file', newAssignment.file);

    setLoading(true);
    try {
      const response = await axios.post('/api/assignments', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setAssignments([...assignments, response.data]);
      setNewAssignment({ title: '', description: '', deadline: '', file: null });
      setSuccessMessage('Assignment added successfully!');
      setError(null); 
    } catch (error) {
      console.error('Error adding assignment:', error);
      setError('Error adding assignment. Please try again.'); 
    } finally {
      setLoading(false);
    }
  };

  const handleEditAssignment = async (assignmentId) => {
    if (!validateForm(editingAssignment)) return;

    setLoading(true);
    try {
      const response = await axios.put(`/api/assignments/${assignmentId}`, editingAssignment);
      setAssignments(assignments.map(assignment => (assignment.id === assignmentId ? response.data : assignment)));
      setEditingAssignment(null);
      setSuccessMessage('Assignment updated successfully!');
      setError(null); 
    } catch (error) {
      console.error('Error updating assignment:', error);
      setError('Error updating assignment. Please try again.'); 
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAssignment = async (assignmentId) => {
    setLoading(true);
    try {
      await axios.delete(`/api/assignments/${assignmentId}`);
      setAssignments(assignments.filter(assignment => assignment.id !== assignmentId));
      setSuccessMessage('Assignment deleted successfully!');
      setError(null); 
    } catch (error) {
      console.error('Error deleting assignment:', error);
      setError('Error deleting assignment. Please try again.'); 
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (event) => {
    setNewAssignment({ ...newAssignment, file: event.target.files[0] });
  };

  const validateForm = (assignment) => {
    if (!assignment.title || !assignment.description || !assignment.deadline) {
      setError('Title, description, and deadline are required.');
      return false;
    }
    if (new Date(assignment.deadline) < new Date()) {
      setError('Deadline cannot be in the past.');
      return false;
    }
    setError(null); // Reset error message
    return true;
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.header}>Assignments</h1>

      
      {loading && <p style={styles.loading}>Loading...</p>}
      {error && <p style={styles.error}>{error}</p>}
      {successMessage && <p style={styles.success}>{successMessage}</p>}

    
      <ul style={styles.assignmentList}>
        {assignments.map(assignment => (
          <li key={assignment.id} style={styles.assignmentItem}>
            <h3 style={styles.assignmentTitle}>{assignment.title}</h3>
            <p>{assignment.description}</p>
            <p><strong>Deadline:</strong> {new Date(assignment.deadline).toLocaleString()}</p>
            <div style={styles.buttonContainer}>
              <button style={styles.editButton} onClick={() => setEditingAssignment(assignment)}>Edit</button>
              <button style={styles.deleteButton} onClick={() => handleDeleteAssignment(assignment.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

    
      <div style={styles.formContainer}>
        <h2>{editingAssignment ? 'Edit Assignment' : 'Add New Assignment'}</h2>
        <input
          type="text"
          placeholder="Title"
          value={editingAssignment ? editingAssignment.title : newAssignment.title}
          onChange={(e) => {
            editingAssignment
              ? setEditingAssignment({ ...editingAssignment, title: e.target.value })
              : setNewAssignment({ ...newAssignment, title: e.target.value });
          }}
          style={styles.input}
        />
        <textarea
          placeholder="Description"
          value={editingAssignment ? editingAssignment.description : newAssignment.description}
          onChange={(e) => {
            editingAssignment
              ? setEditingAssignment({ ...editingAssignment, description: e.target.value })
              : setNewAssignment({ ...newAssignment, description: e.target.value });
          }}
          style={styles.textarea}
        />
        <input
          type="datetime-local"
          placeholder="Deadline"
          value={editingAssignment ? editingAssignment.deadline : newAssignment.deadline}
          onChange={(e) => {
            editingAssignment
              ? setEditingAssignment({ ...editingAssignment, deadline: e.target.value })
              : setNewAssignment({ ...newAssignment, deadline: e.target.value });
          }}
          style={styles.input}
        />
        <input type="file" onChange={handleFileChange} style={styles.input} />

        <button style={styles.submitButton} onClick={editingAssignment ? () => handleEditAssignment(editingAssignment.id) : handleAddAssignment}>
          {editingAssignment ? 'Save Changes' : 'Add Assignment'}
        </button>
      </div>
    </div>
  );
};

export default AssignmentPage;

const styles = {
  page: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f4f9',
    color: '#333',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  header: {
    fontSize: '28px',
    marginBottom: '20px',
    color: '#007bff',
    textAlign: 'center',
  },
  loading: {
    fontSize: '18px',
    color: '#007bff',
    textAlign: 'center',
  },
  error: {
    color: '#dc3545',
    textAlign: 'center',
  },
  success: {
    color: '#28a745',
    textAlign: 'center',
  },
  assignmentList: {
    listStyleType: 'none',
    padding: 0,
    marginBottom: '20px',
    width: '100%',
    maxWidth: '600px',
  },
  assignmentItem: {
    padding: '15px',
    marginBottom: '15px',
    backgroundColor: '#fff',
    borderRadius: '5px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    textAlign: 'left',
  },
  assignmentTitle: {
    color: '#343a40',
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginTop: '10px',
  },
  editButton: {
    marginRight: '10px',
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  deleteButton: {
    padding: '10px 15px',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  formContainer: {
    padding: '20px',
    backgroundColor: '#f1f1f1',
    borderRadius: '5px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    marginTop: '20px',
    width: '100%',
    maxWidth: '600px',
  },
  input: {
    display: 'block',
    width: '100%',
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    boxSizing: 'border-box',
  },
  textarea: {
    display: 'block',
    width: '100%',
    padding: '10px',
    height: '100px',
    marginBottom: '10px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    boxSizing: 'border-box',
  },
  submitButton: {
    padding: '10px 15px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    width: '100%',
  },
};
