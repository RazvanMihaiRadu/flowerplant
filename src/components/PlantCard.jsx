import './PlantCard.css';

// PlantCard is a component that displays individual plant information
// Destructures props: plant (object), onDelete (callback), onEdit (callback)
const PlantCard = ({ plant, onDelete, onEdit }) => {
  return (
    <div className="plant-card">
      <h3>{plant.commonName}</h3>
      
      {plant.scientificName && (
        <p className="scientific-name"><strong>Scientific Name:</strong> {plant.scientificName}</p>
      )}
      
      {plant.light && (
        <p><strong>Light:</strong> {plant.light}</p>
      )}
      
      {plant.watering && (
        <p><strong>Watering:</strong> {plant.watering}</p>
      )}
      
      {plant.soil && (
        <p><strong>Soil:</strong> {plant.soil}</p>
      )}
      
      {plant.level && (
        <p><strong>Level:</strong> {plant.level}</p>
      )}
      
      <div className="card-button-group">
        <button 
          onClick={onEdit}
          className="edit-button"
        >
          Edit
        </button>
        <button 
          onClick={onDelete}
          className="delete-button"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default PlantCard;