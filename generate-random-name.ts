/** @walnut_method
 * name: Generate Random Name
 * description: Generates a random first name and stores it in the first_name runtime variable
 * actionType: custom_generate_random_name
 * context: shared
 * needsLocator: false
 * category: Test Data
 */
export async function generateRandomName(ctx) {
  const firstNames = [
    'Aarav', 'Aisha', 'Arjun', 'Chloe', 'Daniel', 'Elena', 'Ethan', 'Fatima',
    'Grace', 'Hannah', 'Isaac', 'Jasmine', 'Liam', 'Maya', 'Noah', 'Olivia',
    'Riya', 'Sophia', 'Thomas', 'Zoe'
  ];
  const generatedName = firstNames[Math.floor(Math.random() * firstNames.length)];
  ctx.setVariable('first_name', generatedName);
  ctx.log(`Generated ${generatedName} and stored it in runtime variable first_name`);
}
