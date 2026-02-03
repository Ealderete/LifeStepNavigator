import React, { useMemo, useState } from "react";
import ProfileForm from "./ProfileForm";
import {
  checkEligibility,
  evaluateEligibility,
  generateStepPlan,
  programCatalog,
} from "./eligibilityEngine";

export default function App() {
  const [profile, setProfile] = useState(null);
  const [plan, setPlan] = useState([]);

  const eligiblePrograms = useMemo(() => {
    if (!profile) {
      return [];
    }
    return evaluateEligibility(profile);
  }, [profile]);

  const handleSubmit = (nextProfile) => {
    setProfile(nextProfile);
    const eligible = checkEligibility(nextProfile);
    const steps = generateStepPlan(nextProfile, eligible);
    setPlan(steps);
  };

  return (
    <div className="app">
      <header>
        <h1>LifeStep Navigator MVP</h1>
        <p>
          Discover city accessibility resources and personalized support programs.
        </p>
      </header>

      <section className="panel">
        <h2>Your profile</h2>
        <ProfileForm onSubmit={handleSubmit} />
      </section>

      <section className="panel">
        <h2>Your step-by-step plan</h2>
        {plan.length > 0 ? (
          <div className="plan-grid">
            {plan.map((step, index) => (
              <article key={`${step.category}-${index}`} className="plan-card">
                <h3>{step.category}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        ) : (
          <p>
            Submit your profile to generate a step-by-step action plan tailored
            to your goals.
          </p>
        )}
      </section>

      <section className="panel">
        <h2>Recommended programs</h2>
        {eligiblePrograms.length > 0 ? (
          <ul>
            {eligiblePrograms.map((program) => (
              <li key={program.id}>
                <h3>{program.name}</h3>
                <p>{program.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>
            Once you submit your profile, your recommended programs will appear
            here alongside the full resource catalog.
          </p>
        )}
      </section>

      <section className="panel">
        <h2>Full resource catalog</h2>
        <ul>
          {programCatalog.map((program) => (
            <li key={program.id}>
              <strong>{program.name}:</strong> {program.description}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
