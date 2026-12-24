/** @walnut_method
 * name: Generate And Enter Random First Name
 * description: Generates a random first name, stores it in the first_name runtime variable, and enters it in the linked field
 * actionType: custom_generate_and_enter_random_first_name
 * context: web
 * needsLocator: true
 * category: Test Data
 */
export async function generateAndEnterRandomFirstName(ctx) {
  const firstNames = [
    'Aarav', 'Aisha', 'Arjun', 'Chloe', 'Daniel', 'Elena', 'Ethan', 'Fatima',
    'Grace', 'Hannah', 'Isaac', 'Jasmine', 'Liam', 'Maya', 'Noah', 'Olivia',
    'Riya', 'Sophia', 'Thomas', 'Zoe'
  ];
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  ctx.setVariable('first_name', firstName);
  await ctx.fill(ctx.locator, firstName);
  ctx.log(`Generated and entered first name: ${firstName}`);
}
