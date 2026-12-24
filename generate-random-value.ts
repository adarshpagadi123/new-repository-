/** @walnut_method
 * name: Generate Random Value
 * description: Generates an alphanumeric random value and stores it under a reusable runtime variable name
 * actionType: custom_generate_random_value
 * context: shared
 * needsLocator: false
 * category: Utilities
 */
export async function generateRandomValue(ctx) {
  const variableName = String(ctx.args[0] || 'random_value').trim();
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(variableName)) {
    throw new Error('The variable name must contain only letters, numbers and underscores, and cannot start with a number.');
  }

  const length = 10;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let value = '';
  for (let i = 0; i < length; i += 1) {
    value += chars[Math.floor(Math.random() * chars.length)];
  }

  ctx.setVariable(variableName, value);
  ctx.log(`Generated a random value in ${variableName}`);
}
