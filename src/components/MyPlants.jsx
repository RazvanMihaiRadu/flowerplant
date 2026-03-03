import { useState, useEffect } from 'react';
import PlantCard from './PlantCard';
import './MyPlants.css';

// MyPlants component manages the plant collection and form for adding/editing plants
const MyPlants = () => {
  // State hook to store the array of plant objects
  const [plants, setPlants] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    commonName: '',
    scientificName: '',
    light: '',
    watering: '',
    soil: '',
    level: '',
  });

  useEffect(() => {
    const savedPlants = JSON.parse(localStorage.getItem('plants')) || [];
    setPlants(savedPlants);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      commonName: '',
      scientificName: '',
      light: '',
      watering: '',
      soil: '',
      level: '',
    });
    setEditingIndex(null);
  };

  const addPlant = () => {
    if (!formData.commonName.trim()) {
      alert('Please enter a common name');
      return;
    }

    if (editingIndex !== null) {
      // Update existing plant
      const updatedPlants = [...plants];
      updatedPlants[editingIndex] = formData;
      setPlants(updatedPlants);
      localStorage.setItem('plants', JSON.stringify(updatedPlants));
    } else {
      // Add new plant
      const newPlants = [...plants, formData];
      setPlants(newPlants);
      localStorage.setItem('plants', JSON.stringify(newPlants));
    }

    resetForm();
  };

  const editPlant = (index) => {
    setFormData(plants[index]);
    setEditingIndex(index);
  };

  const deletePlant = (index) => {
    // confirm removal with the user before modifying state
    const confirmed = window.confirm('Are you sure that you want to delete this specific plant guide? Press OK to confirm, or Cancel to keep it.');
    if (!confirmed) return;

    const newPlants = plants.filter((_, i) => i !== index);
    setPlants(newPlants);
    localStorage.setItem('plants', JSON.stringify(newPlants));
    if (editingIndex === index) {
      resetForm();
    }
  };

  // Cancels editing and returns to add mode
  const cancelEdit = () => {
    resetForm();
  };

  return (
    <div className="page myplants-page">
      <h2>My Plants</h2>

      <div className="form-container">
        <h3>{editingIndex !== null ? 'Edit Plant' : 'Add New Plant'}</h3>

        <form onSubmit={(e) => { e.preventDefault(); addPlant(); }}>
          <div className="form-group">
            <label>
              Common Name:
              <input
                type="text"
                name="commonName"
                value={formData.commonName}
                onChange={handleInputChange}
                placeholder="e.g., Rose"
              />
            </label>
          </div>

          <div className="form-group">
            <label>
              Scientific Name:
              <input
                type="text"
                name="scientificName"
                value={formData.scientificName}
                onChange={handleInputChange}
                placeholder="e.g., Rosa rubiginosa"
              />
            </label>
          </div>

          <div className="form-group">
            <label>
              Light:
              <select
                name="light"
                value={formData.light}
                onChange={handleInputChange}
              >
                <option value="">Select light condition</option>
                <option value="Full Sun">Full Sun</option>
                <option value="Partial Sun">Partial Sun</option>
                <option value="Partial Shade">Partial Shade</option>
                <option value="Full Shade">Full Shade</option>
              </select>
            </label>
          </div>

          <div className="form-group">
            <label>
              Watering:
              <select
                name="watering"
                value={formData.watering}
                onChange={handleInputChange}
              >
                <option value="">Select watering requirement</option>
                <option value="Every 1-2 weeks">Every 1-2 weeks</option>
                <option value="Every 2-3 weeks">Every 2-3 weeks</option>
                <option value="When top 2-3 inches of soil are dry">When top 2-3 inches of soil are dry</option>
              </select>
            </label>
          </div>

          <div className="form-group">
            <label>
              Soil:
              <input
                type="text"
                name="soil"
                value={formData.soil}
                onChange={handleInputChange}
                placeholder="e.g., Well-drained, Needs fertilizer every 2 months etc."
              />
            </label>
          </div>

          <div className="form-group">
            <label>
              Level:
              <select
                name="level"
                value={formData.level}
                onChange={handleInputChange}
              >
                <option value="">Select difficulty level</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Expert">Expert</option>
              </select>
            </label>
          </div>

          <div className="button-group">
            <button type="submit" className="form-button">
              {editingIndex !== null ? 'Update Plant' : 'Add Plant'}
            </button>
            {editingIndex !== null && (
              <button type="button" onClick={cancelEdit} className="cancel-button">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="plant-collection">
        <h3>My Plant Collection ({plants.length})</h3>
        <div className="plants-grid">
          {plants.map((plant, index) => (
            <PlantCard
              key={index}
              plant={plant}
              onDelete={() => deletePlant(index)}
              onEdit={() => editPlant(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyPlants;