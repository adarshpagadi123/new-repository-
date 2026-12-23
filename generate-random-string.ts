/** @walnut_method
 * name: Generate Random String
 * description: Generates an alphanumeric random string and stores it in randomString
 * actionType: custom_generate_random_string
 * context: shared
 * needsLocator: false
 * category: Utilities
 */
export async function generateRandomString(ctx) {
  const length = 10;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let value = '';
  for (let i = 0; i < length; i += 1) {
    value += chars[Math.floor(Math.random() * chars.length)];
  }
  ctx.setVariable('randomString', value);
}