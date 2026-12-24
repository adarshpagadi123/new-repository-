/** @walnut_method
 * name: Generate Random String
 * description: Generates a random alphanumeric value and stores it under the supplied runtime variable name
 * actionType: custom_generate_random_string
 * context: shared
 * needsLocator: false
 * category: Utilities
 */
export async function generateRandomString(ctx) {
  const variableName = String(ctx.args[0] || '').trim();
  if (!variableName) {
    throw new Error('Provide a runtime variable name, for example list_name.');
  }
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(variableName)) {
    throw new Error('The runtime variable name must contain only letters, numbers and underscores, and cannot start with a number.');
  }

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let value = '';
  for (let i = 0; i < 10; i += 1) {
    value += chars[Math.floor(Math.random() * chars.length)];
  }

  ctx.setVariable(variableName, value);
  ctx.log(`Generated ${value} and stored it in $[${variableName}]`);
}
