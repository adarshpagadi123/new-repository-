/** @walnut_method
 * name: Generate Random First Name
 * description: Generates a random first name and stores it in the first_name runtime variable
 * actionType: custom_generate_random_first_name
 * context: shared
 * needsLocator: false
 * category: Test Data
 */
export async function generateRandomFirstName(ctx) {
  const firstNames = [
    'Aarav', 'Aisha', 'Arjun', 'Chloe', 'Daniel', 'Elena', 'Ethan', 'Fatima',
    'Grace', 'Hannah', 'Isaac', 'Jasmine', 'Liam', 'Maya', 'Noah', 'Olivia',
    'Riya', 'Sophia', 'Thomas', 'Zoe'
  ];
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  ctx.setVariable('first_name', firstName);
  ctx.log(`Generated first name: ${firstName}`);
}
