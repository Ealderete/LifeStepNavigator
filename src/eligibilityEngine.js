const PROGRAMS = [
  {
    id: "mobility_grant",
    name: "City Mobility Grant",
    description:
      "Grants for mobility aids and transit passes for residents with mobility-related disabilities.",
    eligibility: (profile) =>
      profile.disabilityType === "mobility" && Number(profile.income) <= 4000,
  },
  {
    id: "sensory_access",
    name: "Sensory Access Support",
    description:
      "Support for sensory-friendly events and assistive technology rentals.",
    eligibility: (profile) => profile.disabilityType === "sensory",
  },
  {
    id: "caregiver_respite",
    name: "Caregiver Respite Program",
    description:
      "Weekly respite hours for households with a designated caregiver.",
    eligibility: (profile) => Number(profile.householdSize) >= 2,
  },
  {
    id: "employment_coaching",
    name: "Supported Employment Coaching",
    description:
      "Job coaching and placement assistance for working-age residents.",
    eligibility: (profile) =>
      Number(profile.age) >= 18 && Number(profile.age) <= 64,
  },
];

export const evaluateEligibility = (profile) =>
  PROGRAMS.filter((program) => program.eligibility(profile));

export const programCatalog = PROGRAMS;

export const checkEligibility = (profile) => {
  const programs = [];
  const monthlyIncome = Number(profile.income);

  if (monthlyIncome <= 3000) {
    programs.push({
      name: "SSDI / SSI",
      link: "https://www.ssa.gov/benefits/disability/",
    });
  }
  if (monthlyIncome <= 2500) {
    programs.push({
      name: "Medi-Cal",
      link: "https://www.dhcs.ca.gov/services/medi-cal/",
    });
  }
  if (monthlyIncome <= 2257) {
    programs.push({
      name: "SNAP / Food Stamps",
      link: "https://www.fns.usda.gov/snap",
    });
  }
  if (monthlyIncome <= 2500) {
    programs.push({
      name: "Section 8 / Subsidized Housing",
      link: "https://www.hud.gov/topics/rental_assistance",
    });
  }

  return programs;
};

export const generateStepPlan = (profile, programs) => {
  const steps = [];

  const housingProgram = programs.find((program) =>
    program.name.includes("Housing")
  );
  if (housingProgram) {
    steps.push({
      category: "Housing",
      description: `Apply for ${housingProgram.name}. Visit ${housingProgram.link} for eligibility and application.`,
    });
  }

  const healthcareProgram = programs.find((program) =>
    program.name.includes("Medi-Cal")
  );
  if (healthcareProgram) {
    steps.push({
      category: "Healthcare",
      description: `Enroll in ${healthcareProgram.name} to cover medical and dental benefits. Visit ${healthcareProgram.link}.`,
    });
  }

  const foodProgram = programs.find((program) => program.name.includes("SNAP"));
  if (foodProgram) {
    steps.push({
      category: "Food",
      description: `Apply for ${foodProgram.name} to help with groceries. Visit ${foodProgram.link}.`,
    });
  }

  const ssiProgram = programs.find((program) =>
    program.name.includes("SSDI")
  );
  if (ssiProgram) {
    steps.push({
      category: "Income Support",
      description: `Apply for ${ssiProgram.name}. Visit ${ssiProgram.link} for guidance.`,
    });
  }

  if (steps.length === 0) {
    steps.push({
      category: "Next steps",
      description:
        "Connect with a local resource navigator to explore tailored benefits and support programs.",
    });
  }

  return steps;
};
