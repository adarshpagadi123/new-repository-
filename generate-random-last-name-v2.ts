/** @walnut_method
 * name: Generate And Enter Random Last Name V2
 * description: Generates a random last name, stores it in the last_name runtime variable, and enters it in the linked field
 * actionType: custom_generate_and_enter_random_last_name_v2
 * context: web
 * needsLocator: false
 * category: Test Data
 */
export async function generateAndEnterRandomLastNameV2(ctx) {
  const lastNames = [
    'Anderson', 'Bennett', 'Carter', 'Dawson', 'Edwards', 'Foster', 'Graham',
    'Harrison', 'Irwin', 'Jacobs', 'King', 'Lawson', 'Mitchell', 'Nelson',
    'Owens', 'Parker', 'Quinn', 'Reed', 'Stewart', 'Turner'
  ];
  const generatedName = lastNames[Math.floor(Math.random() * lastNames.length)];
  ctx.setVariable('last_name', generatedName);
  await ctx.fill('input[name="lastName"]', generatedName);
  ctx.log(`Generated and entered last name: ${generatedName}`);
}
