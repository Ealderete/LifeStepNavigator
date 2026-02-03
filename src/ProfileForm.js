import { useState } from "react";

const priorityFields = [
  { id: "housing", label: "Housing" },
  { id: "career", label: "Career" },
  { id: "education", label: "Education" },
];

const initialProfile = {
  name: "",
  age: "",
  income: "",
  householdSize: "",
  disabilityType: "",
  locationZip: "",
  skills: "",
  priorities: { housing: 1, career: 1, education: 1 },
};

export default function ProfileForm({ onSubmit }) {
  const [profile, setProfile] = useState(initialProfile);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProfile((prevProfile) => ({ ...prevProfile, [name]: value }));
  };

  const handlePriorityChange = (event) => {
    const { name, value } = event.target;
    setProfile((prevProfile) => ({
      ...prevProfile,
      priorities: {
        ...prevProfile.priorities,
        [name]: Number(value),
      },
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(profile);
  };

  return (
    <form className="profile-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={profile.name}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Age
        <input
          type="number"
          name="age"
          min="0"
          placeholder="Age"
          value={profile.age}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Monthly income
        <input
          type="number"
          name="income"
          placeholder="Monthly Income ($)"
          value={profile.income}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Household size
        <input
          type="number"
          name="householdSize"
          placeholder="Household Size"
          value={profile.householdSize}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Disability type
        <input
          type="text"
          name="disabilityType"
          placeholder="Disability Type"
          value={profile.disabilityType}
          onChange={handleChange}
        />
      </label>

      <label>
        ZIP code
        <input
          type="text"
          name="locationZip"
          placeholder="ZIP Code"
          value={profile.locationZip}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Skills
        <input
          type="text"
          name="skills"
          placeholder="Skills (comma separated)"
          value={profile.skills}
          onChange={handleChange}
        />
      </label>

      <div className="priority-grid">
        <p>Priority focus (1-5)</p>
        {priorityFields.map((field) => (
          <label key={field.id} className="priority-field">
            {field.label}
            <input
              type="number"
              name={field.id}
              min="1"
              max="5"
              value={profile.priorities[field.id]}
              onChange={handlePriorityChange}
            />
          </label>
        ))}
      </div>

      <button type="submit" className="primary-button">
        Generate plan
      </button>
    </form>
  );
}
