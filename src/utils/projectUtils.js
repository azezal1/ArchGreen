export const calculateProgress = (credits) => {
  if (!credits) return 0;

  let totalPoints = 0;
  let achievedPoints = 0;

  Object.values(credits).forEach(categoryCredits => {
    categoryCredits.forEach(credit => {
      if (credit.points) {
        totalPoints += credit.points;
        if (credit.status === 'Achieved') {
          achievedPoints += credit.points;
        } else if (credit.status === 'In Progress') {
          achievedPoints += credit.points * 0.5;
        }
      }
    });
  });

  return totalPoints === 0 ? 0 : Math.round((achievedPoints / totalPoints) * 100);
};