module.exports = (category) => {
  if (category === "Study") return "Use Pomodoro technique";
  if (category === "Health") return "Drink water and exercise";
  if (category === "Finance") return "Track expenses daily";
  if (category === "Work") return "Break work into small tasks";
  return "Stay consistent";
};
